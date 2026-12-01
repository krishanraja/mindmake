"""Visual-only Apple QA. Starts live Safari navigation, then captures the simulator independently."""
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import time

OUT = Path(os.environ["APPLE_EVIDENCE"])
OUT.mkdir(parents=True, exist_ok=True)
ROOT = OUT.parent
ROUTES = ("creative","visionary")


def write(path, value):
    path.write_text(json.dumps(value,indent=2))


def call(args, seconds):
    try:
        p=subprocess.run(args, capture_output=True,text=True,timeout=seconds)
        return p.returncode,p.stdout,p.stderr
    except (OSError,subprocess.TimeoutExpired) as err:
        return -1,"",str(err)


def discover():
    state={"devices":{}}
    code,raw,error=call(["xcrun","simctl","list","devices","available","-j"],155)
    try:
        if code!=0:raise RuntimeError(error)
        (OUT/"available.json").write_text(raw)
        by_runtime=json.loads(raw)["devices"]
        for runtime,models in sorted(by_runtime.items(),key=lambda pair:tuple(map(int,re.findall(r"\d+",pair[0]))),reverse=True):
            if ".iOS-" not in runtime:continue
            for name in ("iPhone","iPad"):
                candidates=[m for m in models if m.get("isAvailable") and m["name"].startswith(name)]
                if candidates and name not in state["devices"]:
                    state["devices"][name]={"name":candidates[0]["name"],"udid":candidates[0]["udid"],"state":candidates[0]["state"],"runtime":runtime}
    except Exception as exc:state["error"]=str(exc)[:900]
    write(OUT/"selection.json",state)
    print(json.dumps(state),flush=True)


def page_shots(udid, route):
    uri="https://mindmake.co/"+route
    report={"url":uri,"images":[],"method":"simctl openurl + native simulator screen","interaction":False}
    opened=None
    # Do not wait for openurl or for Safari automation settings before taking screenshots.
    try:opened=subprocess.Popen(["xcrun","simctl","openurl",udid,uri],stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True)
    except OSError as err:report["openError"]=str(err)
    began=time.monotonic()
    for label,delay in [("early",11),("later",29)]:
        time.sleep(max(0,began+delay-time.monotonic()))
        target=OUT/(route+"-"+label+".png")
        code,_,err=call(["xcrun","simctl","io",udid,"screenshot",str(target)],26)
        report["images"].append({"filename":target.name,"bytes":target.stat().st_size if target.exists() else 0,"exit":code,"diagnostic":err[:380]})
        write(OUT/(route+".json"),report)
    if opened:
        try:
            _,err=opened.communicate(timeout=1)
            report["openExit"]=opened.returncode
            if err:report["openError"]=err[:700]
        except subprocess.TimeoutExpired:
            opened.kill();opened.communicate()
            report["openError"]="The asynchronous openurl request was still pending after both screenshot attempts."
    write(OUT/(route+".json"),report)
    return report


def simulate(requested):
    state={"target":requested,"routes":[]}
    try:
        devices=json.loads((ROOT/"discovery"/"selection.json").read_text())
        model=devices.get("devices",{}).get(requested)
        if not model:raise RuntimeError(devices.get("error") or "No matching installed simulator")
        state.update(model)
        write(OUT/"result.json",state)
        udid=model["udid"]
        if model.get("state")!="Booted":
            code,stdout,stderr=call(["xcrun","simctl","boot",udid],38)
            state["bootRequest"]={"code":code,"message":(stderr or stdout)[-600:]}
        code,stdout,stderr=call(["xcrun","simctl","bootstatus",udid,"-b"],155)
        state["bootStatus"]={"code":code,"message":(stderr or stdout)[-600:]}
        write(OUT/"result.json",state)
        # Even a cold-start deadline must not forbid an independent attempt to look at each page.
        for route in ROUTES:
            try:state["routes"].append(page_shots(udid,route))
            except Exception as err:state["routes"].append({"url":"https://mindmake.co/"+route,"error":str(err)[:700]})
            write(OUT/"result.json",state)
    except Exception as err:state["error"]=str(err)[:900]
    finally:
        write(OUT/"result.json",state)
        print(json.dumps(state),flush=True)
        if "udid" in state:call(["xcrun","simctl","shutdown",state["udid"]],15)


if __name__=="__main__":
    phase=sys.argv[1]
    if phase=="discovery":discover()
    elif phase in ("iPhone","iPad"):simulate(phase)
    else:raise SystemExit("Unknown visual QA scope")
