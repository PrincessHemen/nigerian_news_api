import { scrapeRss, scrapeHtml, scrapeWpJson } from './generic.js'
import type { NewsArticle, SourceConfig, Sector } from './types.js'

//testing if source is Cloudfare blocked: curl -i -m 15 -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36" "https://site.com" | head -30

const sources: Record<string, SourceConfig> = {
    // Site with a feed 
    punch: { type: 'rss', feedUrl: 'https://punchng.com/feed/', sectors: ['currentaffairs'] },
    premiumtimes: { type: 'rss', feedUrl: 'https://www.premiumtimesng.com/feed/', sectors: ['currentaffairs'] },
    vanguard: {type: 'rss', feedUrl: 'https://www.vanguardngr.com/feed/', sectors: ['currentaffairs']},
    thisday: {type: 'rss', feedUrl: 'https://www.thisdaylive.com/feed/', sectors: ['currentaffairs']},
    nigeriantribune: {type: 'rss', feedUrl: 'https://tribuneonlineng.com/feed/', sectors: ['currentaffairs']},
    dailypost: {type: 'rss', feedUrl: 'https://dailypost.ng/feed/', sectors: ['currentaffairs']},
    lindaikeji: {type: 'rss', feedUrl: 'https://www.lindaikejisblog.com/feed', sectors: ['celebrity']},
    pulseng: {type: 'rss', feedUrl: 'https://www.pulse.ng/rss-articles.xml', sectors: ['celebrity', 'culture']},
    soccernet: {type: 'rss', feedUrl: 'https://soccernet.ng/feed', sectors: ['sports']},


    //Sites using Wordpress JSON
    dailytrust: { type: 'custom', run: () => scrapeWpJson('https://dailytrust.com/'), sectors: ['currentaffairs'] },
    //thesun: { type: 'custom', run: () => scrapeWpJson('https://thesun.ng/'), sectors: ['currentaffairs']},
    blueprint: { type: 'custom', run: () => scrapeWpJson('https://blueprint.ng/'), sectors: ['currentaffairs']},
    newtelegraph: { type: 'custom', run: () => scrapeWpJson('https://newtelegraphng.com/'), sectors: ['currentaffairs']},
    peoplesgazette: { type: 'custom', run: () => scrapeWpJson('https://gazettengr.com/'), sectors: ['currentaffairs']},
    //ripples: { type: 'custom', run: () => scrapeWpJson('https://www.ripplesnigeria.com/'), sectors: ['currentaffairs']},
    //newsguru: { type: 'custom', run: () => scrapeWpJson('https://thenewsguru.ng/'), sectors: ['currentaffairs']},
    //informationng: { type: 'custom', run: () => scrapeWpJson('https://www.informationng.com/'), sectors: ['currentaffairs']},
    businessday: { type: 'custom', run: () => scrapeWpJson('https://businessday.ng/'), sectors: ['currentaffairs', 'business']},
    nairametrics: { type: 'custom', run: () => scrapeWpJson('https://nairametrics.com/'), sectors: ['business']},
    techpoint: { type: 'custom', run: () => scrapeWpJson('https://techpoint.africa/'), sectors: ['tech']},
    ovation: { type: 'custom', run: () => scrapeWpJson('https://www.ovationinternational.com/'), sectors: ['celebrity']},
    //zikoko: { type: 'custom', run: () => scrapeWpJson('https://www.zikoko.com/'), sectors: ['currentaffairs', 'culture']},
    bellanaija: { type: 'custom', run: () => scrapeWpJson('https://www.bellanaija.com/'), sectors: ['celebrity', 'culture']},
    culturecustodian: { type: 'custom', run: () => scrapeWpJson('https://culturecustodian.com/'), sectors: ['culture']},
    completesports: { type: 'custom', run: () => scrapeWpJson('https://www.completesports.com/'), sectors: ['sports']},
    //owngoal: { type: 'custom', run: () => scrapeWpJson('https://owngoalnigeria.com/'), sectors: ['sports']},
    

    // Site using  raw HTML (fill in the selectors from DevTools)
    //examplesite: {
        //type: 'html',
        //url: 'www.siteurl.com',
        //selectors: { item: 'article', link: 'h3 a', image: 'a img' },
        //sectors: ['sitesector'],
    //}, 

    //saharareporters: {
        //type: 'html',
        //url: 'https://saharareporters.com/',  
        //selectors: {
            //item: '.card-content',
            //link: 'h2.title a',
            //image: 'img.figure'
        //},
        //sectors: ['currentaffairs']
    //},

    legit: {
        type: 'html',
        url: 'https://www.legit.ng/',
        selectors: {
            item: 'article[data-post-id]',
            link: 'a[class*="__headline"]',
            image: 'img.thumbnail-picture__img'
        },
        sectors: ['currentaffairs', 'celebrity']
    },

    //dailynigerian: {
        //type: 'html',
        //url: 'https://dailynigerian.com/',
        //selectors: {
            //item: '.td_module_wrap',
            //link: '.entry-title a',
            //image: '.td-module-thumb .entry-thumb'
        //},
        //sectors: ['currentaffairs']
    //},

    brila: {
        type: 'html',
        url: 'https://brila.net',
        selectors: {
            item: '.hub-card',
            link: 'h3 a[href*="/article/"]',
            image: 'figure img',
        },
        sectors: ['sports'],
    },
}

export const scrapers: Record<string, () => Promise<NewsArticle[]>> = Object.fromEntries(
    Object.entries(sources).map(([id, cfg]) => [
        id,
        () => {
            switch (cfg.type) {
                case 'rss': return scrapeRss(cfg.feedUrl)
                case 'html': return scrapeHtml(cfg.url, cfg.selectors)
                case 'custom': return cfg.run()
            }
        }
    ])
)

// sourceId -> its sectors, e.g. { punch: ['currentaffairs'], zikoko: ['culture', 'celebrity'] }
export const sourceSectors: Record<string, Sector[]> = Object.fromEntries(
    Object.entries(sources).map(([id, cfg]) => [id, cfg.sectors])
)
