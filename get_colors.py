import asyncio
import json
from playwright.async_api import async_playwright

async def get_site_details():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1440, "height": 900})
        await page.goto("https://zv85.whop.site/", wait_until="networkidle")

        site_data = await page.evaluate("""() => {
            // Colors and font styles
            const body = document.body;
            const computed = window.getComputedStyle(body);
            
            // Get all sections and their exact structure
            const sections = Array.from(document.querySelectorAll('section, header, footer, main > div')).map(s => ({
                id: s.id,
                className: s.className,
                textExcerpt: s.innerText.slice(0, 100).replace(/\\n/g, ' ')
            }));

            // Extract all products with title, price, tag, image, link
            // In Whop stores, items usually have a card structure
            const productElements = Array.from(document.querySelectorAll('a, div')).filter(el => {
                const text = el.innerText || '';
                return (text.includes('EGP') || text.includes('Contact us')) && 
                       (text.includes('WATCH') || text.includes('BAG') || text.includes('watches') || text.includes('Bag') || text.includes('Watch'));
            });

            return {
                bodyBg: computed.backgroundColor,
                textColor: computed.color,
                fontFamily: computed.fontFamily,
                sections
            };
        }""")

        print(json.dumps(site_data, indent=2))
        await browser.close()

if __name__ == "__main__":
    asyncio.run(get_site_details())
