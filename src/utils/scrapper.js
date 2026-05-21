const puppeteer = require('puppeteer')
const fs = require('fs')

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const scrapper = async (url) => {
  const browser = await puppeteer.launch({
    headless: false
  })

  const page = await browser.newPage()
  await page.goto(url)

  let products = []

  for (let i = 1; i <= 7; i++) {
    console.log(`Página ${i}`)

    // ACEPTAR COOKIES (si aparece)
    try {
      await page.click('#sp-cc-accept')
    } catch {
      console.log('No se pudo aceptar las cookies o no apareció el banner.')
    }

    // CERRAR POPUP LOGIN (si aparece)
    try {
      await page.evaluate(() => {
        document
          .querySelectorAll('div[role="dialog"]')
          .forEach((el) => el.remove())
      })
    } catch {
      console.log('No se pudo cerrar el popup de login.')
    }

    await page.waitForSelector('[data-component-type="s-search-result"]')

    await sleep(1 * 1000)
    const data = await page.$$eval(
      '[data-component-type="s-search-result"]',
      (items) =>
        items.map((item) => ({
          //Aplicamos el ternario para cada campo, ya que algunos productos pueden no tener precio o imagen, y así evitamos errores al intentar acceder a propiedades de elementos que no existen.
          title: item.querySelector('h2 span')?.innerText || 'sin título',
          price:
            item.querySelector('.a-price .a-offscreen')?.innerText ||
            'fuera de stock',
          img: item.querySelector('img')?.src || 'fuera de stock'
        }))
    )

    products.push(...data)

    // siguiente página
    const nextButton = await page.$('a.s-pagination-next')

    if (!nextButton) {
      console.log('No hay más páginas')
      break
    }

    await Promise.all([
      nextButton.click(),
      page.waitForNavigation({
        waitUntil: 'networkidle2'
      })
    ])

    console.log(`Total acumulado: ${products.length}`)
  }
  // Guardamos los productos en un archivo JSON con formato legible
  fs.writeFileSync('products.json', JSON.stringify(products, null, 2))

  console.log('FIN SCRAPING:', products.length)

  await browser.close()
}

module.exports = { scrapper }
