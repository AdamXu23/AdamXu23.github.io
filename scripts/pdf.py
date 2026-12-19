"""Export the built React page in both languages using Chromium's print engine."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
handler = partial(SimpleHTTPRequestHandler, directory=str(root / 'dist'))
with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as playwright:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = playwright.chromium.launch(executable_path=which('chromium'))
    page = browser.new_page()
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.emulate_media(media='print')
    for lang, code in [('zh-Hant', 'ZH'), ('en', 'EN')]:
        if code == 'EN':
            page.locator('.preferences button[lang]').dispatch_event('click')
        page.wait_for_selector(f'html[lang="{lang}"] #credentials')
        page.evaluate('document.fonts.ready')
        target = root / 'public' / f'Adam-Xu-Resume-{code}.pdf'
        pdf = page.pdf(prefer_css_page_size=True, tagged=True)
        target.write_bytes(pdf)
        (root / 'dist' / target.name).write_bytes(pdf)
    browser.close()
    server.shutdown()
