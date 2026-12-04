import asyncio
import json
import os
from playwright.async_api import async_playwright

async def extract_deep_details():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1440, "height": 900})
        await page.goto("https://zv85.whop.site/", wait_until="networkidle")

        details = await page.evaluate("""() => {
            // Find all product-like containers
            const links = Array.from(document.querySelectorAll('a')).map(a => ({
                href: a.getAttribute('href'),
                text: a.innerText.trim(),
                className: a.className
            }));

            // Extract all images with context
            const images = Array.from(document.querySelectorAll('img')).map(img => {
                const parent = img.closest('div, a, section');
                return {
                    src: img.src,
                    alt: img.alt,
                    parentText: parent ? parent.innerText.slice(0, 150).replace(/\\n+/g, ' ') : ''
                };
            });

            // Extract FAQs
            // FAQ questions and answers
            const bodyHtml = document.body.innerHTML;

            return {
                links: links.filter(l => l.text.length > 0 || l.href),
                images: images
            };
        }""")

        with open("analysis/deep_details.json", "w", encoding="utf-8") as f:
            json.dump(details, f, ensure_ascii=False, indent=2)
        print("Deep details saved.")
        await browser.close()

if __name__ == "__main__":
    asyncio.run(extract_deep_details())
