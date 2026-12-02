import { scrapeRss, scrapeHtml, scrapeWpJson } from './generic.js'
import type { NewsArticle, SourceConfig, Sector } from './types.js'

//testing if source is Cloudfare blocked: $ curl -sI -m 15 -A "$UA" "https://www.site.com" | grep -iE "^(HTTP|server|cf-|content-type)"

const sources: Record<string, SourceConfig> = {
    // Site with a feed 
    punch: { type: 'rss', feedUrl: 'https://punchng.com/feed/', sectors: ['currentaffairs'] },
    premiumtimes: { type: 'rss', feedUrl: 'https://www.premiumtimesng.com/feed/', sectors: ['currentaffairs'] },
    vanguard: {type: 'rss', feedUrl: 'https://www.vanguardngr.com/feed/', sectors: ['currentaffairs']},
    thisday: {type: 'rss', feedUrl: 'https://www.thisdaylive.com/feed/', sectors: ['currentaffairs']},
    nigeriantribune: {type: 'rss', feedUrl: 'https://tribuneonlineng.com/feed/', sectors: ['currentaffairs']},
    dailypost: {type: 'rss', feedUrl: 'https://dailypost.ng/feed/', sectors: ['currentaffairs']},

    //Sites using Wordpress JSON
    dailytrust: { type: 'custom', run: () => scrapeWpJson('https://dailytrust.com/'), sectors: ['currentaffairs'] },
    thesun: { type: 'custom', run: () => scrapeWpJson('https://thesun.ng/'), sectors: ['currentaffairs']},
    leadership: { type: 'custom', run: () => scrapeWpJson('https://leadership.ng/'), sectors: ['currentaffairs'] },
    channelstv: { type: 'custom', run: () => scrapeWpJson('https://www.channelstv.com/'), sectors: ['currentaffairs']},

    // Site using  raw HTML (fill in the selectors from DevTools)
    //examplesite: {
        //type: 'html',
        //url: 'www.siteurl.com',
        //selectors: { item: 'article', link: 'h3 a', image: 'a img' },
        //sectors: ['sitesector'],
    //}, 

    saharareporters: {
        type: 'html',
        url: 'https://saharareporters.com/',  
        selectors: {
            item: '.card-content',
            link: 'h2.title a',
            image: 'img.figure'
        },
        sectors: ['currentaffairs']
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
