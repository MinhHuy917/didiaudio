const assert = require('node:assert/strict')
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright-core')
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4194'
;(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROME_PATH ||
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--enable-unsafe-swiftshader'],
  })
  try {
    for (const route of ['/', '/products/loa-jbl-partyBox-stage-320']) {
      const page = await browser.newPage({
        viewport: { width: 390, height: 844 },
        reducedMotion: 'reduce',
      })
      const errors = []
      page.on('pageerror', (e) => errors.push(e.message))
      // Models and decoder must work without a third-party CDN.
      await page.route('**/*', (r) =>
        r.request().url().startsWith(base) ? r.continue() : r.abort(),
      )
      await page.goto(base + route, { waitUntil: 'domcontentloaded' })
      const frame =
        route === '/'
          ? page.locator('#speaker-360')
          : page.locator('section[aria-label^="Gallery"]')
      await frame.scrollIntoViewIfNeeded()
      await page.waitForFunction(
        () => document.querySelector('model-viewer')?.loaded,
        undefined,
        { timeout: 60000 },
      )
      if (route !== '/') {
        assert.equal(
          await page
            .locator('model-viewer')
            .evaluate((node) => !!node.closest('[inert]')),
          true,
        )
        await page.getByRole('tab', { name: '360° · Tương tác' }).click()
        assert.equal(
          await page
            .locator('model-viewer')
            .evaluate((node) => !!node.closest('[inert]')),
          false,
        )
      }
      const viewer = page.locator('model-viewer')
      await viewer.scrollIntoViewIfNeeded()
      await page.waitForFunction(
        () => document.querySelector('model-viewer')?.modelIsVisible,
      )
      const before = await viewer.evaluate(
        (node) => node.getCameraOrbit().theta,
      )
      const box = await viewer.boundingBox()
      await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.5)
      await page.mouse.down()
      await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.5, {
        steps: 15,
      })
      await page.mouse.up()
      await page.waitForFunction(
        (theta) =>
          Math.abs(
            document.querySelector('model-viewer').getCameraOrbit().theta -
              theta,
          ) > 0.05,
        before,
      )
      const bounds = await viewer.evaluate((node) => node.getDimensions())
      assert.ok(Math.abs(bounds.y - 1.04291) < 0.01, 'scale preserved')
      assert.deepEqual(errors, [])
      await page.screenshot({
        path: `/tmp/didi-auto-360-${route === '/' ? 'home' : 'product'}.png`,
      })
      console.log(
        JSON.stringify({
          route,
          automaticallyLoaded: true,
          dragRotates: true,
          bounds,
          errors,
        }),
      )
      await page.close()
    }
  } finally {
    await browser.close()
  }
})().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
