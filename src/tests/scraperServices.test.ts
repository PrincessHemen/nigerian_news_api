import {beforeEach, expect, test, vi } from 'vitest'

//Unit Tests for API

//Create mock scrapers s
const { mockScrapers } = vi.hoisted(() => ({
    mockScrapers: {
        punch: vi.fn(),
        vanguard: vi.fn(),
        premiumtimes: vi.fn(),
        guardian: vi.fn(),
        thisday: vi.fn(),
        dailytrust: vi.fn(),
        nigeriantribune: vi.fn(),
        blueprint: vi.fn(),
        newtelegraph: vi.fn(),
        peoplesgazette: vi.fn(),
        legit: vi.fn(),
        businessday: vi.fn(),
        nairametrics: vi.fn(),
        techpoint: vi.fn(),
        ovation: vi.fn(),
        lindaikeji: vi.fn(),
        bellanaija: vi.fn(),
        culturecustodian: vi.fn(),
        brila: vi.fn(),
        soccernet: vi.fn(),
        dailypost: vi.fn(),
    }
}))

//Replace the actual scraper registry with these mocks
vi.mock('../scrapers/index.ts', () => ({
    scrapers: mockScrapers,
    sourceSectors: {}
}))

import { runAllScrapers } from '../services/scraperServices.js';

beforeEach(() => {
    vi.clearAllMocks()
})

const samepleArticle = {
    title: 'Test Article',
    url: 'https://www.example.com/article',
    image: null
}

test.each(Object.keys(mockScrapers))('%s scraper returns articles successfully', async (sourceId) => {

    const scraper = mockScrapers[sourceId as keyof typeof mockScrapers]

    scraper.mockResolvedValue([samepleArticle])

    const {articles, errors} = await runAllScrapers([sourceId])

    expect(articles).toHaveLength(1)
    expect(articles[0]?.sourceId).toBe(sourceId)
    expect(articles[0]?.title).toBe('Test Article')
    expect(errors).toEqual([])
})

test('only executes the requested scraper', async () => {
    mockScrapers.punch.mockResolvedValue([samepleArticle])
    mockScrapers.vanguard.mockResolvedValue([])

    await runAllScrapers(['punch'])

    expect(mockScrapers.punch).toHaveBeenCalled()
    expect(mockScrapers.vanguard).not.toHaveBeenCalled() 
})