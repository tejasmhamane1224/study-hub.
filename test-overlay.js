const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  
  // Start navigating to the local app
  await page.goto('http://localhost:5173/planner', { waitUntil: 'networkidle2' });
  
  // Click the "Start Focus" button
  // We need to find the button with text "Start Focus"
  const startButton = await page.$x("//button[contains(., 'Start Focus')]");
  if (startButton.length > 0) {
    console.log("Found Start Focus button. Clicking...");
    await startButton[0].click();
    await page.waitForTimeout(1000); // Wait for overlay
    
    // Check if overlay exists
    const overlayText = await page.$x("//h2[contains(., 'Deep Work Protocol')]");
    if (overlayText.length > 0) {
      console.log("Overlay is visible.");
    } else {
      console.log("Overlay NOT visible.");
    }
    
    // Check if we can see the top nav
    const topNav = await page.$x("//span[contains(text(), 'STUDY HUB')]");
    if (topNav.length > 0) {
      const isVisible = await topNav[0].isIntersectingViewport();
      console.log("TopNav is intersecting viewport: ", isVisible);
      // Let's check if it's covered by getting the element at the center of the top nav
      const box = await topNav[0].boundingBox();
      if (box) {
        const x = box.x + box.width / 2;
        const y = box.y + box.height / 2;
        const elemTop = await page.evaluate(({x, y}) => {
          const el = document.elementFromPoint(x, y);
          return el ? el.className : null;
        }, {x, y});
        console.log("Element at TopNav position: ", elemTop);
      }
    }
    
  } else {
    console.log("Could not find Start Focus button.");
  }
  
  await browser.close();
})();
