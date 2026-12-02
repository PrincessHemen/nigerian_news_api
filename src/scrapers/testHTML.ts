import { scrapeHtml } from './generic.js'

//change the url to the url of the website being tested 
const articles = await scrapeHtml('https://guardian.ng/', {
    item: 'article',
    link: 'h3 a',
    image: 'a img',
})

console.log('count:', articles.length)
console.table(articles.slice(0, 5))