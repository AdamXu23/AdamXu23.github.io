"""Export the built React page in both languages as continuous screen layouts."""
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
    for width in (1280, 390):
        for theme in ('light', 'dark'):
            page = browser.new_page(viewport={'width': width, 'height': 844}, color_scheme=theme)
            page.goto(f'http://127.0.0.1:{server.server_port}/')
            page.emulate_media(media='screen')
            page.add_style_tag(content='''
                .site-header { position: absolute; visibility: hidden; } .skip-link { display: none; }
                html { print-color-adjust: exact; }
            ''')
            for lang in ('zh-Hant', 'en'):
                if lang == 'en':
                    page.locator('.preferences button[lang]').dispatch_event('click')
                page.wait_for_selector(f'html[lang="{lang}"][data-theme="{theme}"] #credentials')
                page.evaluate('document.fonts.ready')
                # Keep the contact download usable outside the local build server.
                page.locator('.intro-actions a[download]').evaluate(
                    "(a) => a.href = 'https://adamxu23.github.io/VCF/AdamXuCompany.vcf'"
                )
                link = page.locator(".pdf-link").evaluate_all("links => links.find(a => getComputedStyle(a).display !== 'none').pathname")
                name = Path(link).name
                height = page.evaluate('document.documentElement.scrollHeight')
                pdf = page.pdf(width=f'{width}px', height=f'{height + 2}px',
                               print_background=True, tagged=True)
                for folder in ('public', 'dist'):
                    (root / folder / name).write_bytes(pdf)
            page.close()
    browser.close()
    server.shutdown()
