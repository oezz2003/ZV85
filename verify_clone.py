import asyncio
from playwright.async_api import async_playwright

async def verify_clone():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1440, "height": 900})
        await page.goto("http://localhost:3000", wait_until="networkidle")
        await page.screenshot(path="analysis/clone_page.png", full_page=True)
        print("Clone page screenshot saved at analysis/clone_page.png")
        await browser.close()

if __name__ == "__main__":
    asyncio.run(verify_clone())
