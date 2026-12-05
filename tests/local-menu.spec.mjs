import {test,expect} from '@playwright/test';

const base='http://127.0.0.1:8765';
const sizes=[
  {width:390,height:844},
  {width:768,height:1024},
  {width:1024,height:768}
];

for(const viewport of sizes){
  test.describe('Locally built website: menu at '+viewport.width+'px',()=>{
    test.use({viewport,colorScheme:'dark'});
    test('mobile menu opens after scrolling and permits Training dropdown',async({page})=>{
      const errors=[];
      page.on('pageerror',error=>errors.push(error.message));
      await page.goto(base+'/',{waitUntil:'load'});
      await page.evaluate(()=>window.scrollTo({top:Math.floor(document.body.scrollHeight*0.6),behavior:'instant'}));
      await page.waitForTimeout(200);
      await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(250);
      const before=await page.evaluate(()=>scrollY);
      const toggle=page.locator('.menu-toggle');
      await expect(toggle).toBeVisible();
      const header=await page.locator('.site-header').boundingBox();
      expect(header.y).toBeGreaterThanOrEqual(-2);
      expect(header.y).toBeLessThan(6);
      await toggle.click();
      await expect(page.locator('.nav-links')).toHaveClass(/open/);
      // Regression: tapping the menu partway down a long page must not
      // cause the entire top bar to vanish or jump out of the viewport.
      const afterHeader=await page.locator('.site-header').boundingBox();
      expect(afterHeader).not.toBeNull();
      expect(afterHeader.y).toBeGreaterThanOrEqual(-1);
      expect(afterHeader.y).toBeLessThanOrEqual(6);
      expect(afterHeader.height).toBeGreaterThanOrEqual(64);
      await expect(toggle).toBeVisible();
      await expect(toggle).toHaveAttribute('aria-expanded','true');
      const after=await page.evaluate(()=>scrollY);
      expect(Math.abs(after-before)).toBeLessThan(5);
      const nav=page.locator('.nav-links');
      await expect(nav).toBeVisible();
      const menuBox=await nav.boundingBox();
      expect(menuBox.y).toBeGreaterThanOrEqual(afterHeader.y+afterHeader.height-2);
      expect(menuBox.y).toBeLessThan(viewport.height);
      await nav.locator('summary').click();
      await expect(nav.locator('.nav-dropdown')).toHaveAttribute('open','');
      await page.keyboard.press('Escape');
      await expect(nav).not.toHaveClass(/open/);
      await expect(toggle).toHaveAttribute('aria-expanded','false');
      await expect(toggle).toBeVisible();
      const closedHeader=await page.locator('.site-header').boundingBox();
      expect(closedHeader.y).toBeGreaterThanOrEqual(-1);
      expect(closedHeader.y).toBeLessThanOrEqual(6);
      expect(errors).toEqual([]);
    });
  });
}

test.describe('Locally built website: motion-free assistant',()=>{
  test.use({viewport:{width:390,height:844},colorScheme:'dark'});
  test('assistant minimizes and remembers an unsent question',async({page})=>{
    await page.clock.install();
    await page.goto(base+'/',{waitUntil:'load'});
    const launcher=page.locator('#fpc-chat-launch');
    const panel=page.locator('#fpc-chat-panel');
    await expect(launcher).toBeVisible();
    await expect(panel).toBeHidden();
    await page.clock.runFor(11_000);
    await expect(launcher).toHaveClass(/is-compact/);
    await launcher.click();
    await expect(panel).toBeVisible();
    const question=page.locator('#fpc-chat-question');
    await question.fill('Do you offer private lessons?');
    await page.clock.runFor(41_000);
    await expect(panel).toBeHidden();
    await launcher.click();
    await expect(question).toHaveValue('Do you offer private lessons?');
    const state=await page.evaluate(()=>{
      const card=document.querySelector('.growth-service-card');
      return {
        hero:getComputedStyle(document.querySelector('.hero-wrap')).animationName,
        transition:getComputedStyle(card).transitionDuration,
        scroll:getComputedStyle(document.documentElement).scrollBehavior,
        panelHeight:document.querySelector('#fpc-chat-panel').getBoundingClientRect().height
      };
    });
    expect(state.hero).toBe('none');
    expect(state.transition).toBe('0s');
    expect(state.scroll).toBe('auto');
    expect(state.panelHeight).toBeLessThan(460);
  });
});

