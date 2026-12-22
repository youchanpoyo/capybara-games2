"""Upgrade an already cached release with a normal reload, without disabling HTTP caching."""
import re
import shutil
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
assets = {"style.css", "ui.mjs", "master.mjs", "render.mjs", "game.mjs", "geometry.mjs"}
current = re.search(r'version: "([^"]+)"', (root / "master.mjs").read_text())[1]
seen = set()


class Site(BaseHTTPRequestHandler):
    def do_GET(self):
        url = urlsplit(self.path)
        name = url.path.split("/")[-1] or "index.html"
        if name not in assets | {"index.html"}:
            self.send_error(404)
            return
        if name in assets:
            seen.add((name, url.query))
        content = (root / name).read_bytes().replace(current.encode(), release.encode())
        self.send_response(200)
        self.send_header("Content-Type", {".css": "text/css", ".html": "text/html"}.get(
            Path(name).suffix, "text/javascript"))
        self.send_header("Cache-Control", "max-age=600")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)

    def log_message(self, *args):
        pass


with ThreadingHTTPServer(("127.0.0.1", 0), Site) as site, sync_playwright() as pw:
    threading.Thread(target=site.serve_forever, daemon=True).start()
    for engine in [pw.webkit, pw.chromium]:
        path = shutil.which("chromium") if engine == pw.chromium else engine.executable_path
        browser = engine.launch(executable_path=path)
        page = browser.new_page(viewport={"width": 375, "height": 667}, is_mobile=True, has_touch=True)
        page.set_default_timeout(5000)
        release = "0.0.0"
        seen.clear()
        page.goto(f"http://127.0.0.1:{site.server_port}/capybara-games2/")
        assert page.inner_text("#version") == "v0.0.0"
        assert seen == {(name, "v=0.0.0") for name in assets}
        page.evaluate("""localStorage.setItem('capybara-games2.v1',
                       JSON.stringify({best:75, gain:1.5, sound:false}))""")
        seen.clear()
        release = current
        page.reload()
        assert page.inner_text("#version") == "v" + current
        assert seen == {(name, "v=" + current) for name in assets}, seen
        assert page.inner_text("#home b") == "01:15"
        page.tap("#config")
        assert page.input_value("#gain") == "1.5" and not page.is_checked("#sound")
        page.tap("#save")
        page.tap(".start")
        page.wait_for_function("document.querySelector('strong').innerText==='00:01'")
        print(engine.name, browser.version, "reload passed", current)
        browser.close()
    site.shutdown()
