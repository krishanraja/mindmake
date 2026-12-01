"""Live Apple smoke for the two public, unlisted rooms. Standard-library WebDriver."""
import base64
from collections import defaultdict
import json
import os
from pathlib import Path
import platform
import sys
import re
import socket
import subprocess
import time
from urllib.error import HTTPError
from urllib.request import Request, urlopen

OUT = Path(os.environ["APPLE_EVIDENCE"])
OUT.mkdir(parents=True, exist_ok=True)
BASE = "https://mindmake.co"
ROUTES = ("creative", "visionary")
results = {"macOS": platform.mac_ver()[0], "runs": {}}
ELEMENT_ID = "element-6066-11e4-a52e-4f735466cecf"


def command(*args, timeout=30, check=True):
    p = subprocess.run(args, text=True, capture_output=True, timeout=timeout)
    if check and p.returncode:
        raise RuntimeError(f"{args[0]} {args[1]}: {p.stderr[-500:]}")
    return (p.stdout or p.stderr).strip()


def save():
    (OUT / "results.json").write_text(json.dumps(results, indent=2))


class Driver:
    def __init__(self, port):
        self.base = f"http://127.0.0.1:{port}"
        self.session = ""

    def request(self, method, path, data=None, timeout=25):
        address = self.base + ("/session/" + self.session if self.session else "") + path
        body = None if data is None else json.dumps(data).encode()
        req = Request(address, data=body, method=method, headers={"Content-Type":"application/json"})
        try:
            with urlopen(req, timeout=timeout) as rep:
                answer = json.load(rep).get("value")
        except HTTPError as exc:
            raise RuntimeError(exc.read().decode()[:650]) from exc
        if isinstance(answer, dict) and answer.get("error"):
            raise RuntimeError(str(answer)[:650])
        return answer

    def js(self, code):
        return self.request("POST", "/execute/sync", {"script":code, "args":[]})

    def click(self, selector, keyboard=False):
        element = self.request("POST", "/element", {"using":"css selector","value":selector})[ELEMENT_ID]
        if keyboard:
            self.request("POST", f"/element/{element}/value", {"text":"\ue007","value":["\ue007"]})
        else:
            self.request("POST", f"/element/{element}/click", {})

    def wait(self, expression, timeout=10):
        end = time.monotonic()+timeout
        while time.monotonic()<end:
            if self.js("return Boolean("+expression+");"):
                return
            time.sleep(.2)
        raise RuntimeError("Timed out waiting for "+expression)

    def shot(self, name):
        (OUT / (name+".png")).write_bytes(base64.b64decode(self.request("GET","/screenshot")))


def interaction(driver, device, route):
    result = {"method":"native Safari WebDriver", "route":route, "passed":False}
    try:
        driver.request("POST","/url",{"url":BASE+"/"+route})
        driver.wait("document.readyState==='complete' && document.querySelector('[data-brain-food]') && !document.querySelector('[data-brain-food]').hidden")
        initial = driver.js("""return {url:location.href, robots:document.querySelector('meta[name="robots"]').content,
        canonical:document.querySelector('link[rel="canonical"]').href, title:document.querySelector('h1').innerText,
        viewport:[innerWidth,innerHeight], horizontalOverflow:document.documentElement.scrollWidth>innerWidth+1,
        art:document.querySelector('.mm-scope img')?.naturalWidth || document.querySelector('.v-organism canvas')?.width};""")
        result["initial"] = initial
        assert initial["url"].rstrip("/") == BASE+"/"+route and initial["canonical"] == BASE+"/"+route
        assert "noindex" in initial["robots"].split(",") and initial["art"]>0 and not initial["horizontalOverflow"]
        driver.shot(device+"-"+route+"-opening")
        driver.js("""window.testInputs=[]; for(const ev of ['pointerup','touchend','click','keydown']){
        document.addEventListener(ev,e=>{const t=e.target.closest('a,button');if(t)window.testInputs.push({type:e.type,pointer:e.pointerType||'',key:e.key||'',trusted:e.isTrusted,control:t.getAttribute('aria-label')||t.innerText||''});},true);}""")
        driver.click("header .house-book")
        driver.wait("location.hash==='#next' && scrollY>0")
        result["anchor"] = driver.js("""const a=document.querySelector('.room-closing__action');return {hash:location.hash,
        focus:document.activeElement.id,headingTop:document.querySelector('#closing-invite').getBoundingClientRect().top,
        contact:a.getAttribute('href').split('?')[0],subscribe:document.querySelector('.room-closing__subscribe').getAttribute('href')};""")
        assert result["anchor"]["contact"].startswith("mailto:")
        driver.click(".brain-food__play")
        driver.wait("document.querySelector('[data-brain-food]').dataset.round==='playing'")
        for index in range(3):
            driver.click(f'[data-spark="{index}"]', keyboard=(device=="Mac" and index==2))
        driver.wait("document.querySelector('[data-brain-food]').dataset.round==='fed'")
        result["game"] = driver.js("return {state:document.querySelector('[data-brain-food]').dataset.round,message:document.querySelector('.brain-food__status').innerText};")
        driver.shot(device+"-"+route+"-fed")
        driver.click(".brain-food__play")
        driver.wait("document.querySelector('[data-brain-food]').dataset.round==='playing'")
        result["inputs"] = driver.js("return window.testInputs;")
        assert any(e["trusted"] and e["type"]=="click" for e in result["inputs"])
        result["passed"] = True
    except Exception as err:
        result["error"] = str(err)[:1300]
        try: driver.shot(device+"-"+route+"-failure")
        except Exception: pass
    return result


