import asyncio
import json
import os
from playwright.async_api import async_playwright

async def inspect_page():
    async with async_playwright() as p:
        # Launch browser
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(
            viewport={"width": 1440, "height": 900},
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        )
        page = await context.new_page()

        print("Navigating to https://zv85.whop.site/ ...")
        await page.goto("https://zv85.whop.site/", wait_until="networkidle")
        
        # Take full page screenshot
        os.makedirs("analysis", exist_ok=True)
        await page.screenshot(path="analysis/fullpage.png", full_page=True)
        print("Screenshot saved to analysis/fullpage.png")

        # Extract structured content
        data = await page.evaluate("""() => {
            const getComputedStyleData = (el) => {
                if (!el) return null;
                const style = window.getComputedStyle(el);
                return {
                    backgroundColor: style.backgroundColor,
                    color: style.color,
                    fontFamily: style.fontFamily,
                    fontSize: style.fontSize,
                };
            };

            // Title & meta
            const title = document.title;
            const metaDescription = document.querySelector('meta[name="description"]')?.content || "";

            // Navigation items
            const navLinks = Array.from(document.querySelectorAll('nav a, header a')).map(a => ({
                text: a.innerText.trim(),
                href: a.href
            })).filter(item => item.text.length > 0);

            // Headings and sections
            const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4')).map(h => ({
                tag: h.tagName.toLowerCase(),
                text: h.innerText.trim()
            })).filter(h => h.text.length > 0);

            // Products or cards
            const cards = [];
            // Let's find product/item blocks
            const elements = document.querySelectorAll('*');
            // Look for price patterns or product cards
            const images = Array.from(document.querySelectorAll('img')).map(img => ({
                src: img.src,
                alt: img.alt,
                naturalWidth: img.naturalWidth,
                naturalHeight: img.naturalHeight
            })).filter(img => img.src && !img.src.startsWith('data:'));

            // Look for text blocks
            const buttons = Array.from(document.querySelectorAll('button, a[role="button"]')).map(b => ({
                text: b.innerText.trim(),
                classes: b.className
            })).filter(b => b.text.length > 0);

            return {
                title,
                metaDescription,
                navLinks,
                headings,
                imagesCount: images.length,
                images: images.slice(0, 50),
                buttons
            };
        }""")

        with open("analysis/scraped_structure.json", "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        print("Scraped structure saved to analysis/scraped_structure.json")

        # Also get all inner texts in sequence to see exact content blocks
        body_text = await page.evaluate("() => document.body.innerText")
        with open("analysis/body_text.txt", "w", encoding="utf-8") as f:
            f.write(body_text)

        await browser.close()

if __name__ == "__main__":
    asyncio.run(inspect_page())
