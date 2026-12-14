import playwright from 'playwright';
import { mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const screenshotsDir = join(__dirname, 'screenshots');

// Create screenshots directory
await mkdir(screenshotsDir, { recursive: true });

console.log(`Screenshots will be saved to: ${screenshotsDir}\n`);

const baseUrl = 'http://localhost:5173';

// Pages to screenshot
const pages = [
  { path: '/', name: '01-home-page.png', description: 'Home Page' },
  { path: '/about', name: '02-about-page.png', description: 'About Page' },
  { path: '/notices', name: '03-notices-page.png', description: 'Notices Page' },
  { path: '/programs', name: '04-programs-page.png', description: 'Programs Page' },
  { path: '/programs/youth-leadership', name: '05-program-details-leadership.png', description: 'Program Details - Leadership' },
  { path: '/programs/tech-skills', name: '06-program-details-tech.png', description: 'Program Details - Tech Skills' },
  { path: '/contact', name: '07-contact-page.png', description: 'Contact Page' },
  { path: '/not-found-404', name: '08-404-page.png', description: '404 Page' }
];

// Mobile pages
const mobilePages = [
  { path: '/', name: '09-mobile-home.png', description: 'Mobile - Home' },
  { path: '/programs', name: '10-mobile-programs.png', description: 'Mobile - Programs' },
  { path: '/contact', name: '11-mobile-contact.png', description: 'Mobile - Contact' }
];

async function takeScreenshots() {
  console.log('Launching browser...\n');
  
  const browser = await playwright.chromium.launch();
  
  try {
    // Desktop screenshots
    console.log('=== DESKTOP SCREENSHOTS ===\n');
    const desktopContext = await browser.newContext({
      viewport: { width: 1920, height: 1080 }
    });
    const desktopPage = await desktopContext.newPage();
    
    let successCount = 0;
    
    for (const page of pages) {
      try {
        const url = `${baseUrl}${page.path}`;
        console.log(`[${page.description}]`);
        console.log(`Navigating to: ${url}`);
        
        await desktopPage.goto(url, { waitUntil: 'networkidle' });
        await desktopPage.waitForTimeout(1000); // Extra wait for animations
        
        const outputPath = join(screenshotsDir, page.name);
        await desktopPage.screenshot({ 
          path: outputPath, 
          fullPage: true 
        });
        
        console.log(`✓ Screenshot saved: ${page.name}\n`);
        successCount++;
      } catch (error) {
        console.log(`✗ Failed: ${error.message}\n`);
      }
    }
    
    await desktopContext.close();
    
    console.log(`Desktop screenshots: ${successCount} / ${pages.length} captured\n`);
    
    // Mobile screenshots
    console.log('=== MOBILE SCREENSHOTS ===\n');
    const mobileContext = await browser.newContext({
      viewport: { width: 375, height: 812 },
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1'
    });
    const mobilePage = await mobileContext.newPage();
    
    let mobileSuccessCount = 0;
    
    for (const page of mobilePages) {
      try {
        const url = `${baseUrl}${page.path}`;
        console.log(`[${page.description}]`);
        console.log(`Navigating to: ${url}`);
        
        await mobilePage.goto(url, { waitUntil: 'networkidle' });
        await mobilePage.waitForTimeout(1000);
        
        const outputPath = join(screenshotsDir, page.name);
        await mobilePage.screenshot({ 
          path: outputPath, 
          fullPage: true 
        });
        
        console.log(`✓ Screenshot saved: ${page.name}\n`);
        mobileSuccessCount++;
      } catch (error) {
        console.log(`✗ Failed: ${error.message}\n`);
      }
    }
    
    await mobileContext.close();
    
    console.log(`Mobile screenshots: ${mobileSuccessCount} / ${mobilePages.length} captured\n`);
    
    // Summary
    console.log('==========================================');
    console.log('Screenshot capture complete!');
    console.log(`Desktop: ${successCount} / ${pages.length}`);
    console.log(`Mobile: ${mobileSuccessCount} / ${mobilePages.length}`);
    console.log(`Total: ${successCount + mobileSuccessCount} / ${pages.length + mobilePages.length}`);
    console.log(`Location: ${screenshotsDir}`);
    console.log('==========================================');
    
  } finally {
    await browser.close();
  }
}

// Run the screenshot function
takeScreenshots().catch(console.error);
