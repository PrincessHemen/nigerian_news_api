import cron from 'node-cron'
import { runAllScrapers } from '../services/scraperServices.js'
import { sourceSectors } from '../scrapers/index.js'
import type { NewsArticle, Sector } from '../scrapers/types.js'

//the scraped News article and the source it came from
type Article = NewsArticle & {sourceId: string}


// ---------- Module-level state (lives in memory for as long as the server runs) ----------


// The cache. A Map keyed by article URL, so the same URL can only exist once (this is the deduplication)
const store = new Map<string, Article>()

// The list of scrapers that failed on the most recent run, returned to API callers
let errors: {source: string, error: string}[] = []

// ISO timestamp of the last completed scrape; null means no scrape has finished yet (cold start)
let updatedAt: string | null = null

// Lock flag: true while a scrape is in progress, so two runs never overlap
let running = false

// Scrapes all sources and updates the cache. Exported so the route can call it (cold start / stale data).
export async function refreshArticles() {
    //if a scrape is in progress, do nothing
    if (running) return
    //create the lock is on
    running = true
    // try/finally guarantees the lock is released even if something throws
    try {
        // Run every scraper; returns all articles found plus a list of sources that failed
        const result = await runAllScrapers()
        // Counts how many articles weren't in the cache before this run (used only for the log line)
        let newCount = 0

        for (const a of result.articles) {
             // If this URL isn't stored yet, it's new
            if (!store.has(a.url)) newCount++
            // Save it; if the URL already existed this overwrites it with the fresh copy
            store.set(a.url, a)
        }

        // --- Trim the cache so memory doesn't grow forever ---

        // Copy all stored articles into an array (a Map can't be sorted directly)
        const newest = [...store.values()]
            // Sort newest first; ISO date strings compare correctly as text, and missing dates become '' (oldest)
            .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))
            // Keep only the 1000 newest
            .slice(0, 1000)
        // Empty the Map, then refill it with only those 1000, keyed by URL again
        store.clear()
        newest.forEach(a => store.set(a.url, a))

        // Remember which sources failed this run so the API can report them
        errors = result.errors
        // Record when this scrape finished
        updatedAt = new Date().toISOString()
        // Log a summary (visible in Render's Logs tab)
        console.log(`[scrape] ${newCount} new, ${result.errors.length} failed sources`)
    } finally {
        // Always release the lock, whether the scrape succeeded or crashed
        running = false
    }
}

// Reads from the cache. Optional filters narrow by source and/or sector.
export function getCached(sourceIds?: string[], sectors?: Sector[]) {
    const articles = [...store.values()].filter(a =>
        // If sourceIds were given, keep only articles from those sources; otherwise keep all
        (!sourceIds || sourceIds.includes(a.sourceId)) &&
        // If sectors were given, keep only articles whose source belongs to at least one of them
        (!sectors || sectors.some(s => sourceSectors[a.sourceId]?.includes(s))))
    // Return the articles along with failed sources and the last-updated time so clients know how fresh it is
    return { articles, errors, updatedAt }
}

// Called once from server.ts after the server starts listening
export function startScraperJob() {
    // Scrape immediately on boot so the cache isn't empty (.catch stops a failure from crashing the app)
    refreshArticles().catch(console.error) 
    // Schedule a scrape every 30 minutes. Cron format: minute hour day month weekday
    // "*/30 * * * *" = at minute 0 and 30 of every hour          
    // warm cache on boot
    cron.schedule('*/30 * * * *', () => {
        refreshArticles().catch(console.error)
    })
}
