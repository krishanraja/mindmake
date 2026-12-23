import assert from "node:assert/strict";

export async function checkPartsInteractions(page, name, capture) {
  if (name === "download") {
    // A link without a receipt cannot grant access, even after a retry.
    const unavailable = page.getByRole("heading", { name: "This download is unavailable." });
    await unavailable.waitFor();
    await page.getByRole("button", { name: "Retry download" }).press("Enter");
    assert(await unavailable.isVisible());
    assert.equal(await page.getByText("Download again").count(), 0);
    assert.match(await page.getByRole("link", { name: "Email Mindmake" }).getAttribute("href"), /^mailto:/);
    await capture("-recovery");
    return;
  }
  const trigger = name === "catalogue"
    ? page.getByRole("button", { name: "Questions before you start" })
    : page.getByRole("button", { name: "Questions?", exact: true });
  await trigger.focus(); await trigger.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Questions before you start" });
  await dialog.waitFor();
  assert(await dialog.evaluate(node => node.contains(document.activeElement)));
  assert.equal(await dialog.evaluate(node => node.scrollWidth > node.clientWidth), false, "Drawer overflows horizontally");
  const smallControls = await dialog.locator("button, summary, a").evaluateAll(nodes => nodes.filter(node => {
    const box = node.getBoundingClientRect();
    return box.width > 0 && box.height > 0 && (box.width < 44 || box.height < 44);
  }).map(node => node.textContent));
  assert.deepEqual(smallControls, [], "Drawer controls must be at least 44px");
  const close = dialog.getByRole("button", { name: "Close questions" });
  await close.focus(); await page.keyboard.press("Shift+Tab");
  assert(await dialog.evaluate(node => node.contains(document.activeElement)), "Focus escaped the modal");
  await capture("-questions");
  await page.keyboard.press("Escape"); await dialog.waitFor({ state: "hidden" });
  assert(await trigger.evaluate(node => node === document.activeElement));
  await trigger.press("Space"); await dialog.waitFor();
  await close.focus(); await close.press("Enter"); await dialog.waitFor({ state: "hidden" });
  if (name === "catalogue") {
    const sample = page.locator("details.mc-example");
    await sample.locator(":scope > summary").press("Enter");
    assert(await sample.locator(".parts-sample").isVisible(), "The full sample report opens from the opening");
    await sample.locator(":scope > summary").press("Enter");
    const library = page.locator("#kit-catalogue");
    const rows = library.locator("article.mc-module");
    assert.equal(await rows.count(), 11);
    const price = library.locator("#lowest-price");
    assert.equal(await price.getByRole("link").getAttribute("href"), "/brain-modules/lowest-price");
    const slider = library.locator("#mcs-discount");
    await slider.focus(); await slider.fill("8");
    assert(await library.getByText("Within your limit.").isVisible(), "The discount example answers as the slider moves");
    await slider.fill("15");
    assert(await library.getByText(/^Past your limit\./).isVisible());
  } else {
    const human = page.getByRole("button", { name: "What only you can judge" });
    assert.equal(await human.getAttribute("aria-expanded"), "true");
    const checks = page.getByRole("button", { name: "What it checks" });
    assert.equal(await checks.getAttribute("aria-expanded"), "false");
    await human.scrollIntoViewIfNeeded(); await capture("-accordion");
    await checks.focus(); await checks.press("Enter");
    assert.equal(await human.getAttribute("aria-expanded"), "false");
    assert.equal(await checks.getAttribute("aria-expanded"), "true");
  }
}
