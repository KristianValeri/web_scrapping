const puppeteer = require('puppeteer');
const fs = require('fs');

const booksData = [];

const scrapper = async (url) => {
    const browser = await puppeteer.launch({ headless: false });
    const page = await browser.newPage();
    await page.goto(url);
    
    
    repeat(page, browser);    
    
 write(booksData);
}

const repeat = async (page , browser) => {
      const arrayBooks = await page.$$(".product_pod");
    
    for(const book of arrayBooks) {

    let price = await book.$eval(".price_color", (el) => el.textContent);
    let title = await book.$eval("h3 a", (el) => el.title);
    let img = await book.$eval("img", (el) => el.src);

    let bookData = {
        title,
        price,
        img
    };
    booksData.push(bookData);
} 
     try {
      await page.$eval(".next a", (el) => el.click());
      await page.waitForNavigation();
      repeat(page, browser);
     } catch (error) {
      write(booksData);
       console.log("No more pages to scrape");
       browser.close(); 
     }
    
    }
 
const write = (booksData) => {
    fs.writeFile("books.json", JSON.stringify(booksData) , ()=> {
       console.log("File created successfully");
    });
};

module.exports = { scrapper };

