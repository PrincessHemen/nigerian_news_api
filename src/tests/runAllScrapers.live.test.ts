import { expect, test } from 'vitest'
import { runAllScrapers } from '../services/scraperServices.js'

//Integration Test for API

test.each(['punch', 'vanguard', 'premiumtimes', 'thisday', 'nigeriantribune', 'dailypost', 'lindaikeji', 'pulseng', 'soccernet', 'dailytrust', 'thesun', 'blueprint', 'newtelegraph', 'peoplesgazette', 'ripples', 'newsguru', 'informationng', 'businessday', 'nairametrics', 'techpoint', 'ovation', 'zikoko', 'bellanaija', 'culturecustodian', 'completesports', 'owngoal', 'saharareporters', 'legit', 'dailynigerian', 'brila'])('%s scraper returns valid articles', async (sourceId) => {
  const { articles, errors } = await runAllScrapers([sourceId])

  expect(errors).toEqual([])
  expect(articles.length).toBeGreaterThan(0)

  for (const article of articles) {
    expect(article.sourceId).toBe(sourceId)
    expect(article.title.trim()).not.toBe('')
    expect(article.url).toMatch(/^https?:\/\//)
    if (article.image !== null) {
      expect(article.image).toMatch(/^https?:\/\//)
    }
  }
}, 30_000)
