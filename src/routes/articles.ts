import {Router} from 'express'

import { runAllScrapers } from '../services/scraperServices.js'
import { getCached, refreshArticles } from '../jobs/scraperJob.js'
import { scrapers } from '../scrapers/index.js'
import { SECTORS, isSector, type Sector } from '../scrapers/types.js'

const router = Router()

router.get('/sources', (_req, res) => {
    res.json({ sources: Object.keys(scrapers) })
})

router.get('/', async (req, res) => {
    //picks source from url
    const raw = req.query.source

    //normalizes the three cases of source(s) into one shape, an array:
    const requested: string[] = (Array.isArray(raw) ? raw : raw ? [raw] : [])
        //This lets people also write ?source=punch,guardian.
        .flatMap(v => String(v).split(','))
        //Removes stray spaces and lowercases,
        .map(s => s.trim().toLowerCase())
        //Drops empty strings
        .filter(Boolean)

    //collects any requested ids that aren't keys in your scrapers object
    const unknown = requested.filter(id => !Object.hasOwn(scrapers, id))
    if (unknown.length) {
        return res.status(400).json({
            message: `Unknown source(s): ${unknown.join(', ')}`,
            available: Object.keys(scrapers)
        })
    }

    //normalizing for ?sector=culture,celebrity
    const rawSector = req.query.sector
    const sectors = (Array.isArray(rawSector) ? rawSector : rawSector ? [rawSector] : [])
        .flatMap(v => String(v).split(','))
        .map(s => s.trim().toLowerCase())
        .filter(Boolean)

    //reject sectors that aren't in SECTORS
    const unknownSectors = sectors.filter(s => !isSector(s))
    if (unknownSectors.length) {
        return res.status(400).json({
            message: `Unknown sector(s): ${unknownSectors.join(', ')}`,
            available: SECTORS
        })
    }

    try {
        const src = requested.length ? requested : undefined
        const sec = sectors.length ? (sectors as Sector[]) : undefined

        let data = getCached(src, sec)
        if (data.updatedAt === null) {          // cold start, first scrape not done yet
            await refreshArticles()
            data = getCached(src, sec)
        }
        const STALE_MS = 45 * 60 * 1000
        if (data.updatedAt && Date.now() - Date.parse(data.updatedAt) > STALE_MS) {
            refreshArticles().catch(console.error)   // self-heal if the pinger failed
        }
        res.json(data)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Failed to Load Articles' })
    }
})

export default router; 