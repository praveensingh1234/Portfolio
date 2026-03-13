import asyncio
from playwright import async_api
from playwright.async_api import expect

async def run_test():
    pw = None
    browser = None
    context = None

    try:
        # Start a Playwright session in asynchronous mode
        pw = await async_api.async_playwright().start()

        # Launch a Chromium browser in headless mode with custom arguments
        browser = await pw.chromium.launch(
            headless=True,
            args=[
                "--window-size=1280,720",         # Set the browser window size
                "--disable-dev-shm-usage",        # Avoid using /dev/shm which can cause issues in containers
                "--ipc=host",                     # Use host-level IPC for better stability
                "--single-process"                # Run the browser in a single process mode
            ],
        )

        # Create a new browser context (like an incognito window)
        context = await browser.new_context()
        context.set_default_timeout(5000)

        # Open a new page in the browser context
        page = await context.new_page()

        # Interact with the page elements to simulate user flow
        # -> Navigate to http://localhost:3000
        await page.goto("http://localhost:3000", wait_until="commit", timeout=10000)
        
        # -> Click the 'About' link in the top navigation, then immediately click the 'Projects' link, then find/scroll to the Projects section (search for 'Featured Work' / '03.' text) to verify it is visible and the Projects nav item is active/highlighted.
        frame = context.pages[-1]
        # Click element
        elem = frame.locator('xpath=/html/body/main/header/div/nav/button/a').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        
        frame = context.pages[-1]
        # Click element
        elem = frame.locator('xpath=/html/body/main/header/div/nav/button[3]/a').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        
        # -> Click the 'Projects' top navigation link to ensure it is active/highlighted, then finish the test and report results.
        frame = context.pages[-1]
        # Click element
        elem = frame.locator('xpath=/html/body/main/header/div/nav/button[3]/a').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        
        # --> Assertions to verify final state
        frame = context.pages[-1]
        # Assert top navigation (using the 'About' nav button) is visible
        assert await frame.locator('xpath=/html/body/main/header/div/nav/button[1]').is_visible(), "Top navigation (About button) is not visible"
        
        # Assert Projects section (03.) is visible
        assert await frame.locator('xpath=/html/body/main/div/section[4]/div[1]/h2/span').is_visible(), "Projects section (03.) is not visible"
        
        # Assert Projects navigation item is highlighted/active (check anchor and parent button for aria-current or active class)
        proj_anchor = frame.locator('xpath=/html/body/main/header/div/nav/button[3]/a')
        proj_btn = frame.locator('xpath=/html/body/main/header/div/nav/button[3]')
        aria_anchor = await proj_anchor.get_attribute('aria-current')
        class_anchor = await proj_anchor.get_attribute('class')
        aria_btn = await proj_btn.get_attribute('aria-current')
        class_btn = await proj_btn.get_attribute('class')
        is_active = False
        if aria_anchor and aria_anchor.lower() in ('page','true','activated','active'):
            is_active = True
        if class_anchor and any(k in class_anchor.lower() for k in ('active','current','is-active','selected','highlight')):
            is_active = True
        if aria_btn and aria_btn.lower() in ('page','true','activated','active'):
            is_active = True
        if class_btn and any(k in class_btn.lower() for k in ('active','current','is-active','selected','highlight')):
            is_active = True
        assert is_active, "Projects navigation item does not appear to be highlighted/active. No aria-current or active class detected."
        await asyncio.sleep(5)

    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()

asyncio.run(run_test())
    