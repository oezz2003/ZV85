import asyncio
import json
from playwright.async_api import async_playwright

async def get_sections_data():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto('https://zv85.whop.site/', wait_until='networkidle')

        data = await page.evaluate('''() => {
            // Header
            const header = {
                logo: document.querySelector('header a, nav a')?.innerText.trim(),
                links: Array.from(document.querySelectorAll('header nav a, nav a')).map(a => ({
                    text: a.innerText.trim(),
                    href: a.getAttribute('href')
                }))
            };

            // Hero
            const hero = {
                badge: document.querySelector('main span, main p')?.innerText.trim(),
                title: document.querySelector('h1')?.innerText.trim(),
                subtitle: document.querySelector('h1 + p, main p.text-xl, main p.text-lg')?.innerText.trim(),
                heroImg: document.querySelector('main img')?.src
            };

            // FAQs
            const faqs = Array.from(document.querySelectorAll('details')).map(d => ({
                question: d.querySelector('summary')?.innerText.replace('+', '').trim(),
                answer: d.querySelector('p')?.innerText.trim()
            }));

            // Process steps (01, 02, 03, 04)
            const steps = [];
            const stepNums = Array.from(document.querySelectorAll('div, span')).filter(el => /0[1-4]/.test(el.innerText?.trim()) && el.children.length === 0);
            stepNums.forEach(numEl => {
                const parent = numEl.closest('div');
                if (parent) {
                    const text = parent.innerText.split('\\n').map(t => t.trim()).filter(Boolean);
                    if (text.length >= 2) {
                        steps.push({
                            number: text[0],
                            title: text[1],
                            description: text[2] || ''
                        });
                    }
                }
            });

            // Brands
            const brandEls = Array.from(document.querySelectorAll('a, div')).filter(el => el.innerText?.includes('pieces in now') || el.innerText?.includes('piece in now'));
            const brands = brandEls.map(b => {
                const parts = b.innerText.split('\\n').map(s => s.trim()).filter(Boolean);
                const img = b.querySelector('img');
                return {
                    name: parts[0],
                    count: parts[1],
                    img: img ? img.src : null
                };
            });

            return {
                header,
                faqs,
                brands
            };
        }''')

        with open('analysis/site_components.json', 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)

        print("Components extracted.")
        await browser.close()

if __name__ == '__main__':
    asyncio.run(get_sections_data())
