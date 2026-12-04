import asyncio
import json
from playwright.async_api import async_playwright

async def get_all_tokens():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto('https://zv85.whop.site/', wait_until='networkidle')

        tokens = await page.evaluate('''() => {
            const btn = document.querySelector('.bg-accent');
            const card = document.querySelector('.bg-card');
            const paper = document.querySelector('.bg-paper');
            const ink = document.querySelector('.bg-ink');
            const muted = document.querySelector('.text-muted');

            return {
                accentBg: btn ? getComputedStyle(btn).backgroundColor : null,
                accentColor: btn ? getComputedStyle(btn).color : null,
                cardBg: card ? getComputedStyle(card).backgroundColor : null,
                paperBg: paper ? getComputedStyle(paper).backgroundColor : null,
                inkBg: ink ? getComputedStyle(ink).backgroundColor : null,
                textColor: ink ? getComputedStyle(ink).color : null,
                mutedColor: muted ? getComputedStyle(muted).color : null
            };
        }''')
        print(json.dumps(tokens, indent=2))
        await browser.close()

if __name__ == '__main__':
    asyncio.run(get_all_tokens())
