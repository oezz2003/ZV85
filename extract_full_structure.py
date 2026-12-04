import asyncio
import json
from playwright.async_api import async_playwright

async def extract_html_and_styles():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1440, "height": 900})
        await page.goto("https://zv85.whop.site/", wait_until="networkidle")

        # Get style sheets or custom css variables
        css_vars = await page.evaluate("""() => {
            const root = document.documentElement;
            const computed = window.getComputedStyle(root);
            const bodyComputed = window.getComputedStyle(document.body);
            
            // extract all products
            // Find all anchor links that go to /products/... or contain images and prices
            const cards = [];
            const links = Array.from(document.querySelectorAll('a'));
            links.forEach(a => {
                const text = a.innerText.trim();
                const img = a.querySelector('img');
                if (img || text.includes('EGP') || text.includes('Contact us')) {
                    cards.push({
                        href: a.getAttribute('href'),
                        text: text,
                        imgSrc: img ? img.src : null,
                        imgAlt: img ? img.alt : null
                    });
                }
            });

            return {
                html: document.querySelector('main')?.innerHTML || document.body.innerHTML,
                header: document.querySelector('header')?.outerHTML || '',
                footer: document.querySelector('footer')?.outerHTML || '',
                cards: cards
            };
        }""")

        with open("analysis/extracted_content.json", "w", encoding="utf-8") as f:
            json.dump(css_vars, f, ensure_ascii=False, indent=2)

        print("Extracted content successfully.")
        await browser.close()

if __name__ == "__main__":
    asyncio.run(extract_html_and_styles())
