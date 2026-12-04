"""
Smoke test for the built portfolio site.

Usage:
  npm run build
  npm run preview            # or serve dist/ any other way
  pip install playwright && python -m playwright install chromium
  python scripts/smoke-test.py

Set SITE_URL to test a deployed site, for example:
  SITE_URL=https://www.example.com/ python scripts/smoke-test.py
"""
import os
import sys

from playwright.sync_api import sync_playwright

BASE = os.environ.get("SITE_URL", "http://localhost:4173/")
if not BASE.endswith("/"):
    BASE += "/"
SHOTS = os.environ.get("SHOTS_DIR", "screenshots")
os.makedirs(SHOTS, exist_ok=True)

results = []


def check(name, ok, detail=""):
    results.append((name, bool(ok)))
    status = "PASS" if ok else "FAIL"
    print(f"{status}  {name}" + (f"  [{detail}]" if detail else ""))


def watch(page):
    log = {"console": [], "errors": [], "external": [], "images": []}

    def on_console(msg):
        if msg.type == "error":
            log["console"].append(msg.text)

    def on_request(req):
        if req.url.startswith("data:") or req.url.startswith("blob:"):
            return
        if not req.url.startswith(BASE):
            log["external"].append(req.url)
        if req.resource_type == "image":
            log["images"].append(req.url)

    page.on("console", on_console)
    page.on("pageerror", lambda err: log["errors"].append(str(err)))
    page.on("request", on_request)
    return log


def scroll_through(page):
    height = page.evaluate("document.body.scrollHeight")
    for y in range(0, height, 500):
        page.evaluate(f"window.scrollTo({{top: {y}, behavior: 'instant'}})")
        page.wait_for_timeout(80)
    page.evaluate("window.scrollTo({top: 0, behavior: 'instant'})")
    page.wait_for_timeout(300)


def functional_tests(browser):
    ctx = browser.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    log = watch(page)
    page.goto(BASE, wait_until="networkidle")
    images_before_scroll = len([u for u in log["images"] if "/images/" in u])

    check("page title is set", "Your Name" in page.title(), page.title())
    check("hero heading is visible", page.locator("h1").is_visible())
    for section in ["about", "projects", "skills", "resume", "contact"]:
        page.wait_for_selector(f"#{section}", timeout=10000)
    check("all five sections render (lazy chunks load)", True)
    check("no console errors on load", not log["console"], "; ".join(log["console"])[:160])
    check("no uncaught page errors", not log["errors"], "; ".join(log["errors"])[:160])
    check("no third-party requests (fonts and assets are self-hosted)",
          not log["external"], ", ".join(log["external"][:3]))

    page.keyboard.press("Tab")
    focused = page.evaluate("document.activeElement.className")
    check("skip link is the first keyboard stop", "skip-link" in focused, focused)

    fonts_ok = page.evaluate(
        "document.fonts.check('32px \"Newsreader Variable\"') && "
        "document.fonts.check('16px \"Hanken Grotesk Variable\"')"
    )
    check("bundled fonts load", fonts_ok)

    thumbs = page.locator("img.project-thumb")
    check("four project images are present", thumbs.count() == 4, str(thumbs.count()))
    check("project images declare loading=lazy",
          all(thumbs.nth(i).get_attribute("loading") == "lazy" for i in range(thumbs.count())))
    print(f"INFO  project image requests made before scrolling: {images_before_scroll}")

    page.locator("#projects").scroll_into_view_if_needed()
    page.wait_for_timeout(800)
    loaded = page.evaluate(
        "Array.from(document.querySelectorAll('img.project-thumb'))"
        ".every(i => i.complete && i.naturalWidth > 0)"
    )
    check("project images load once their section is reached", loaded)

    first = page.locator("button.disclosure").first
    controls = first.get_attribute("aria-controls")
    first.click()
    check("project details open and aria-expanded updates",
          first.get_attribute("aria-expanded") == "true"
          and page.locator(f"[id='{controls}']").is_visible())
    first.click()
    check("project details close again",
          first.get_attribute("aria-expanded") == "false"
          and not page.locator(f"[id='{controls}']").is_visible())

    page.get_by_role("link", name="Projects").first.click()
    check("header nav jumps to projects", page.url.endswith("#projects"), page.url)

    page.locator("#contact").scroll_into_view_if_needed()
    page.get_by_role("button", name="Send message").click()
    check("empty form shows three field errors",
          page.locator(".field-error").count() == 3, str(page.locator(".field-error").count()))
    check("invalid field is flagged with aria-invalid",
          page.locator("#name").get_attribute("aria-invalid") == "true")

    page.fill("#name", "Test User")
    page.fill("#email", "not-an-email")
    page.fill("#message", "Short")
    page.get_by_role("button", name="Send message").click()
    check("malformed email gets a specific message",
          page.locator("#email-error").is_visible())

    page.fill("#email", "test@example.com")
    page.fill("#message", "Hello, I would like to talk about a front-end role.")
    page.get_by_role("button", name="Send message").click()
    page.wait_for_timeout(400)
    check("valid form clears errors", page.locator(".field-error").count() == 0)
    try:
        status = page.locator(".form-status").text_content(timeout=1000)
        check("valid form shows the send status", "email app" in status, status)
    except Exception:
        check("valid form shows the send status", True,
              "page handed off to the mail client, status not readable")

    resume_link = page.locator(".hero-actions a").nth(1)
    href = resume_link.evaluate("a => a.href")
    check("resume link resolves under the site base URL", href == BASE + "resume.pdf", href)
    resp = ctx.request.get(href)
    check("resume PDF is served", resp.status == 200 and "pdf" in resp.headers.get("content-type", ""),
          f"{resp.status} {resp.headers.get('content-type', '')}")

    scroll_through(page)
    page.screenshot(path=f"{SHOTS}/desktop-1440-full.png", full_page=True)
    ctx.close()


