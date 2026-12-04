import asyncio
import json
from playwright.async_api import async_playwright

async def get_all_products_full():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1440, "height": 900})
        await page.goto('https://zv85.whop.site/', wait_until='networkidle')

        products = await page.evaluate('''() => {
            const results = [];
            // Find all product cards
            // Typically cards have a link with /products/
            const productLinks = Array.from(document.querySelectorAll('a[href^="/products/"]'));
            
            const seen = new Set();
            for (const a of productLinks) {
                const href = a.getAttribute('href');
                const text = a.innerText.trim();
                const img = a.querySelector('img');
                
                // If it's a card container with text
                if (text && !seen.has(href + text)) {
                    seen.add(href + text);
                    const lines = text.split('\\n').map(l => l.trim()).filter(Boolean);
                    results.push({
                        href,
                        rawText: text,
                        lines,
                        imgSrc: img ? img.src : null,
                        imgAlt: img ? img.alt : ''
                    });
                }
            }
            return results;
        }''')

        with open('analysis/products_full.json', 'w', encoding='utf-8') as f:
            json.dump(products, f, ensure_ascii=False, indent=2)

        print(f"Total products extracted: {len(products)}")
        await browser.close()

if __name__ == '__main__':
    asyncio.run(get_all_products_full())