test.describe('Contact inquiry conversion tracking (mocked, no real submissions)',()=>{
  test.use({viewport:{width:390,height:844},colorScheme:'dark'});
  test('confirmed lead uses a lazy GA4 event without double pageviews',async({page})=>{
    let formspreeSuccess=false;
    await page.route('https://formspree.io/f/mljjagkr',route=>
      route.fulfill({
        status:formspreeSuccess?200:422,
        contentType:'application/json',
        body:formspreeSuccess?'{}':'{"error":"invalid"}'
      }));
    // Never contact Google Analytics while running this local test.
    await page.route('https://www.googletagmanager.com/**',route=>
      route.fulfill({status:200,contentType:'application/javascript',body:'// mocked'}));
    await page.goto(base+'/contact.html',{waitUntil:'load'});
    await page.locator('#inq-service').selectOption('Private Lessons');
    await page.locator('#inq-name').fill('Example Student');
    await page.locator('#inq-email').fill('test@example.invalid');
    await page.locator('.form-submit').click();
    await expect(page.locator('#form-status')).toContainText('could not accept');
    expect(await page.evaluate(()=>typeof window.gtag)).not.toBe('function');
    formspreeSuccess=true;
    await page.locator('.form-submit').click();
    await expect(page.locator('#form-status')).toContainText('submitted successfully');
    const analytics=await page.evaluate(()=>{
      const calls=Array.from(window.dataLayer||[],entry=>Array.from(entry));
      const events=calls.filter(args=>args[0]==='event'&&args[1]==='generate_lead');
      const configs=calls.filter(args=>args[0]==='config');
      return {events,configs};
    });
    expect(analytics.events).toHaveLength(1);
    expect(analytics.events[0][2]).toEqual({
      send_to:'G-BPV2CXLZ8F',method:'website_contact_form'
    });
    expect(analytics.configs[0][2].send_page_view).toBe(false);
    expect(JSON.stringify(analytics)).not.toContain('test@example.invalid');
    expect(JSON.stringify(analytics)).not.toContain('Example Student');
  });
});

// 2026 redesign: desktop shows the full navigation; the theme selector offers
// Light, Dark and Follow device, and the choice persists across pages.
test.describe('Locally built website: desktop navigation and theme selector',()=>{
  test.use({viewport:{width:1366,height:900},colorScheme:'dark'});
  test('desktop nav is visible and theme choice persists',async({page})=>{
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(base+'/',{waitUntil:'load'});
    await expect(page.locator('.menu-toggle')).toBeHidden();
    await expect(page.locator('.nav-links')).toBeVisible();
    await expect(page.locator('.nav-links a[data-fpc-member-login]')).toBeVisible();
    const menu=page.locator('.theme-menu');
    await menu.locator('summary').click();
    for(const label of ['Light mode','Dark mode','Follow device settings'])
      await expect(menu.getByRole('menuitemradio',{name:label})).toBeVisible();
    await menu.getByRole('menuitemradio',{name:'Light mode'}).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme','light');
    await page.goto(base+'/pricing.html',{waitUntil:'load'});
    await expect(page.locator('html')).toHaveAttribute('data-theme','light');
    const bg=await page.evaluate(()=>getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe('rgb(246, 243, 236)');
    await page.locator('.theme-menu summary').click();
    await page.getByRole('menuitemradio',{name:'Follow device settings'}).click();
    await expect(page.locator('html')).not.toHaveAttribute('data-theme',/./);
    expect(errors).toEqual([]);
  });
});
