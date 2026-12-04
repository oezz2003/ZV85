import asyncio
import json
from playwright.async_api import async_playwright

async def get_styles():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto('https://zv85.whop.site/', wait_until='networkidle')
        
        info = await page.evaluate('''() => {
            const bodyStyle = getComputedStyle(document.body);
            const h1 = document.querySelector('h1');
            const heroBtn = document.querySelector('a[href*="products"], button');
            
            // Look for custom CSS variables defined in :root or body
            const computedRoot = getComputedStyle(document.documentElement);
            
            return {
                bg: bodyStyle.backgroundColor,
                color: bodyStyle.color,
                fontFamily: bodyStyle.fontFamily,
                h1Font: h1 ? getComputedStyle(h1).fontFamily : null,
                h1Size: h1 ? getComputedStyle(h1).fontSize : null,
                btnBg: heroBtn ? getComputedStyle(heroBtn).backgroundColor : null,
                btnColor: heroBtn ? getComputedStyle(heroBtn).color : null
            };
        }''')
        print(json.dumps(info, indent=2))
        await browser.close()

if __name__ == '__main__':
    asyncio.run(get_styles())