def safari(device, caps):
    evidence={"mode":"native WebDriver","routes":[]}
    with socket.socket() as test:
        test.bind(("127.0.0.1",0))
        port=test.getsockname()[1]
    with (OUT/(device+"-safaridriver.log")).open("w") as log:
        process=subprocess.Popen(["/usr/bin/safaridriver","-p",str(port)],stdout=log,stderr=log)
        driver=Driver(port)
        try:
            for _ in range(26):
                try:
                    driver.request("GET","/status",timeout=2)
                    break
                except Exception: time.sleep(.4)
            session=driver.request("POST","/session",{"capabilities":{"alwaysMatch":caps}},timeout=65)
            driver.session = session["sessionId"]
            evidence["capabilities"] = session["capabilities"]
            driver.request("POST","/timeouts",{"pageLoad":22000,"script":12000,"implicit":2000})
            for route in ROUTES:
                evidence["routes"].append(interaction(driver,device,route))
                (OUT / "webdriver.json").write_text(json.dumps(evidence,indent=2))
        except Exception as err:
            evidence["error"]=str(err)[:1300]
        finally:
            if driver.session:
                try:driver.request("DELETE","",timeout=12)
                except Exception:pass
            process.terminate()
            try:process.wait(timeout=6)
            except subprocess.TimeoutExpired:process.kill()
    return evidence


def onscreen(device, udid, route):
    pieces=[]
    for end,title in [("","opening"),("#next","invitation")]:
        address=BASE+"/"+route+end
        command("xcrun","simctl","openurl",udid,address)
        time.sleep(4)
        shot=OUT/(device+"-"+route+"-sim-"+title+".png")
        command("xcrun","simctl","io",udid,"screenshot",str(shot))
        try: text=command(os.environ["APPLE_OCR"],str(shot),timeout=16)
        except Exception as err: text="OCR unavailable: "+str(err)[:180]
        (OUT/(shot.stem+".txt")).write_text(text)
        match = bool(re.search(r"meet krish|weekly digest|email krish|brain food",text,re.I)) if end else bool(re.search(r"give your taste|a memory|an ai brain|vision\s*brain|creative brain|what matters",text,re.I))
        pieces.append({"requested":address,"screenshot":shot.name,"pageTextRecognised":match,"text":text[:700]})
    return pieces


def apple_devices():
    raw=command("xcrun","simctl","list","devices","available","-j",timeout=155)
    (OUT/"devices.json").write_text(raw)
    data=json.loads(raw)["devices"]
    for group, devices in sorted(data.items(), key=lambda row:tuple(map(int,re.findall(r"\d+",row[0]))),reverse=True):
        if ".iOS-" not in group:continue
        phones=[d for d in devices if d.get("isAvailable") and d["name"].startswith("iPhone")]
        pads=[d for d in devices if d.get("isAvailable") and d["name"].startswith("iPad")]
        if phones and pads:return {"iPhone":phones[0], "iPad":pads[0]},group
    return {}, "No installed iOS simulator runtime with both an iPhone and iPad"


def write_json(filename,data):
    filename.write_text(json.dumps(data,indent=2))