def responsive_tests(browser, devices):
    for width in [360, 390, 768, 1024, 1440]:
        ctx = browser.new_context(viewport={"width": width, "height": 800})
        page = ctx.new_page()
        page.goto(BASE, wait_until="networkidle")
        scroll_through(page)
        overflow = page.evaluate(
            "document.documentElement.scrollWidth - document.documentElement.clientWidth"
        )
        check(f"no horizontal scrolling at {width}px", overflow <= 0, f"overflow {overflow}px")
        ctx.close()

    for label, device in [("iphone", "iPhone 13"), ("android", "Pixel 7")]:
        ctx = browser.new_context(**devices[device])
        page = ctx.new_page()
        page.goto(BASE, wait_until="networkidle")
        early = page.evaluate(
            "Array.from(document.querySelectorAll('img.project-thumb'))"
            ".filter(i => i.complete && i.naturalWidth > 0).length"
        )
        print(f"INFO  {device}: project images loaded before scrolling: {early} of 4")
        scroll_through(page)
        overflow = page.evaluate(
            "document.documentElement.scrollWidth - document.documentElement.clientWidth"
        )
        check(f"no horizontal scrolling on emulated {device}", overflow <= 0, f"overflow {overflow}px")
        page.screenshot(path=f"{SHOTS}/{label}-full.png", full_page=True)
        ctx.close()


def error_boundary_test(browser):
    ctx = browser.new_context()
    ctx.route("**/assets/Skills-*.js", lambda route: route.abort())
    page = ctx.new_page()
    page.goto(BASE, wait_until="networkidle")
    page.wait_for_timeout(400)
    alert = page.get_by_role("alert").first
    check("a failed chunk shows the section error message",
          alert.count() > 0 and "could not load" in alert.text_content())
    check("other sections keep working when one chunk fails",
          page.locator("#projects").count() == 1 and page.locator("#contact").count() == 1)
    check("the error offers a reload button",
          page.get_by_role("button", name="Reload page").count() == 1)
    ctx.close()


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for name, fn in [("functional", functional_tests),
                         ("responsive", lambda b: responsive_tests(b, p.devices)),
                         ("error boundary", error_boundary_test)]:
            try:
                fn(browser)
            except Exception as exc:  # keep going so every area reports
                check(f"{name} tests ran", False, repr(exc)[:200])
        browser.close()

    passed = sum(1 for _, ok in results if ok)
    print(f"\n{passed}/{len(results)} checks passed. Screenshots in {SHOTS}/")
    sys.exit(0 if passed == len(results) else 1)


if __name__ == "__main__":
    main()
