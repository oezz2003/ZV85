import asyncio
from playwright.async_api import async_playwright

async def snap_new_design():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1440, "height": 900})
        
        # 1. Home page
        await page.goto("http://localhost:3000", wait_until="networkidle")
        await page.screenshot(path="analysis/new_luxury_home.png", full_page=True)
        print("Home screenshot saved.")

        # 2. Product detail page
        await page.goto("http://localhost:3000/products/grande-classique-l45230976", wait_until="networkidle")
        await page.screenshot(path="analysis/new_product_detail.png", full_page=True)
        print("Product detail screenshot saved.")

        # 3. Admin dashboard
        await page.goto("http://localhost:3000/admin", wait_until="networkidle")
        await page.screenshot(path="analysis/admin_dashboard.png", full_page=True)
        print("Admin dashboard screenshot saved.")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(snap_new_design())
