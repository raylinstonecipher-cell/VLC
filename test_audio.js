const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.error('PAGE ERROR:', err));
  
  await page.goto('file:///Users/raylinstonecipher/Desktop/Website Folder/index.html');
  
  console.log("Page loaded. Clicking a youtube soundtrack...");
  await page.evaluate(() => {
    window.playReadingSoundtrack('secretgarden');
  });
  
  await new Promise(r => setTimeout(r, 2000));
  
  console.log("Clicking a podcast...");
  await page.evaluate(() => {
    window.playPodcastEpisode('history');
  });

  await new Promise(r => setTimeout(r, 2000));

  await browser.close();
})();
