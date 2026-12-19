import { Router } from 'express'
import { NG_SYMBOL } from './ng-symbol.js';

const router = Router()

const page = /* html */ `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nigerian News API</title>
<link rel="icon" type="image/x-icon" href="/flag.ico" />
<style>
  :root {
    --bg: #FFFFF0; --fg: #1f1e1c; --muted: #2b2927;
    --card: #f3efe0; --border: #e2e2df; --accent: #0a7d3c;
    color-scheme: light dark;
  }
  @media (prefers-color-scheme: dark) {
    :root { --bg: #121212; --fg: #ececec; --muted: #9a9a9a;
            --card: #1c1c1c; --border: #2e2e2e; --accent: #3ddc84; }
  }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--bg); color: var(--fg);
         font: 16px/1.6 system-ui, -apple-system, Segoe UI, sans-serif; }
  main { max-width: 760px; margin: 0 auto; padding: 48px 20px 80px; }
  h1 { font-size: 2rem; margin: 0 0 6px; }
  h2 { font-size: 1.2rem; margin: 40px 0 12px; }
  p { margin: 0 0 12px; }
  .tag { color: var(--muted); }
  .badge { display: inline-block; font-size: .75rem; padding: 2px 8px; border-radius: 999px;
           background: var(--accent); color: #fff; margin-left: 8px; vertical-align: middle; }
  .sources {text-decoration: underline; font-weight: bold; font-style: oblique}
  .card { background: var(--card); border: 1px solid var(--border);
          border-radius: 10px; padding: 16px; margin-bottom: 12px; }
  .method { font-weight: 700; color: var(--accent); margin-right: 8px; }
  code, pre { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: .85rem; }
  .sourceName {color: blue; font-style: italic}
  pre { background: var(--card); border: 1px solid var(--border); border-radius: 10px;
        padding: 14px; overflow-x: auto; margin: 8px 0 0; }
  table { width: 100%; border-collapse: collapse; font-size: .9rem; }
  th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid var(--border); }
  a { color: var(--accent); }
  .soon { opacity: .65; }

  .bg { position: fixed; inset: 0; z-index: -1; pointer-events: none;
    overflow: hidden; color: var(--accent); }
.bg .d { position: absolute; opacity: .13; fill: none; stroke: currentColor;
       stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

/* Nigeria map: state borders (default look) */
.bg .d.ng { stroke-width: 1.2; }

/* positions, sizes, rotations */
.ng1    { width: 260px; top: 4%;  left: -50px;  transform: rotate(-8deg); }
.ng2    { width: 170px; bottom: 6%; right: 3%;  transform: rotate(12deg); }
.paper1 { width: 90px;  top: 18%; right: 6%;    transform: rotate(10deg); }
.paper2 { width: 70px;  bottom: 22%; left: 5%;  transform: rotate(-14deg); }
.mic1   { width: 70px;  top: 55%; right: 9%;    transform: rotate(-12deg); }
.sig1   { width: 80px;  top: 10%; left: 18%;    transform: rotate(-20deg); }
.sig2   { width: 60px;  bottom: 10%; left: 30%; transform: rotate(15deg); }
.pin1   { width: 36px;  top: 38%; left: 7%; }
.pin2   { width: 30px;  top: 72%; right: 20%;   transform: rotate(10deg); }
.pin3   { width: 28px;  top: 28%; right: 22%;   transform: rotate(-8deg); }
.quote1 { width: 120px; top: 42%; right: 2%;    transform: rotate(8deg); }
.tag1   { width: 100px; top: 66%; left: 3%;     transform: rotate(-6deg); }
.lines1 { width: 110px; bottom: 4%; right: 22%; }
.squig1 { width: 120px; top: 30%; left: 2%;     transform: rotate(-4deg); }
.squig2 { width: 100px; bottom: 36%; right: 4%; transform: rotate(6deg); }

@media (max-width: 700px) {            /* keep phones calm */
.bg .d { opacity: .08; }
.mic1, .pin3, .squig2, .tag1 { display: none; }
}

</style>


</head>

<body>

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    ${NG_SYMBOL}

    <!-- Newspaper -->
    <symbol id="paper" viewBox="0 0 64 64">
      <path d="M48 20h8v28a4 4 0 0 1-4 4H16"/>
      <rect x="8" y="10" width="40" height="42" rx="3"/>
      <rect x="14" y="16" width="28" height="8"/>
      <path d="M14 32h12M14 38h12M14 44h12M32 32h10M32 38h10M32 44h10"/>
    </symbol>

    <!-- Press microphone -->
    <symbol id="mic" viewBox="0 0 64 64">
      <rect x="22" y="4" width="20" height="30" rx="10"/>
      <path d="M22 14h20M22 20h20M14 28v2a18 18 0 0 0 36 0v-2M32 48v10M22 58h20"/>
    </symbol>

    <!-- Broadcast signal -->
    <symbol id="signal" viewBox="0 0 64 64">
      <circle cx="32" cy="44" r="3"/>
      <path d="M25 37A10 10 0 0 1 39 37M18 30A20 20 0 0 1 46 30M11 23A30 30 0 0 1 53 23M32 47v12"/>
    </symbol>

    <!-- Location pin -->
    <symbol id="pin" viewBox="0 0 40 56">
      <path d="M20 52C20 52 4 32 4 20a16 16 0 0 1 32 0C36 32 20 52 20 52Z"/>
      <circle cx="20" cy="20" r="6"/>
    </symbol>

    <!-- Big opening quote mark -->
    <symbol id="quote" viewBox="0 0 80 80">
      <text x="0" y="75" font-family="Georgia, serif" font-size="110"
            fill="currentColor" stroke="none">&ldquo;</text>
    </symbol>

    <!-- NEWS tag -->
    <symbol id="newstag" viewBox="0 0 120 40">
      <rect x="2" y="2" width="116" height="36" rx="6"/>
      <text x="60" y="27" text-anchor="middle" font-family="system-ui, sans-serif"
            font-size="20" font-weight="800" letter-spacing="4"
            fill="currentColor" stroke="none">NEWS</text>
    </symbol>

    <!-- Headline lines -->
    <symbol id="lines" viewBox="0 0 100 30">
      <path d="M2 6h96M2 16h68M2 26h84"/>
    </symbol>

    <!-- Squiggle -->
    <symbol id="squig" viewBox="0 0 120 20">
      <path d="M2 10q10-12 20 0t20 0 20 0 20 0 20 0 20 0"/>
    </symbol>
  </defs>
</svg>

<div class="bg" aria-hidden="true">
  <svg class="d ng ng1" viewBox="0 0 744.24182 599.92847"><use href="#ng"/></svg>
  <svg class="d ng ng2" viewBox="0 0 744.24182 599.92847"><use href="#ng"/></svg>
  <svg class="d paper1" viewBox="0 0 64 64"><use href="#paper"/></svg>
  <svg class="d paper2" viewBox="0 0 64 64"><use href="#paper"/></svg>
  <svg class="d mic1"   viewBox="0 0 64 64"><use href="#mic"/></svg>
  <svg class="d sig1"   viewBox="0 0 64 64"><use href="#signal"/></svg>
  <svg class="d sig2"   viewBox="0 0 64 64"><use href="#signal"/></svg>
  <svg class="d pin1"   viewBox="0 0 40 56"><use href="#pin"/></svg>
  <svg class="d pin2"   viewBox="0 0 40 56"><use href="#pin"/></svg>
  <svg class="d pin3"   viewBox="0 0 40 56"><use href="#pin"/></svg>
  <svg class="d quote1" viewBox="0 0 80 80"><use href="#quote"/></svg>
  <svg class="d tag1"   viewBox="0 0 120 40"><use href="#newstag"/></svg>
  <svg class="d lines1" viewBox="0 0 100 30"><use href="#lines"/></svg>
  <svg class="d squig1" viewBox="0 0 120 20"><use href="#squig"/></svg>
  <svg class="d squig2" viewBox="0 0 120 20"><use href="#squig"/></svg>
</div>


<main>
  <h1>Nigerian News API <svg width="24" height="16" viewBox="0 0 3 2" xmlns="http://w3.org" role="img" aria-label="Nigeria flag">
  <rect width="3" height="2" fill="#008751"/>
  <rect x="1" width="1" height="2" fill="#ffffff"/>
</svg>
 <span class="badge">live</span></h1>
  <p class="tag">Headlines from Nigerian news sites, scraped and normalized into one consistent JSON shape.</p>

  <h2>Base URL</h2>
  <pre id="base"></pre>

  <h2>Endpoints</h2>
  <div class="card">
    <p><span class="method">GET</span><code>/api/articles</code></p>
    <p>Returns the latest articles from every registered source, in one normalized format.
       Sources that fail to respond are listed in <code>errors</code> instead of breaking the whole response.</p>
    <pre id="curl"></pre>
  </div>

  <div class="card">
    <p><span class="method">GET</span><code>/api/articles/sources=</code></p>
    <p>Returns articles from a particular source. Use a source's <code>id</code>
       to match it against the <code>sourceId</code> field on articles.</p>
    <pre id="curl-sources"></pre>
    <p class="sources">
    Current Sources list. Add after the '=' </br>
    </p>
    <p>
    <span class="sourceName">punch</span> - Punch Newspaper </br>
    <span class="sourceName">vanguard</span> - Vanguard Newspaper </br>
    <span class="sourceName">thisday</span> - This Day Newspaper </br>
    <span class="sourceName">nigeriantribune</span> - Nigerian Tribune Newspaper </br>
    <span class="sourceName">dailypost</span> - Daily Post Newspaper </br>
    <span class="sourceName">lindaikeji</span> - Linda Ikeji's Blog </br>
    <span class="sourceName">pulseng</span> - Pulse Nigeria Blog </br>
    <span class="sourceName">soccernet</span> - Soccernet Blog </br>
    <span class="sourceName">dailytrust</span> - Daily Trust Newspaper </br>
    <span class="sourceName">blueprint</span> - Blueprint Newspaper </br>
    <span class="sourceName">newtelegraph</span> -  New Telegraph Newspaper </br>
    <span class="sourceName">peoplesgazette</span> - People's Gazette Newspaper </br>
    <span class="sourceName">businessday</span> - Business Day Newspaper </br>
    <span class="sourceName">nairametrics</span> - Nairametrics Magazine </br>
    <span class="sourceName">techpoint</span> - Techpoint Magazine </br>
    <span class="sourceName">ovation</span> - Ovation Magazine </br>
    <span class="sourceName">bellanaija</span> - Bella Naija Blog</br>
    <span class="sourceName">culturecustodian</span> - Culture Custodian Magazine </br>
    <span class="sourceName">peoplesgazette</span> - People's Gazette Newspaper </br>
    <span class="sourceName">legit</span> - Legit Blog </br>
    <span class="sourceName">brila</span> - Brila Radio </br>


    </p>
  </div>

  <div class="card">
    <p><span class="method">GET</span><code>/api/articles/sector=</code></p>
    <p>Returnsarticles only from a particular secotr. Use a sector's <code>id</code>
       to match it against the <code>sector</code> field on articles.</p>
    <pre id="curl-sectors"></pre>
    <p class="sources">
    Current Sectors list. Add after the '=' </br>
    </p>
    <p>
    <span class="sourceName">currentaffairs</span> - Current Affairs </br>
    <span class="sourceName">business</span> - Business and Finance News</br>
    <span class="sourceName">celebrity</span> - Celebrity News and Gossip </br>
    <span class="sourceName">culture</span> - Nigerian Pop Culture Commentary </br>
    <span class="sourceName">tech</span> - Technology Industry News </br>
    </p>
  </div>

  <h2>Example response</h2>
<pre>{
  "articles": [
    {
      "title": "FG announces new fuel subsidy plan",
      "url": "https://punchng.com/fg-announces-new-fuel-subsidy-plan",
      "image": "https://punchng.com/img/fuel.jpg",
      "publishedAt": "2026-09-21T08:15:00.000Z",
      "author": "Chidi Okafor",
      "sourceId": "punch"
    }
  ],
  "errors": [
    { "source": "premiumtimes", "error": "https://... returned 403" }
  ]
}</pre>

  <h2>Article fields</h2>
  <div class="card">
    <table>
      <tr><th>Field</th><th>Type</th><th>Notes</th></tr>
      <tr><td><code>title</code></td><td>string</td><td>Always present</td></tr>
      <tr><td><code>url</code></td><td>string</td><td>Always present, absolute link to the original story</td></tr>
      <tr><td><code>image</code></td><td>string | null</td><td>Lead image if the source provides one</td></tr>
      <tr><td><code>publishedAt</code></td><td>string | null</td><td>ISO 8601 timestamp</td></tr>
      <tr><td><code>author</code></td><td>string | null</td><td>If the source provides one</td></tr>
      <tr><td><code>sourceId</code></td><td>string</td><td>Which site it came from, e.g. <code>punch</code></td></tr>
    </table>
  </div>

  <h2>Current sources</h2>
  1) <code>Punch</code><br>
  2) <code>Premium Times</code><br>
  3) <code>Vanguard</code><br>
  4) <code>Guardian</code><br>
  5) <code>This Day</code><br>
  6) <code>Daily Trust</code><br>
  7) <code>Nigerian Tribune</code><br>
  8) <code>Blue Print</code><br>
  9) <code>New Telegraph</code><br>
  10) <code>Peoples Gazette</code><br>
  11) <code>Legit</code><br>
  12) <code>Business Day</code><br>
  13) <code>Nairametrics</code><br>
  14) <code>Techpoint</code><br>
  15) <code>Ovation</code><br>
  16) <code>Linda Ikejis Blog</code><br>
  17) <code>Bella Naija</code><br>
  18) <code>Pulse Nigeria</code><br>
  19) <code>Culture Custodian</code><br>
  20) <code>Soccernet</code><br>
  21) <code>Brila</code>

  <h2>Errors</h2>
  <div class="card">
    <table>
      <tr><th>Status</th><th>Meaning</th></tr>
      <tr><td><code>404</code></td><td>Route doesn't exist</td></tr>
      <tr><td><code>500</code></td><td>Scraping failed on the server side</td></tr>
    </table>
  </div>

  <p class="tag" style="margin-top:40px">Authentication and rate limiting are planned and not yet enabled.</p>

  <h4>Favicon design courtesy <a href="https://www.flaticon.com/free-icons/nigerian" title="nigerian icons">Nigerian icons created by amoghdesign - Flaticon</a></h4>
</main>


<script>
  const origin = location.origin;
  document.getElementById('base').textContent = origin + '/api';
  document.getElementById('curl').textContent = 'curl ' + origin + '/api/articles';
  document.getElementById('curl-sources').textContent = 'curl ' + origin + '/api/articles?sources=';
  document.getElementById('curl-sectors').textContent = 'curl ' + origin + '/api/articles?sector=';
</script>

</body>



</html>`

router.get('/', (_req, res) => {
    res.type('html').send(page)
})

export default router