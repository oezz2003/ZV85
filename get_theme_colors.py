import asyncio
import json
from playwright.async_api import async_playwright

async def get_css_rules():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto('https://zv85.whop.site/', wait_until='networkidle')

        colors = await page.evaluate('''() => {
            const el1 = document.querySelector('.bg-paper');
            const el2 = document.querySelector('.bg-ink');
            const el3 = document.querySelector('.bg-card');
            const el4 = document.querySelector('.text-muted');
            const el5 = document.querySelector('.border-line');

            return {
                bgPaper: el1 ? getComputedStyle(el1).backgroundColor : null,
                bgInk: el2 ? getComputedStyle(el2).backgroundColor : null,
                bgCard: el3 ? getComputedStyle(el3).backgroundColor : null,
                textMuted: el4 ? getComputedStyle(el4).color : null,
                borderLine: el5 ? getComputedStyle(el5).borderColor : null,
            };
        }''')
        print(json.dumps(colors, indent=2))
        await browser.close()

if __name__ == '__main__':
    asyncio.run(get_css_rules())