def desktop():
    desktop_log={"mode":"native desktop Safari","routes":[]}
    try:
        desktop_log["safariDriver"]=command("/usr/bin/safaridriver","--version",timeout=8,check=False)
        desktop_log["macOS"]=platform.mac_ver()[0]
        write_json(OUT/"result.json",desktop_log)
        for route in ROUTES:
            try:
                headers=command("curl","--max-time","9","-fsSLI",BASE+"/"+route,timeout=12)
                (OUT/("http-"+route+".txt")).write_text(headers)
            except Exception as err:
                (OUT/("http-"+route+".txt")).write_text(str(err))
        # No Xcode or simulator dependency before this native desktop session.
        desktop_log.update(safari("Mac",{"browserName":"Safari","pageLoadStrategy":"eager"}))
    except Exception as err:
        desktop_log["error"]=str(err)[:1500]
    finally:
        write_json(OUT/"result.json",desktop_log)
        print("Desktop evidence saved:",[(r["route"],r["passed"]) for r in desktop_log["routes"]],desktop_log.get("error"),flush=True)


def discovery():
    inventory={"selection":{}}
    try:
        inventory["xcode"]=command("xcodebuild","-version",timeout=15,check=False)
        write_json(OUT/"result.json",inventory)
        # Ask only for available devices. A full cold simctl inventory can stall.
        inventory["selection"],inventory["runtime"]=apple_devices()
    except Exception as err:
        inventory["error"]=str(err)[:1500]
    finally:
        write_json(OUT/"result.json",inventory)
        print("Discovery:",list(inventory["selection"]),inventory.get("error"),flush=True)


def simulator(device):
    row={"device":device,"routes":[],"simulatorScreens":{}}
    udid=None
    try:
        inventory=json.loads((OUT.parent/"discovery"/"result.json").read_text())
        model=inventory.get("selection",{}).get(device)
        if not model:
            row["error"]=inventory.get("error") or inventory.get("runtime") or "Device unavailable"
            return
        row["model"]=model["name"];row["runtime"]=inventory.get("runtime");udid=model["udid"]
        write_json(OUT/"result.json",row)
        if model["state"]!="Booted":
            command("xcrun","simctl","boot",udid,timeout=45)
        command("xcrun","simctl","bootstatus",udid,"-b",timeout=145)
        row["booted"]=True
        write_json(OUT/"result.json",row)
        for key in ("WebKitRemoteInspectorEnabled","WebKitRemoteAutomationEnabled","AllowRemoteAutomation"):
            command("xcrun","simctl","spawn",udid,"defaults","write","com.apple.mobilesafari",key,"-bool","YES",timeout=7,check=False)
        # Keep actual simulator screenshots early even if a later automation handshake times out.
        for route in ROUTES:
            try:
                row["simulatorScreens"][route]=onscreen(device,udid,route)
            except Exception as err:
                row["simulatorScreens"][route]={"error":str(err)[:1000]}
            write_json(OUT/"result.json",row)
        row.update(safari(device,{"browserName":"Safari","platformName":"ios","safari:useSimulator":True,"safari:deviceUDID":udid,"pageLoadStrategy":"eager"}))
    except Exception as err:
        row["error"]=str(err)[:1500]
    finally:
        write_json(OUT/"result.json",row)
        print(device,"results saved",[(r["route"],r["passed"]) for r in row["routes"]],row.get("error"),flush=True)
        if udid:
            try: command("xcrun","simctl","shutdown",udid,timeout=15,check=False)
            except Exception: pass


def summary():
    rows={}
    for name in ("Mac","iPhone","iPad"):
        file=OUT/name/"result.json"
        rows[name]=json.loads(file.read_text()) if file.exists() else {"routes":[],"error":"Native stage did not save results."}
    write_json(OUT/"results.json",rows)
    print(json.dumps({k:{"routes":[(r["route"],r["passed"]) for r in v["routes"]],"visual":[k for k,t in v.get("simulatorScreens",{}).items() if isinstance(t,list) and any(s["pageTextRecognised"] for s in t)],"error":v.get("error")} for k,v in rows.items()},indent=2))
    return all(len(v["routes"])==2 and all(r["passed"] for r in v["routes"]) for v in rows.values())


if __name__=="__main__":
    action=sys.argv[1]
    if action=="Mac":desktop()
    elif action=="discovery":discovery()
    elif action in ("iPhone","iPad"):simulator(action)
    elif action=="summary":sys.exit(0 if summary() else 1)
    else:raise SystemExit("Unknown QA stage")
