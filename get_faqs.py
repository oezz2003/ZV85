import asyncio
import json
from playwright.async_api import async_playwright

async def get_faq_answers():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto('https://zv85.whop.site/', wait_until='networkidle')

        faqs = await page.evaluate('''() => {
            const list = [];
            const details = document.querySelectorAll('details');
            details.forEach(d => {
                const q = d.querySelector('summary')?.innerText.replace('+', '').trim();
                const a = d.querySelector('p')?.innerText.trim();
                list.push({ question: q, answer: a });
            });
            return list;
        }''')
        print(json.dumps(faqs, indent=2))
        await browser.close()

if __name__ == '__main__':
    asyncio.run(get_faq_answers())
