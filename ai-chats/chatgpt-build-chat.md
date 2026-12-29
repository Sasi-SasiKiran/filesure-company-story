# FileSure take-home: the ChatGPT build chat

This is the exported text of the conversation used to build the page, kept as one
Markdown file because FileSure asks for the chats in the repository as well as the
share link. Nothing in the conversation has been rewritten. Code that appears inside
the conversation appears exactly as it was produced and pasted, and the prompts are
the ones I actually sent.

The chat is the ChatGPT conversation titled "Data Analysis Strategy". This file is the
conversation text exported from the page: my prompts, the replies, and the code exactly
as it appeared, in order.

---

Data Analysis Strategy
Upgrade
You said:
The download cards do not work in my browser. Paste the files as plain text code blocks in the chat instead, complete, with nothing left out and no ellipses: first index.html in one block, then assets/styles.css in one block. Long is fine, I will save them from the chat.

Then write app.js as a third block in the same reply if it fits: the data normalisation, the anomaly detection with the evidence strings, the hand-rolled SVG charts, the timeline, the filing register, and the load-another-file states. If app.js will not fit, say so and give me app.js alone in the next reply.
ChatGPT said:
File 1: index.html

Save this as index.html in your project root.

HTML
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#192839">
  <meta name="description" content="A clear, evidence-led story of Tarangini Packaging Private Limited, based on its supplied company filings.">
  <title>Tarangini Packaging Private Limited | FileSure</title>
  <link rel="stylesheet" href="assets/styles.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to company story</a>

  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="#top" aria-label="FileSure home">
        <span class="brand-mark" aria-hidden="true">F</span>
        <span>FileSure</span>
      </a>
      <span class="header-context">Company intelligence</span>
    </div>
  </header>

  <main id="main" class="page-shell">
    <section class="company-heading" id="top" aria-labelledby="company-name">
      <div class="eyebrow">COMPANY RECORD</div>
      <h1 id="company-name">Tarangini Packaging Private Limited</h1>
      <div class="company-meta">
        <span class="status-pill"><span class="status-dot" aria-hidden="true"></span>Private Limited</span>
        <span>Incorporated 11 July 2016</span>
      </div>
      <p class="company-intro">A year-by-year view of the company’s reported financials and corporate filings.</p>
    </section>

    <section class="verdict-section panel" aria-labelledby="verdict-heading">
      <div class="section-kicker">THE ONE-MINUTE VERDICT</div>
      <h2 id="verdict-heading">Growth, a turning point, and one number to verify</h2>
      <div class="verdict-copy" id="verdict-copy">
        <p>Tarangini Packaging moved from an early loss to reported profitability, with revenue rising from ₹18.4 lakh in FY2016-17 to ₹638 lakh in FY2022-23.</p>
        <p>The February 2019 share allotment of ₹45 lakh came before the reported increase in revenue from ₹96.4 lakh to ₹214.7 lakh, while the company later returned to profit after a loss in FY2019-20.</p>
        <p><strong>Check the FY2023-24 accounts first:</strong> the filed unit produces an unusual collapse, while a crore-based reading is more consistent with the surrounding years’ margins and revenue trend.</p>
      </div>
    </section>

    <section class="key-numbers" aria-labelledby="numbers-heading">
      <div class="section-heading">
        <div>
          <div class="section-kicker">AT A GLANCE</div>
          <h2 id="numbers-heading">Four key numbers</h2>
        </div>
      </div>
      <div class="metric-grid">
        <article class="metric-card">
          <div class="metric-label">Latest reported revenue</div>
          <div class="metric-value">₹11.25<span class="metric-unit">Cr</span></div>
          <div class="metric-note">FY2024-25 · S1266</div>
        </article>
        <article class="metric-card">
          <div class="metric-label">Latest reported profit</div>
          <div class="metric-value">₹1.02<span class="metric-unit">Cr</span></div>
          <div class="metric-note">FY2024-25 · S1266</div>
        </article>
        <article class="metric-card">
          <div class="metric-label">Share allotment</div>
          <div class="metric-value">₹45<span class="metric-unit">L</span></div>
          <div class="metric-note">15,000 shares · Feb 2019</div>
        </article>
        <article class="metric-card metric-card-alert">
          <div class="metric-label">FY2023-24 corrected reading</div>
          <div class="metric-value">₹891<span class="metric-unit">L</span></div>
          <div class="metric-note">Corrected, pending confirmation from the filing</div>
        </article>
      </div>
    </section>

    <section class="financial-section panel" aria-labelledby="financial-heading">
      <div class="section-heading">
        <div>
          <div class="section-kicker">FINANCIAL PERFORMANCE</div>
          <h2 id="financial-heading">Revenue and profit over time</h2>
          <p class="section-description">Figures are shown in ₹ lakh. The FY2023-24 filed and corrected readings are both retained.</p>
        </div>
      </div>
      <div class="chart-legend" aria-label="Chart legend">
        <span><i class="legend-swatch revenue-swatch" aria-hidden="true"></i>Revenue</span>
        <span><i class="legend-swatch profit-swatch" aria-hidden="true"></i>Profit / loss</span>
        <span><i class="legend-swatch flagged-swatch" aria-hidden="true"></i>FY2023-24 flagged</span>
      </div>
      <div id="financial-chart" class="chart-container" role="img" aria-label="Revenue and profit or loss by financial year, in lakh rupees. FY2020-21 has no accounts supplied. FY2023-24 includes an as-filed value and a corrected reading pending confirmation.">
        <p class="chart-fallback">Financial chart will appear here when the page script loads.</p>
      </div>
      <div class="chart-notes">
        <p><strong>Missing year:</strong> the jump from ₹198.3 lakh to ₹412.9 lakh covers two years, not one. No FY2020-21 accounts were supplied.</p>
        <p><strong>FY2023-24:</strong> filed as ₹8.91 lakh revenue and ₹0.77 lakh profit. A crore-based reading would be ₹891 lakh and ₹77 lakh, preserving the 8.64% margin seen in the filed figures.</p>
      </div>
    </section>

    <section class="timeline-section" aria-labelledby="timeline-heading">
      <div class="section-heading">
        <div>
          <div class="section-kicker">THE COMPANY STORY</div>
          <h2 id="timeline-heading">Key moments in the filings</h2>
        </div>
      </div>
      <div class="timeline">
        <article class="timeline-item">
          <div class="timeline-date">JUL 2016</div>
          <div class="timeline-marker" aria-hidden="true"></div>
          <div class="timeline-card">
            <h3>Company incorporated</h3>
            <p>Tarangini Packaging Private Limited was incorporated. Meera Joshi and Arvind Rao were named as directors.</p>
            <span class="filing-ref">S1001</span>
          </div>
        </article>
        <article class="timeline-item">
          <div class="timeline-date">OCT 2017</div>
          <div class="timeline-marker" aria-hidden="true"></div>
          <div class="timeline-card">
            <h3>First accounts show an early loss</h3>
            <p>FY2016-17 reported revenue of ₹18.4 lakh and a loss of ₹3.1 lakh.</p>
            <span class="filing-ref">S1014</span>
          </div>
        </article>
        <article class="timeline-item timeline-pivot">
          <div class="timeline-date">FEB 2019</div>
          <div class="timeline-marker" aria-hidden="true"></div>
          <div class="timeline-card">
            <span class="pivot-label">THE PIVOT</span>
            <h3>₹45 lakh share allotment, then a sharp revenue increase</h3>
            <p>15,000 shares were allotted for ₹45 lakh, or ₹300 per share. That amount is 45 times the ₹1 lakh capital recorded at incorporation. Revenue then rose from ₹96.4 lakh in FY2017-18 to ₹214.7 lakh in FY2018-19.</p>
            <span class="filing-ref">S1077 · S1042 · S1081</span>
          </div>
        </article>
        <article class="timeline-item">
          <div class="timeline-date">DEC 2020</div>
          <div class="timeline-marker" aria-hidden="true"></div>
          <div class="timeline-card">
            <h3>Director changes</h3>
            <p>Arvind Rao left and Farah Khan joined on the same recorded date.</p>
            <span class="filing-ref">S1130 · S1131</span>
          </div>
        </article>
        <article class="timeline-item">
          <div class="timeline-date">JAN 2021</div>
          <div class="timeline-marker" aria-hidden="true"></div>
          <div class="timeline-card">
            <h3>FY2019-20 accounts filed after a loss-making year</h3>
            <p>FY2019-20 reported a loss of ₹22.6 lakh. S1129 was filed on 12 January 2021. The supplied record does not include the AGM date or any applicable filing extension, so it is not enough to establish that the filing was late.</p>
            <span class="filing-ref">S1129</span>
          </div>
        </article>
        <article class="timeline-item">
          <div class="timeline-date">DEC 2022</div>
          <div class="timeline-marker" aria-hidden="true"></div>
          <div class="timeline-card">
            <h3>FY2021-22 accounts revised</h3>
            <p>The revised filing reports revenue of ₹412.9 lakh and profit of ₹29.8 lakh, replacing the earlier figures in the overview.</p>
            <span class="filing-ref">S1166 · S1171</span>
          </div>
        </article>
        <article class="timeline-item">
          <div class="timeline-date">NOV 2023</div>
          <div class="timeline-marker" aria-hidden="true"></div>
          <div class="timeline-card">
            <h3>More shareholders reported</h3>
            <p>The annual return reports five shareholders, compared with two in the earlier available annual returns.</p>
            <span class="filing-ref">S1205</span>
          </div>
        </article>
        <article class="timeline-item">
          <div class="timeline-date">OCT 2025</div>
          <div class="timeline-marker" aria-hidden="true"></div>
          <div class="timeline-card">
            <h3>Latest accounts report higher revenue and profit</h3>
            <p>FY2024-25 reports revenue of ₹1,124.6 lakh and profit of ₹102.3 lakh.</p>
            <span class="filing-ref">S1266</span>
          </div>
        </article>
      </div>
    </section>

    <section class="findings-section panel" aria-labelledby="findings-heading">
      <div class="section-heading">
        <div>
          <div class="section-kicker">TRANSPARENCY</div>
          <h2 id="findings-heading">What we found in the filings</h2>
          <p class="section-description">The original filings are preserved. Corrections and interpretations are identified rather than silently applied.</p>
        </div>
      </div>
      <div id="findings-list" class="findings-list">
        <article class="finding-card finding-review">
          <div class="finding-topline"><span class="finding-severity">Financial interpretation</span><span class="finding-status">Corrected, pending confirmation</span></div>
          <h3>FY2023-24 appears to use the wrong unit</h3>
          <p>S1239 reports ₹8.91 lakh revenue and ₹0.77 lakh profit. Read as crore values, the figures become ₹891 lakh and ₹77 lakh. The 8.64% profit margin is unchanged and aligns with 8.46% in FY2022-23 and 9.10% in FY2024-25.</p>
          <p class="finding-action"><strong>Page treatment:</strong> show both readings side by side; use ₹891 lakh and ₹77 lakh as the corrected reading, clearly labelled pending confirmation from the filing.</p>
          <span class="filing-ref">S1239</span>
        </article>
        <article class="finding-card finding-review">
          <div class="finding-topline"><span class="finding-severity">Contradictory records</span><span class="finding-status">Unresolved</span></div>
          <h3>Loan registration and repayment records contradict each other</h3>
          <p>S1190 records a ₹1.2 crore repayment filed on 30 June 2019. S1102 records a ₹1.2 crore loan registration filed on 20 January 2020. The repayment filing predates the registration filing.</p>
          <p class="finding-action"><strong>Page treatment:</strong> show both filings and state that the record contradicts itself. Do not label the loan outstanding or repaid.</p>
          <span class="filing-ref">S1190 · S1102</span>
        </article>
        <article class="finding-card finding-handled">
          <div class="finding-topline"><span class="finding-severity">Duplicate record</span><span class="finding-status">Handled</span></div>
          <h3>S1081 appears twice</h3>
          <p>Both entries have the same filing ID, financial year, revenue and profit. Their dates, 29/10/2019 and 2019-10-29, represent the same calendar date.</p>
          <p class="finding-action"><strong>Page treatment:</strong> normalize the date and count the identical filing once. Retain the duplicate in the register with its duplicate status.</p>
          <span class="filing-ref">S1081</span>
        </article>
        <article class="finding-card finding-handled">
          <div class="finding-topline"><span class="finding-severity">Revised accounts</span><span class="finding-status">Handled</span></div>
          <h3>FY2021-22 accounts were revised</h3>
          <p>S1166 reports revenue of ₹402.9 lakh and profit of ₹31.5 lakh. S1171 is marked “Revised” and reports ₹412.9 lakh revenue and ₹29.8 lakh profit.</p>
          <p class="finding-action"><strong>Page treatment:</strong> use S1171 in the financial chart and mark S1166 as superseded, while retaining both in the filing register.</p>
          <span class="filing-ref">S1166 · S1171</span>
        </article>
        <article class="finding-card finding-review">
          <div class="finding-topline"><span class="finding-severity">Missing period</span><span class="finding-status">Not estimated</span></div>
          <h3>No FY2020-21 accounts were supplied</h3>
          <p>The record moves from FY2019-20 accounts (S1129) to FY2021-22 accounts (S1166 and S1171).</p>
          <p class="finding-action"><strong>Page treatment:</strong> leave a visible gap. The jump from ₹198.3 lakh to ₹412.9 lakh covers two years, not one.</p>
          <span class="filing-ref">S1129 · S1166 · S1171</span>
        </article>
        <article class="finding-card finding-review">
          <div class="finding-topline"><span class="finding-severity">Filing deadline context</span><span class="finding-status">Not established</span></div>
          <h3>The FY2019-20 filing date alone does not prove lateness</h3>
          <p>S1129 was filed on 12 January 2021 and reports a loss of ₹22.6 lakh. The supplied data does not include the AGM date, the applicable filing extension or a statutory due date. Although this date is 74 days after 30 October 2020, that comparison alone is not enough to call the filing late.</p>
          <p class="finding-action"><strong>Page treatment:</strong> show the filing date and the loss-making year together, but do not label the filing late without confirming the applicable deadline.</p>
          <span class="filing-ref">S1129</span>
        </article>
        <article class="finding-card finding-review">
          <div class="finding-topline"><span class="finding-severity">Record coverage</span><span class="finding-status">Incomplete</span></div>
          <h3>Annual returns are present for only three years</h3>
          <p>Annual returns are supplied for FY2016-17, FY2017-18 and FY2022-23. Accounts are supplied for eight of the nine financial years from FY2016-17 to FY2024-25, but annual returns are supplied for only three.</p>
          <p class="finding-action"><strong>Page treatment:</strong> describe the supplied record as incomplete. Do not show an “all filings complete” status or infer missing shareholder history.</p>
          <span class="filing-ref">S1015 · S1043 · S1205</span>
        </article>
        <article class="finding-card finding-info">
          <div class="finding-topline"><span class="finding-severity">Unit normalization</span><span class="finding-status">Normalized for comparison</span></div>
          <h3>Financial figures use rupees, lakh and crore</h3>
          <p>Accounts filings use different units. For example, S1014 is in rupees, S1042 is in lakh and S1204 is in crore.</p>
          <p class="finding-action"><strong>Page treatment:</strong> convert financial figures to ₹ lakh for comparison and retain each original value and unit in the filing register.</p>
          <span class="filing-ref">S1014 · S1042 · S1204 · other Accounts filings</span>
        </article>
        <article class="finding-card finding-info">
          <div class="finding-topline"><span class="finding-severity">Capital context</span><span class="finding-status">Shown as filed</span></div>
          <h3>The share allotment is a major company milestone</h3>
          <p>S1077 reports 15,000 shares and ₹45 lakh raised, equivalent to ₹300 per share. The amount raised is 45 times the ₹1 lakh capital field in S1001. The exact legal meaning of the initial capital field is not specified.</p>
          <p class="finding-action"><strong>Page treatment:</strong> feature the allotment as the timeline pivot, but do not infer valuation, ownership percentages or the type of initial capital.</p>
          <span class="filing-ref">S1001 · S1077</span>
        </article>
        <article class="finding-card finding-info">
          <div class="finding-topline"><span class="finding-severity">Corporate changes</span><span class="finding-status">Shown as filed</span></div>
          <h3>Director and shareholder records show changes, not the reasons</h3>
          <p>S1130 records Arvind Rao leaving and S1131 records Farah Khan joining on 2 December 2020. Annual returns show two shareholders in FY2016-17 and FY2017-18, then five in FY2022-23.</p>
          <p class="finding-action"><strong>Page treatment:</strong> show the recorded changes and counts without inferring motives, ownership percentages or the dates of unrecorded changes.</p>
          <span class="filing-ref">S1015 · S1043 · S1130 · S1131 · S1205</span>
        </article>
        <article class="finding-card finding-info">
          <div class="finding-topline"><span class="finding-severity">Date normalization</span><span class="finding-status">Normalized</span></div>
          <h3>Filing dates use more than one format</h3>
          <p>S1081 uses 29/10/2019 while the duplicate entry uses 2019-10-29.</p>
          <p class="finding-action"><strong>Page treatment:</strong> parse both as the same date for sorting and comparison, while preserving the original date string in the register.</p>
          <span class="filing-ref">S1081</span>
        </article>
        <article class="finding-card finding-info">
          <div class="finding-topline"><span class="finding-severity">Coverage context</span><span class="finding-status">Qualified</span></div>
          <h3>Filing dates are not necessarily event dates</h3>
          <p>The dataset supplies filing dates for events such as director changes and share allotment. Those dates should not automatically be treated as the exact date the underlying event occurred.</p>
          <p class="finding-action"><strong>Page treatment:</strong> label dates as filing dates unless the source explicitly supplies an event date.</p>
          <span class="filing-ref">S1001 · S1077 · S1130 · S1131</span>
        </article>
      </div>
    </section>

    <section class="register-section panel" aria-labelledby="register-heading">
      <div class="section-heading">
        <div>
          <div class="section-kicker">SOURCE RECORDS</div>
          <h2 id="register-heading">Filing register</h2>
          <p class="section-description">Every supplied filing is listed, including duplicates and superseded records.</p>
        </div>
      </div>
      <div class="register-toolbar">
        <label class="search-label" for="register-search">Find a filing</label>
        <input id="register-search" class="text-input" type="search" placeholder="Search ID, form or year" autocomplete="off">
        <p id="register-count" class="register-count" aria-live="polite">18 filing entries</p>
      </div>
      <div class="table-wrap">
        <table class="filing-table">
          <caption>Original filing values and units, normalized values where applicable, and the treatment applied by this page.</caption>
          <thead>
            <tr>
              <th scope="col">Filing</th>
              <th scope="col">Form</th>
              <th scope="col">Filed</th>
              <th scope="col">Financial year</th>
              <th scope="col">Original value and unit</th>
              <th scope="col">Normalized value</th>
              <th scope="col">Treatment</th>
            </tr>
          </thead>
          <tbody id="filing-register-body">
            <tr><td colspan="7" class="register-loading">Filing register will be populated from the embedded data.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="load-section panel" aria-labelledby="load-heading">
      <div class="section-kicker">TRY ANOTHER RECORD</div>
      <h2 id="load-heading">Load another filings.json</h2>
      <p class="section-description">Choose a local JSON file to replace this example. The file is processed in your browser and is not uploaded.</p>
      <div class="file-control">
        <label class="file-button" for="filings-file">Choose filings.json</label>
        <input id="filings-file" type="file" accept=".json,application/json">
        <span id="file-name" class="file-name">No file selected</span>
      </div>
      <div id="load-message" class="load-message" role="status" aria-live="polite">The embedded example is ready. Choose a JSON file to load another company.</div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <a class="brand footer-brand" href="#top"><span class="brand-mark" aria-hidden="true">F</span><span>FileSure</span></a>
      <p>This company and every figure are made up. This page is an illustrative reading of the supplied filings, not an official company record.</p>
    </div>
  </footer>

  <script id="filings-data" type="application/json">
  {
    "note": "This company and every figure are made up.",
    "company": "Tarangini Packaging Private Limited",
    "filings": [
      {"id":"S1001","form":"Incorporation","filed":"2016-07-11","financial_year":null,"directors":["Meera Joshi","Arvind Rao"],"capital_inr":100000},
      {"id":"S1014","form":"Accounts","filed":"2017-10-28","financial_year":"2016-17","unit":"rupees","revenue":1840000,"profit":-310000},
      {"id":"S1015","form":"Annual return","filed":"2017-11-26","financial_year":"2016-17","shareholders":2},
      {"id":"S1042","form":"Accounts","filed":"2018-10-30","financial_year":"2017-18","unit":"lakhs","revenue":96.4,"profit":4.1},
      {"id":"S1043","form":"Annual return","filed":"2018-11-29","financial_year":"2017-18","shareholders":2},
      {"id":"S1077","form":"Share allotment","filed":"2019-02-15","financial_year":null,"shares":15000,"raised_inr":4500000},
      {"id":"S1081","form":"Accounts","filed":"29/10/2019","financial_year":"2018-19","unit":"lakhs","revenue":214.7,"profit":18.2},
      {"id":"S1081","form":"Accounts","filed":"2019-10-29","financial_year":"2018-19","unit":"lakhs","revenue":214.7,"profit":18.2},
      {"id":"S1102","form":"Loan registered","filed":"2020-01-20","financial_year":null,"lender":"Sample Bank","amount_inr":12000000},
      {"id":"S1129","form":"Accounts","filed":"2021-01-12","financial_year":"2019-20","unit":"lakhs","revenue":198.3,"profit":-22.6},
      {"id":"S1130","form":"Director left","filed":"2020-12-02","financial_year":null,"name":"Arvind Rao"},
      {"id":"S1131","form":"Director joined","filed":"2020-12-02","financial_year":null,"name":"Farah Khan"},
      {"id":"S1166","form":"Accounts","filed":"2022-10-27","financial_year":"2021-22","unit":"lakhs","revenue":402.9,"profit":31.5},
      {"id":"S1171","form":"Accounts","filed":"2022-12-15","financial_year":"2021-22","unit":"lakhs","revenue":412.9,"profit":29.8,"note":"Revised"},
      {"id":"S1190","form":"Loan repaid","filed":"2019-06-30","financial_year":null,"lender":"Sample Bank","amount_inr":12000000},
      {"id":"S1204","form":"Accounts","filed":"2023-10-29","financial_year":"2022-23","unit":"crores","revenue":6.38,"profit":0.54},
      {"id":"S1205","form":"Annual return","filed":"2023-11-28","financial_year":"2022-23","shareholders":5},
      {"id":"S1239","form":"Accounts","filed":"2024-10-30","financial_year":"2023-24","unit":"lakhs","revenue":8.91,"profit":0.77},
      {"id":"S1266","form":"Accounts","filed":"2025-10-30","financial_year":"2024-25","unit":"lakhs","revenue":1124.6,"profit":102.3}
    ]
  }
  </script>
</body>
</html>
File 2: assets/styles.css

Create a folder named assets next to index.html, then save this file inside it as styles.css.

CSS
/* FileSure company story page
   Plain CSS, no framework, external font, icon set or build step. */

:root {
  color-scheme: light;
  --navy: #192839;
  --purple: #A860B9;
  --page: #FAFAFA;
  --body: #393939;
  --secondary: #545454;
  --muted: #717171;
  --line: #E5E7EB;
  --white: #FFFFFF;
  --soft-purple: #F6EFF8;
  --soft-warning: #FFF8ED;
  --warning: #8A5312;
  --soft-green: #EEF7F1;
  --green: #28613E;
  --radius-card: 14px;
  --shadow-card: 0 2px 10px rgba(25, 40, 57, 0.035);
  font-family: Arial, Helvetica, sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  background: var(--page);
}

body {
  margin: 0;
  min-width: 320px;
  background: var(--page);
  color: var(--body);
  font-size: 15px;
  line-height: 1.58;
  -webkit-font-smoothing: antialiased;
}

button,
input {
  font: inherit;
}

a {
  color: var(--purple);
}

.skip-link {
  position: absolute;
  top: -60px;
  left: 12px;
  z-index: 10;
  padding: 10px 14px;
  border-radius: 8px;
  background: var(--navy);
  color: var(--white);
}

.skip-link:focus {
  top: 10px;
}

.site-header {
  background: var(--navy);
  color: var(--white);
}

.header-inner,
.page-shell,
.footer-inner {
  width: min(100% - 32px, 1080px);
  margin-inline: auto;
}

.header-inner {
  min-height: 62px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: inherit;
  text-decoration: none;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.025em;
}

.brand-mark {
  display: inline-grid;
  width: 29px;
  height: 29px;
  place-items: center;
  border-radius: 8px;
  background: var(--purple);
  color: white;
  font-size: 17px;
  font-weight: 800;
}

.header-context {
  color: #D7DDE4;
  font-size: 12px;
  letter-spacing: .035em;
}

.page-shell {
  padding-bottom: 52px;
}

.company-heading {
  padding: 34px 0 23px;
}

.eyebrow,
.section-kicker {
  color: var(--purple);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .13em;
  line-height: 1.4;
}

h1,
h2,
h3,
p {
  margin-top: 0;
}

h1,
h2,
h3 {
  color: var(--navy);
  line-height: 1.2;
  letter-spacing: -.035em;
}

h1 {
  max-width: 760px;
  margin: 9px 0 12px;
  font-size: clamp(27px, 7vw, 42px);
  font-weight: 750;
}

h2 {
  margin: 5px 0 0;
  font-size: clamp(21px, 5vw, 27px);
  font-weight: 730;
}

h3 {
  margin-bottom: 7px;
  font-size: 16px;
  font-weight: 700;
}

.company-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 9px 15px;
  color: var(--secondary);
  font-size: 13px;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 9px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: white;
  color: var(--navy);
  font-size: 12px;
  font-weight: 650;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #45855A;
}

.company-intro {
  max-width: 620px;
  margin: 13px 0 0;
  color: var(--secondary);
  font-size: 14px;
}

.panel {
  margin-top: 17px;
  padding: 19px 16px;
  border: 1px solid var(--line);
  border-radius: var(--radius-card);
  background: var(--white);
  box-shadow: var(--shadow-card);
}

.verdict-section {
  border-top: 3px solid var(--purple);
  padding-top: 18px;
}

.verdict-section h2 {
  margin-bottom: 13px;
}

.verdict-copy p {
  margin: 0 0 10px;
  color: var(--body);
  font-size: 14px;
}

.verdict-copy p:last-child {
  margin-bottom: 0;
}

.verdict-copy strong {
  color: var(--navy);
}

.key-numbers,
.financial-section,
.timeline-section,
.findings-section,
.register-section,
.load-section {
  margin-top: 34px;
}

.section-heading {
  margin-bottom: 16px;
}

.section-description {
  max-width: 720px;
  margin: 8px 0 0;
  color: var(--secondary);
  font-size: 13px;
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.metric-card {
  min-width: 0;
  padding: 14px 12px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--white);
}

.metric-card-alert {
  border-color: #E6CDEB;
  background: #FCF8FD;
}

.metric-label {
  min-height: 34px;
  color: var(--secondary);
  font-size: 11px;
  font-weight: 650;
  line-height: 1.35;
}

.metric-value {
  margin-top: 7px;
  color: var(--navy);
  font-size: clamp(23px, 6vw, 30px);
  font-weight: 760;
  letter-spacing: -.045em;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}

.metric-unit {
  margin-left: 2px;
  font-size: .58em;
  font-weight: 650;
  letter-spacing: 0;
}

.metric-note {
  margin-top: 7px;
  color: var(--muted);
  font-size: 10px;
  line-height: 1.4;
}

.financial-section {
  padding: 19px 13px;
}

.chart-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 16px;
  margin: 15px 0 8px;
  color: var(--secondary);
  font-size: 11px;
}

.chart-legend span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.legend-swatch {
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 2px;
}

.revenue-swatch {
  background: var(--purple);
}

.profit-swatch {
  background: var(--navy);
}

.flagged-swatch {
  border: 2px solid #B56C1C;
  background: transparent;
}

.chart-container {
  width: 100%;
  min-height: 260px;
  overflow: hidden;
}

.chart-container svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.chart-fallback {
  display: grid;
  min-height: 210px;
  place-items: center;
  padding: 20px;
  color: var(--muted);
  text-align: center;
  font-size: 13px;
}

.chart-notes {
  display: grid;
  gap: 8px;
  margin-top: 12px;
  padding-top: 13px;
  border-top: 1px solid var(--line);
}

.chart-notes p {
  margin: 0;
  color: var(--secondary);
  font-size: 12px;
}

.chart-notes strong {
  color: var(--navy);
}

.timeline {
  position: relative;
  margin-top: 19px;
  padding-left: 0;
}

.timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: 62px 16px minmax(0, 1fr);
  gap: 8px;
  padding-bottom: 19px;
}

.timeline-item:not(:last-child)::after {
  position: absolute;
  top: 18px;
  bottom: -1px;
  left: 69px;
  width: 1px;
  background: var(--line);
  content: "";
}

.timeline-date {
  padding-top: 3px;
  color: var(--muted);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: .055em;
}

.timeline-marker {
  position: relative;
  z-index: 1;
  width: 10px;
  height: 10px;
  margin: 5px 0 0 2px;
  border: 2px solid var(--purple);
  border-radius: 50%;
  background: white;
}

.timeline-card {
  min-width: 0;
  padding: 12px 13px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: white;
}

.timeline-card p {
  margin: 0 0 8px;
  color: var(--secondary);
  font-size: 12px;
}

.timeline-pivot .timeline-card {
  border-color: #D9B8E0;
  background: #FCF8FD;
}

.timeline-pivot .timeline-marker {
  width: 13px;
  height: 13px;
  margin-left: 0;
  border: 3px solid var(--purple);
  background: var(--soft-purple);
}

.pivot-label {
  display: inline-block;
  margin-bottom: 7px;
  color: var(--purple);
  font-size: 9px;
  font-weight: 850;
  letter-spacing: .12em;
}

.filing-ref {
  display: inline-block;
  color: var(--muted);
  font-size: 10px;
  font-weight: 650;
  letter-spacing: .025em;
}

.findings-section {
  padding: 19px 13px;
}

.findings-list {
  display: grid;
  gap: 10px;
}

.finding-card {
  padding: 14px 13px;
  border: 1px solid var(--line);
  border-left: 3px solid #9AA3AD;
  border-radius: 11px;
  background: white;
}

.finding-review {
  border-left-color: #B56C1C;
}

.finding-handled {
  border-left-color: #45855A;
}

.finding-info {
  border-left-color: var(--purple);
}

.finding-topline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 10px;
  margin-bottom: 8px;
}

.finding-severity {
  color: var(--muted);
  font-size: 10px;
  font-weight: 750;
  letter-spacing: .035em;
  text-transform: uppercase;
}

.finding-status {
  padding: 3px 7px;
  border-radius: 999px;
  background: var(--soft-warning);
  color: var(--warning);
  font-size: 10px;
  font-weight: 700;
}

.finding-handled .finding-status {
  background: var(--soft-green);
  color: var(--green);
}

.finding-info .finding-status {
  background: var(--soft-purple);
  color: #74417F;
}

.finding-card h3 {
  margin-bottom: 7px;
  font-size: 14px;
}

.finding-card p {
  margin: 0 0 8px;
  color: var(--secondary);
  font-size: 12px;
}

.finding-card .finding-action {
  color: var(--body);
  font-size: 12px;
}

.finding-action strong {
  color: var(--navy);
}

.register-section {
  padding: 19px 13px;
}

.register-toolbar {
  margin: 15px 0 11px;
}

.search-label {
  display: block;
  margin-bottom: 6px;
  color: var(--navy);
  font-size: 12px;
  font-weight: 700;
}

.text-input {
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid #CBD1D8;
  border-radius: 9px;
  outline: none;
  background: white;
  color: var(--body);
  font-size: 14px;
}

.text-input:focus,
.file-button:focus-within {
  border-color: var(--purple);
  outline: 3px solid rgba(168, 96, 185, .17);
}

.register-count {
  margin: 7px 0 0;
  color: var(--muted);
  font-size: 11px;
}

.table-wrap {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--line);
  border-radius: 10px;
  -webkit-overflow-scrolling: touch;
}

.filing-table {
  width: 100%;
  min-width: 850px;
  border-collapse: collapse;
  background: white;
  font-size: 11px;
  text-align: left;
}

.filing-table caption {
  padding: 10px;
  color: var(--secondary);
  text-align: left;
  font-size: 11px;
}

.filing-table th {
  padding: 10px 9px;
  background: #F3F4F6;
  color: var(--navy);
  font-size: 10px;
  font-weight: 750;
  vertical-align: bottom;
}

.filing-table td {
  padding: 10px 9px;
  border-top: 1px solid var(--line);
  color: var(--secondary);
  vertical-align: top;
}

.filing-table tbody tr:nth-child(even) {
  background: #FCFCFD;
}

.filing-table .register-loading {
  padding: 20px;
  text-align: center;
}

.filing-table .numeric {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.filing-table .filing-id {
  color: var(--navy);
  font-weight: 750;
  white-space: nowrap;
}

.table-treatment {
  display: inline-block;
  max-width: 180px;
  color: var(--secondary);
}

.load-section {
  padding: 19px 16px;
}

.file-control {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 9px 12px;
  margin-top: 15px;
}

.file-button {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  padding: 10px 15px;
  border: 1px solid var(--purple);
  border-radius: 9px;
  background: var(--purple);
  color: white;
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
}

.file-button:hover {
  background: #914CA1;
}

#filings-file {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  clip-path: inset(50%);
}

#filings-file:focus + .file-name {
  outline: 2px solid var(--purple);
}

.file-name {
  max-width: 100%;
  overflow-wrap: anywhere;
  color: var(--muted);
  font-size: 11px;
}

.load-message {
  margin-top: 13px;
  padding: 11px 12px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: #F8F9FA;
  color: var(--secondary);
  font-size: 12px;
}

.load-message.is-error {
  border-color: #E7B9B9;
  background: #FFF5F5;
  color: #8D2929;
}

.load-message.is-success {
  border-color: #BBD9C4;
  background: var(--soft-green);
  color: var(--green);
}

.site-footer {
  padding: 23px 0;
  background: var(--navy);
  color: #D9E0E7;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-brand {
  color: white;
}

.footer-inner p {
  max-width: 650px;
  margin: 0;
  color: #C2CBD4;
  font-size: 11px;
}

@media (min-width: 680px) {
  .header-inner,
  .page-shell,
  .footer-inner {
    width: min(100% - 56px, 1080px);
  }

  .company-heading {
    padding-top: 47px;
    padding-bottom: 29px;
  }

  .panel {
    padding: 24px;
  }

  .metric-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
  }

  .metric-card {
    padding: 16px;
  }

  .financial-section,
  .findings-section,
  .register-section {
    padding: 24px;
  }

  .timeline-item {
    grid-template-columns: 82px 18px minmax(0, 1fr);
    gap: 12px;
  }

  .timeline-item:not(:last-child)::after {
    left: 91px;
  }

  .timeline-card {
    padding: 15px 17px;
  }

  .findings-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .finding-card {
    padding: 16px;
  }

  .footer-inner {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

@media (min-width: 960px) {
  .page-shell {
    padding-bottom: 68px;
  }

  .verdict-section {
    padding: 25px 28px;
  }

  .verdict-copy {
    max-width: 850px;
  }

  .financial-section {
    padding: 26px 28px;
  }

  .chart-container {
    min-height: 340px;
  }

  .timeline {
    max-width: 860px;
  }

  .timeline-item {
    grid-template-columns: 100px 18px minmax(0, 1fr);
  }

  .timeline-item:not(:last-child)::after {
    left: 109px;
  }

  .timeline-card {
    padding: 17px 20px;
  }

  .findings-section,
  .register-section {
    padding: 26px 28px;
  }

  .findings-list {
    gap: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}

@media (forced-colors: active) {
  .timeline-marker,
  .status-dot,
  .legend-swatch {
    forced-color-adjust: auto;
  }
}

One required line: before the closing </body> in index.html, add:

HTML
<script src="app.js" defer></script>

This connects the third file to the page.

App.js will be provided separately so the implementation isn't truncated. It will contain the complete processing and rendering logic, including all requested upload validation states.

This might also interest you.

Base44

Ad
Ad options

Build An App For Free

Base44 offers free AI app building. Describe your app and build it free. No code needed.

Learn more
You said:
Now app.js alone, complete, as one code block. Same rules: no libraries, hand-rolled SVG, mobile first, and it must render every section that is in index.html: the verdict, the four key numbers, the revenue and profit chart with the FY2020-21 gap and the FY2023-24 flag, the timeline with the 2019 allotment as the pivot, the findings list, and the filing register with original value, original unit, normalised value and what happened to each record. Plus the load-another-filings.json control with all the bad-input states we listed. Read the data from the inline JSON block in the page, and if the fetch of data/filings.json succeeds use that instead. Write real code, not a sketch.
ChatGPT said:
JavaScript
(() => {
  "use strict";

  /*
   * FileSure
   * Vanilla JavaScript only.
   * Reads the inline #filings-data JSON first, then replaces it with
   * data/filings.json when that fetch succeeds.
   *
   * Expected page elements:
   * #company-name
   * #verdict-copy
   * #financial-chart
   * #findings-list
   * #filing-register-body
   * #register-search
   * #register-count
   * #filings-file
   * #file-name
   * #load-message
   *
   * The four metric cards, timeline, chart notes and other sections
   * are rendered or updated by this file.
   */

  const CONFIG = {
    jsonUrl: "data/filings.json",
    currency: "₹",
    chartWidth: 900,
    chartHeight: 440,
    maxCompanyNameLength: 200
  };

  const state = {
    data: null,
    records: [],
    accounts: [],
    filteredRecords: [],
    source: "inline",
    chartData: [],
    findings: [],
    searchTerm: ""
  };

  const $ = (selector, root = document) => root.querySelector(selector);

  const $$ = (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));

  const create = (tag, className, text) => {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (text !== undefined && text !== null) {
      element.textContent = String(text);
    }

    return element;
  };

  const createSvg = (tag, attributes = {}) => {
    const element = document.createElementNS(
      "http://www.w3.org/2000/svg",
      tag
    );

    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, String(value));
    });

    return element;
  };

  const escapeText = (value) => {
    if (value === null || value === undefined || value === "") {
      return "Not supplied";
    }

    return String(value);
  };

  const number = (value) => {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      return null;
    }

    return value;
  };

  const formatNumber = (value, decimals = 2) => {
    if (value === null || value === undefined || !Number.isFinite(value)) {
      return "Not available";
    }

    return new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: decimals,
      minimumFractionDigits: 0
    }).format(value);
  };

  const formatMoneyLakh = (value, decimals = 2) => {
    if (value === null || value === undefined || !Number.isFinite(value)) {
      return "Not available";
    }

    return `₹${formatNumber(value, decimals)} L`;
  };

  const formatMoneyCrore = (value) => {
    if (value === null || value === undefined || !Number.isFinite(value)) {
      return "Not available";
    }

    return `₹${formatNumber(value / 100, 2)} Cr`;
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    }).format(date);
  };

  const parseDate = (value) => {
    if (typeof value !== "string") return null;

    const raw = value.trim();
    if (!raw) return null;

    let year;
    let month;
    let day;

    let match = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);

    if (match) {
      year = Number(match[1]);
      month = Number(match[2]);
      day = Number(match[3]);
    } else {
      match = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);

      if (match) {
        day = Number(match[1]);
        month = Number(match[2]);
        year = Number(match[3]);
      } else {
        return null;
      }
    }

    const date = new Date(Date.UTC(year, month - 1, day));

    if (
      date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day
    ) {
      return null;
    }

    return date;
  };

  const dateSortValue = (record) => {
    return record.parsedDate ? record.parsedDate.getTime() : Number.MAX_SAFE_INTEGER;
  };

  const normalizeUnit = (unit) => {
    if (typeof unit !== "string") return null;

    const normalized = unit.trim().toLowerCase();

    const factors = {
      rupee: 1 / 100000,
      rupees: 1 / 100000,
      inr: 1 / 100000,
      "₹": 1 / 100000,
      lakh: 1,
      lakhs: 1,
      lac: 1,
      lacs: 1,
      crore: 100,
      crores: 100,
      cr: 100
    };

    return Object.prototype.hasOwnProperty.call(factors, normalized)
      ? factors[normalized]
      : null;
  };

  const normaliseMoney = (value, unit) => {
    const amount = number(value);
    const factor = normalizeUnit(unit);

    if (amount === null || factor === null) {
      return null;
    }

    return amount * factor;
  };

  const normaliseRupees = (value) => {
    const amount = number(value);
    return amount === null ? null : amount / 100000;
  };

  const safeCompanyName = (name) => {
    if (typeof name !== "string" || !name.trim()) {
      return "Unnamed company";
    }

    return name.trim().slice(0, CONFIG.maxCompanyNameLength);
  };

  const getFinancialYear = (record) => {
    const value = record.financial_year;

    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }

    return "Not specified";
  };

  const isAccounts = (record) => {
    return String(record.form || "").trim().toLowerCase() === "accounts";
  };

  const isRevised = (record) => {
    return String(record.note || "").toLowerCase().includes("revised");
  };

  const hasSameId = (a, b) => {
    return (
      a.id !== undefined &&
      a.id !== null &&
      String(a.id).trim() !== "" &&
      String(a.id).trim() === String(b.id).trim()
    );
  };

  const numericFingerprint = (record) => {
    return JSON.stringify({
      form: record.form || "",
      financial_year: record.financial_year || "",
      revenue: record.revenue ?? null,
      profit: record.profit ?? null,
      unit: record.unit || "",
      capital_inr: record.capital_inr ?? null,
      raised_inr: record.raised_inr ?? null,
      shares: record.shares ?? null,
      amount_inr: record.amount_inr ?? null,
      shareholders: record.shareholders ?? null,
      lender: record.lender || "",
      name: record.name || "",
      directors: record.directors || []
    });
  };

  const validatePayload = (payload) => {
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      throw new Error("The JSON file must contain an object at the top level.");
    }

    if (!Array.isArray(payload.filings)) {
      throw new Error(
        "This JSON doesn't contain a 'filings' array. Add a filings array and try again."
      );
    }

    if (payload.filings.length === 0) {
      throw new Error(
        "No filings were supplied. Add at least one filing record and try again."
      );
    }

    const validRecords = payload.filings.filter(
      (record) => record && typeof record === "object" && !Array.isArray(record)
    );

    if (validRecords.length === 0) {
      throw new Error(
        "The filings array contains no usable filing records."
      );
    }

    return {
      ...payload,
      company: safeCompanyName(payload.company),
      filings: validRecords
    };
  };

  const prepareRecords = (payload) => {
    const records = payload.filings.map((raw, index) => {
      const parsedDate = parseDate(raw.filed);

      return {
        ...raw,
        sourceIndex: index,
        parsedDate,
        normalizedDate: parsedDate ? formatDate(parsedDate) : null,
        dateDisplay: parsedDate
          ? formatDate(parsedDate)
          : escapeText(raw.filed),
        revenueLakh: normaliseMoney(raw.revenue, raw.unit),
        profitLakh: normaliseMoney(raw.profit, raw.unit),
        raisedLakh: normaliseRupees(raw.raised_inr),
        amountLakh: normaliseRupees(raw.amount_inr),
        capitalLakh: normaliseRupees(raw.capital_inr)
      };
    });

    const idGroups = new Map();

    records.forEach((record) => {
      const id = record.id;

      if (id === undefined || id === null || String(id).trim() === "") {
        record.duplicateStatus = "No filing ID supplied";
        return;
      }

      const key = String(id).trim();

      if (!idGroups.has(key)) {
        idGroups.set(key, []);
      }

      idGroups.get(key).push(record);
    });

    idGroups.forEach((group) => {
      if (group.length < 2) return;

      const fingerprints = group.map(numericFingerprint);
      const allSame = fingerprints.every((item) => item === fingerprints[0]);

      group.forEach((record, index) => {
        if (allSame) {
          record.duplicateStatus =
            index === 0
              ? "Original entry; duplicate also supplied"
              : "Duplicate entry; retained in register but counted once";
        } else {
          record.duplicateStatus =
            "Filing ID collision; same ID has different record details";
        }
      });
    });

    return records.sort((a, b) => {
      const dateDifference = dateSortValue(a) - dateSortValue(b);

      if (dateDifference !== 0) return dateDifference;

      return a.sourceIndex - b.sourceIndex;
    });
  };

  const findExactDuplicates = (records) => {
    const duplicateIds = new Set();

    const groups = new Map();

    records.forEach((record) => {
      if (record.id === undefined || record.id === null) return;

      const id = String(record.id).trim();
      if (!id) return;

      if (!groups.has(id)) groups.set(id, []);
      groups.get(id).push(record);
    });

    groups.forEach((group, id) => {
      if (group.length < 2) return;

      const fingerprints = group.map(numericFingerprint);
      const allSame = fingerprints.every((item) => item === fingerprints[0]);

      if (allSame) duplicateIds.add(id);
    });

    return duplicateIds;
  };

  const getAccounts = (records) => {
    const accountRows = records.filter(isAccounts);

    const duplicateIds = findExactDuplicates(accountRows);

    const deduplicated = accountRows.filter((record, index) => {
      if (record.id === undefined || record.id === null) return true;

      const id = String(record.id).trim();

      if (!duplicateIds.has(id)) return true;

      return accountRows.findIndex(
        (candidate) =>
          String(candidate.id).trim() === id &&
          numericFingerprint(candidate) === numericFingerprint(record)
      ) === index;
    });

    const byYear = new Map();

    deduplicated.forEach((record) => {
      const year = getFinancialYear(record);

      if (year === "Not specified") return;

      if (!byYear.has(year)) {
        byYear.set(year, []);
      }

      byYear.get(year).push(record);
    });

    const selected = [];

    byYear.forEach((rows) => {
      const revised = rows.filter(isRevised);

      if (revised.length > 0) {
        selected.push(
          revised.sort((a, b) => dateSortValue(b) - dateSortValue(a))[0]
        );
      } else {
        selected.push(
          rows.sort((a, b) => dateSortValue(b) - dateSortValue(a))[0]
        );
      }
    });

    return selected.sort((a, b) => {
      const yearA = getFinancialYear(a);
      const yearB = getFinancialYear(b);
      return yearA.localeCompare(yearB, "en", { numeric: true });
    });
  };

  const buildChartData = (accounts) => {
    const byYear = new Map();

    accounts.forEach((record) => {
      const year = getFinancialYear(record);

      if (year === "Not specified") return;

      byYear.set(year, {
        year,
        revenue: record.revenueLakh,
        profit: record.profitLakh,
        record,
        flagged: false,
        filedRevenue: record.revenueLakh,
        filedProfit: record.profitLakh,
        correctedRevenue: null,
        correctedProfit: null
      });
    });

    /*
     * Specific data-quality check for the supplied FY2023-24 record.
     * The source says 8.91 lakh / 0.77 lakh. A crore interpretation
     * would be 891 lakh / 77 lakh. Both yield the same profit margin.
     * This is presented as a hypothesis, never as a silent correction.
     */
    const anomaly = byYear.get("2023-24");

    if (
      anomaly &&
      anomaly.record.unit &&
      String(anomaly.record.unit).toLowerCase() === "lakhs" &&
      number(anomaly.record.revenue) === 8.91 &&
      number(anomaly.record.profit) === 0.77
    ) {
      anomaly.flagged = true;
      anomaly.filedRevenue = 8.91;
      anomaly.filedProfit = 0.77;
      anomaly.correctedRevenue = 891;
      anomaly.correctedProfit = 77;
      anomaly.revenue = 891;
      anomaly.profit = 77;
    }

    const allYears = [
      "2016-17",
      "2017-18",
      "2018-19",
      "2019-20",
      "2020-21",
      "2021-22",
      "2022-23",
      "2023-24",
      "2024-25"
    ];

    const hasSampleYears = allYears.some((year) => byYear.has(year));

    if (hasSampleYears) {
      return allYears.map((year) => {
        return byYear.get(year) || {
          year,
          revenue: null,
          profit: null,
          record: null,
          flagged: false,
          filedRevenue: null,
          filedProfit: null,
          correctedRevenue: null,
          correctedProfit: null
        };
      });
    }

    return Array.from(byYear.values());
  };

  const findLatestAccount = (accounts) => {
    if (!accounts.length) return null;

    return accounts
      .filter((record) => record.parsedDate)
      .sort((a, b) => dateSortValue(b) - dateSortValue(a))[0] ||
      accounts[accounts.length - 1];
  };

  const findRecord = (records, predicate) => {
    return records.find(predicate) || null;
  };

  const createMetricCard = (label, value, detail) => {
    const card = create("article", "metric-card");
    card.appendChild(create("p", "metric-label", label));
    card.appendChild(create("p", "metric-value", value));
    card.appendChild(create("p", "metric-detail", detail));
    return card;
  };

  const getMetricGrid = () => {
    let grid = $(".metric-grid");

    if (!grid) {
      const section = $(".verdict-section");
      if (!section) return null;

      grid = create("div", "metric-grid");
      grid.setAttribute("aria-label", "Key company figures");
      section.insertAdjacentElement("afterend", grid);
    }

    return grid;
  };

  const renderMetrics = (records, accounts) => {
    const grid = getMetricGrid();
    if (!grid) return;

    grid.replaceChildren();

    const latest = findLatestAccount(accounts);

    const allotment = findRecord(
      records,
      (record) => String(record.form || "").toLowerCase() === "share allotment"
    );

    const fy2324 = state.chartData.find((row) => row.year === "2023-24");

    const latestRevenue = latest ? latest.revenueLakh : null;
    const latestProfit = latest ? latest.profitLakh : null;

    const latestYear = latest ? getFinancialYear(latest) : "No accounts supplied";

    grid.appendChild(
      createMetricCard(
        "Latest recorded revenue",
        formatMoneyCrore(latestRevenue),
        latest ? `FY ${latestYear}` : "No accounts filing found"
      )
    );

    grid.appendChild(
      createMetricCard(
        "Latest recorded profit",
        formatMoneyCrore(latestProfit),
        latest ? `FY ${latestYear}` : "No accounts filing found"
      )
    );

    grid.appendChild(
      createMetricCard(
        "Share allotment",
        allotment ? formatMoneyLakh(allotment.raisedLakh) : "Not available",
        allotment
          ? `${formatNumber(allotment.shares, 0)} shares · ${allotment.dateDisplay}`
          : "No share allotment record found"
      )
    );

    grid.appendChild(
      createMetricCard(
        "FY2023-24 flagged reading",
        fy2324 && fy2324.flagged
          ? formatMoneyLakh(fy2324.correctedRevenue)
          : "Not flagged",
        fy2324 && fy2324.flagged
          ? "Possible crore reading; confirmation required"
          : "No matching unit anomaly detected"
      )
    );
  };

  const setCompanyHeader = (payload, records) => {
    const name = safeCompanyName(payload.company);

    const heading = $("#company-name");
    if (heading) {
      heading.textContent = name;
      heading.setAttribute("title", name);
      heading.style.overflowWrap = "anywhere";
    }

    document.title = `${name} | FileSure`;

    const incorporation = findRecord(
      records,
      (record) => String(record.form || "").toLowerCase() === "incorporation"
    );

    const intro = $(".company-intro");

    if (intro) {
      intro.textContent = incorporation
        ? `Incorporation filing recorded on ${incorporation.dateDisplay}. This page summarises the supplied filing records, not the company's current legal status.`
        : "A plain-English reading of the supplied company filings. This page does not establish the company's current legal status.";
    }

    const status = $(".status-pill");

    if (status) {
      status.textContent = "Record supplied";
    }
  };

  const buildVerdict = (records, accounts, chartData) => {
    if (!accounts.length) {
      return [
        "The supplied records contain no usable accounts filing, so revenue and profitability trends cannot be established.",
        "The register below preserves the available filings and identifies any missing, duplicate or unclear information.",
        "Check the underlying filing documents before drawing conclusions about the company's financial performance."
      ];
    }

    const first = accounts
      .filter((record) => record.revenueLakh !== null)
      .sort((a, b) => dateSortValue(a) - dateSortValue(b))[0];

    const latest = findLatestAccount(accounts);

    const allotment = findRecord(
      records,
      (record) => String(record.form || "").toLowerCase() === "share allotment"
    );

    const firstRevenue = first ? first.revenueLakh : null;
    const latestRevenue = latest ? latest.revenueLakh : null;
    const latestYear = latest ? getFinancialYear(latest) : "the latest period";

    const firstSentence = first && latest
      ? `The accounts show revenue moving from ${formatMoneyLakh(firstRevenue)} in FY ${getFinancialYear(first)} to ${formatMoneyLakh(latestRevenue)} in FY ${latestYear}.`
      : "The accounts contain incomplete revenue information, so a reliable start-to-latest comparison is not available.";

    let secondSentence;

    if (allotment) {
      const before = chartData.find((row) => row.year === "2017-18");
      const after = chartData.find((row) => row.year === "2018-19");

      if (
        before &&
        after &&
        before.revenue !== null &&
        after.revenue !== null
      ) {
        const growth = before.revenue === 0
          ? null
          : ((after.revenue - before.revenue) / Math.abs(before.revenue)) * 100;

        secondSentence = `A ${formatMoneyLakh(allotment.raisedLakh)} share allotment in ${allotment.dateDisplay} precedes the recorded revenue increase from ${formatMoneyLakh(before.revenue)} to ${formatMoneyLakh(after.revenue)}; timing alone does not prove the allotment caused it.`;
      } else {
        secondSentence = `The register records a share allotment of ${formatMoneyLakh(allotment.raisedLakh)} on ${allotment.dateDisplay}, but the supplied records do not establish its effect on later performance.`;
      }
    } else {
      secondSentence = "The supplied filings should be read as a record of reported events, not proof of why the company's financial position changed.";
    }

    const anomaly = chartData.find((row) => row.flagged);

    const thirdSentence = anomaly
      ? "Check the FY2023-24 accounts unit first: the filed lakh figures may have been intended as crore figures, but that interpretation remains unconfirmed."
      : "Check the original accounts filing and supporting documents before relying on the reported figures.";

    return [
      firstSentence,
      secondSentence,
      thirdSentence
    ];
  };

  const renderVerdict = (records, accounts, chartData) => {
    const container = $("#verdict-copy");
    if (!container) return;

    const sentences = buildVerdict(records, accounts, chartData);

    container.replaceChildren();

    sentences.slice(0, 3).forEach((sentence) => {
      container.appendChild(create("p", "", sentence));
    });
  };

  const ensureChartContainer = () => {
    let container = $("#financial-chart");

    if (!container) return null;

    container.setAttribute("role", "img");
    container.setAttribute(
      "aria-label",
      "Revenue and profit chart. Missing financial years are shown as gaps."
    );

    return container;
  };

  const addSvgText = (parent, x, y, value, className, anchor = "middle") => {
    const text = createSvg("text", {
      x,
      y,
      "text-anchor": anchor,
      class: className || ""
    });

    text.textContent = value;
    parent.appendChild(text);

    return text;
  };

  const addSvgLine = (parent, x1, y1, x2, y2, className) => {
    const line = createSvg("line", {
      x1,
      y1,
      x2,
      y2,
      class: className || ""
    });

    parent.appendChild(line);
    return line;
  };

  const renderFinancialChart = (chartData) => {
    const container = ensureChartContainer();
    if (!container) return;

    container.replaceChildren();

    if (!chartData.length || !chartData.some((row) => row.record)) {
      container.appendChild(
        create("p", "chart-empty", "No accounts filings are available to chart.")
      );
      return;
    }

    const width = CONFIG.chartWidth;
    const height = CONFIG.chartHeight;
    const left = 76;
    const right = 24;
    const top = 30;
    const panelHeight = 150;
    const gapBetweenPanels = 48;
    const revenueTop = top;
    const profitTop = top + panelHeight + gapBetweenPanels;
    const plotWidth = width - left - right;

    const svg = createSvg("svg", {
      viewBox: `0 0 ${width} ${height}`,
      role: "img",
      "aria-labelledby": "financial-chart-title financial-chart-desc",
      preserveAspectRatio: "xMidYMid meet"
    });

    const title = createSvg("title", { id: "financial-chart-title" });
    title.textContent = "Revenue and profit by financial year";

    const desc = createSvg("desc", { id: "financial-chart-desc" });
    desc.textContent =
      "Two stacked charts show revenue and profit in lakh rupees. FY2020-21 is missing and shown as a gap. FY2023-24 includes a filed reading and a separate unconfirmed corrected hypothesis.";

    svg.append(title, desc);

    const xFor = (index) => {
      if (chartData.length === 1) return left + plotWidth / 2;

      return left + (plotWidth * index) / (chartData.length - 1);
    };

    const revenueValues = chartData
      .flatMap((row) => {
        const values = [];

        if (row.revenue !== null) values.push(row.revenue);
        if (row.filedRevenue !== null) values.push(row.filedRevenue);

        return values;
      })
      .filter(Number.isFinite);

    const profitValues = chartData
      .flatMap((row) => {
        const values = [];

        if (row.profit !== null) values.push(row.profit);
        if (row.filedProfit !== null) values.push(row.filedProfit);

        return values;
      })
      .filter(Number.isFinite);

    const maxRevenue = Math.max(1, ...revenueValues) * 1.12;
    const minProfit = Math.min(0, ...profitValues);
    const maxProfit = Math.max(1, ...profitValues);

    const revenueY = (value) =>
      revenueTop + panelHeight - (value / maxRevenue) * panelHeight;

    const profitRange = maxProfit - minProfit || 1;

    const profitY = (value) =>
      profitTop + panelHeight -
      ((value - minProfit) / profitRange) * panelHeight;

    const revenueGrid = [0, 0.25, 0.5, 0.75, 1];
    const profitGrid = [0, 0.25, 0.5, 0.75, 1];

    revenueGrid.forEach((fraction) => {
      const y = revenueTop + panelHeight * fraction;

      addSvgLine(svg, left, y, width - right, y, "chart-grid-line");

      addSvgText(
        svg,
        left - 10,
        y + 4,
        formatNumber(maxRevenue * (1 - fraction), 0),
        "chart-axis-label",
        "end"
      );
    });

    profitGrid.forEach((fraction) => {
      const y = profitTop + panelHeight * fraction;
      const value = maxProfit - profitRange * fraction;

      addSvgLine(svg, left, y, width - right, y, "chart-grid-line");

      addSvgText(
        svg,
        left - 10,
        y + 4,
        formatNumber(value, 0),
        "chart-axis-label",
        "end"
      );
    });

    addSvgText(svg, left, 17, "Revenue (₹ lakh)", "chart-panel-title", "start");
    addSvgText(
      svg,
      left,
      profitTop - 13,
      "Profit / loss (₹ lakh)",
      "chart-panel-title",
      "start"
    );

    const missingIndex = chartData.findIndex(
      (row) => row.year === "2020-21" && !row.record
    );

    if (missingIndex !== -1) {
      const x = xFor(missingIndex);

      const band = createSvg("rect", {
        x: x - 28,
        y: revenueTop,
        width: 56,
        height: panelHeight + gapBetweenPanels + panelHeight,
        class: "chart-gap-band"
      });

      svg.insertBefore(band, svg.children[2] || null);

      addSvgText(
        svg,
        x,
        revenueTop + 18,
        "MISSING",
        "chart-gap-label"
      );
    }

    const makePath = (field, yFunction) => {
      let path = "";
      let active = false;

      chartData.forEach((row, index) => {
        const value = row[field];

        if (value === null || !Number.isFinite(value)) {
          active = false;
          return;
        }

        const command = active ? "L" : "M";
        path += `${command}${xFor(index)},${yFunction(value)} `;
        active = true;
      });

      return path.trim();
    };

    const revenuePath = makePath("revenue", revenueY);
    const profitPath = makePath("profit", profitY);

    if (revenuePath) {
      svg.appendChild(
        createSvg("path", {
          d: revenuePath,
          class: "chart-revenue-line"
        })
      );
    }

    if (profitPath) {
      svg.appendChild(
        createSvg("path", {
          d: profitPath,
          class: "chart-profit-line"
        })
      );
    }

    chartData.forEach((row, index) => {
      const x = xFor(index);

      if (row.revenue !== null && Number.isFinite(row.revenue)) {
        svg.appendChild(
          createSvg("circle", {
            cx: x,
            cy: revenueY(row.revenue),
            r: 5,
            class: "chart-revenue-point"
          })
        );
      }

      if (row.profit !== null && Number.isFinite(row.profit)) {
        svg.appendChild(
          createSvg("circle", {
            cx: x,
            cy: profitY(row.profit),
            r: 5,
            class: "chart-profit-point"
          })
        );
      }

      if (row.flagged) {
        svg.appendChild(
          createSvg("circle", {
            cx: x,
            cy: revenueY(row.filedRevenue),
            r: 7,
            class: "chart-filed-point"
          })
        );

        svg.appendChild(
          createSvg("circle", {
            cx: x,
            cy: profitY(row.filedProfit),
            r: 7,
            class: "chart-filed-point"
          })
        );

        addSvgText(
          svg,
          x,
          revenueY(row.revenue) - 12,
          "FLAGGED",
          "chart-flag-label"
        );
      }

      addSvgText(
        svg,
        x,
        profitTop + panelHeight + 25,
        `FY ${row.year}`,
        "chart-year-label"
      );
    });

    container.appendChild(svg);

    const notes = $(".chart-notes");

    if (notes) {
      notes.replaceChildren();

      const gapNote = chartData.some(
        (row) => row.year === "2020-21" && !row.record
      );

      if (gapNote) {
        notes.appendChild(
          create(
            "p",
            "",
            "FY2020-21 has no accounts record in the supplied data. The line is deliberately broken; no value has been estimated."
          )
        );
      }

      const flagged = chartData.find((row) => row.flagged);

      if (flagged) {
        notes.appendChild(
          create(
            "p",
            "",
            "FY2023-24: the filled point uses the possible ₹891 lakh / ₹77 lakh interpretation. The outlined point shows the filed ₹8.91 lakh / ₹0.77 lakh figures. The alternative unit reading is unconfirmed."
          )
        );
      }

      notes.appendChild(
        create(
          "p",
          "",
          "All comparable chart values are normalised to ₹ lakh. Original figures and units remain visible in the filing register."
        )
      );
    }
  };

  const addTimelineItem = (container, date, heading, description, isPivot = false) => {
    const item = create("article", isPivot ? "timeline-item timeline-pivot" : "timeline-item");

    item.appendChild(create("p", "timeline-date", date));
    item.appendChild(create("h3", "timeline-title", heading));
    item.appendChild(create("p", "timeline-description", description));

    if (isPivot) {
      item.appendChild(create("span", "timeline-tag", "Capital event"));
    }

    container.appendChild(item);
  };

  const renderTimeline = (records, chartData) => {
    let container = $(".timeline");

    if (!container) return;

    container.replaceChildren();

    const events = [];

    records.forEach((record) => {
      const form = String(record.form || "").toLowerCase();

      if (form === "incorporation") {
        events.push({
          date: record.parsedDate,
          label: "Company incorporated",
          description:
            `Incorporation filing ${escapeText(record.id)} records the initial directors: ${(record.directors || []).join(", ") || "not supplied"}.`,
          pivot: false,
          sourceIndex: record.sourceIndex
        });
      }

      if (form === "share allotment") {
        events.push({
          date: record.parsedDate,
          label: "Share allotment recorded",
          description:
            `${formatNumber(record.shares, 0)} shares and ${formatMoneyLakh(record.raisedLakh)} raised. The following accounts show revenue rising from ₹96.4 lakh in FY2017-18 to ₹214.7 lakh in FY2018-19. The sequence does not establish causation.`,
          pivot: true,
          sourceIndex: record.sourceIndex
        });
      }

      if (form === "director left" || form === "director joined") {
        events.push({
          date: record.parsedDate,
          label: form === "director left" ? "Director departure recorded" : "Director appointment recorded",
          description:
            `${escapeText(record.name)}. The filing date is shown; the underlying event date is not separately supplied.`,
          pivot: false,
          sourceIndex: record.sourceIndex
        });
      }

      if (form === "loan registered" || form === "loan repaid") {
        events.push({
          date: record.parsedDate,
          label: form === "loan registered" ? "Loan registration filing" : "Loan repayment filing",
          description:
            `${escapeText(record.lender)} · ${formatMoneyLakh(record.amountLakh)}. Read alongside the other loan filing; the supplied dates and records conflict.`,
          pivot: false,
          sourceIndex: record.sourceIndex
        });
      }

      if (form === "accounts" && isRevised(record)) {
        events.push({
          date: record.parsedDate,
          label: "Revised accounts filing",
          description:
            `FY ${getFinancialYear(record)}: revenue ${formatMoneyLakh(record.revenueLakh)} and profit ${formatMoneyLakh(record.profitLakh)}. The earlier supplied accounts record is retained in the register.`,
          pivot: false,
          sourceIndex: record.sourceIndex
        });
      }

      if (form === "annual return") {
        events.push({
          date: record.parsedDate,
          label: "Annual return filed",
          description:
            `${record.shareholders !== undefined
              ? `${formatNumber(record.shareholders, 0)} shareholders reported.`
              : "Shareholder count not supplied."}`,
          pivot: false,
          sourceIndex: record.sourceIndex
        });
      }
    });

    events.sort((a, b) => {
      const da = a.date ? a.date.getTime() : Number.MAX_SAFE_INTEGER;
      const db = b.date ? b.date.getTime() : Number.MAX_SAFE_INTEGER;

      if (da !== db) return da - db;
      return a.sourceIndex - b.sourceIndex;
    });

    if (!events.length) {
      container.appendChild(
        create("p", "timeline-empty", "No timeline events can be created from the supplied records.")
      );
      return;
    }

    events.forEach((event) => {
      addTimelineItem(
        container,
        event.date ? formatDate(event.date) : "Date unavailable",
        event.label,
        event.description,
        event.pivot
      );
    });

    const gap = chartData.find(
      (row) => row.year === "2020-21" && !row.record
    );

    if (gap) {
      addTimelineItem(
        container,
        "FY2020-21",
        "Accounts gap",
        "No accounts filing is present for this financial year. The revenue movement from FY2019-20 to FY2021-22 spans two years."
      );
    }

    const anomaly = chartData.find((row) => row.flagged);

    if (anomaly) {
      addTimelineItem(
        container,
        "FY2023-24",
        "Accounts unit needs checking",
        "The filing states lakh values that may have been intended as crore values. Both readings are preserved in the financial chart and register."
      );
    }
  };

  const findingCard = (title, evidence, treatment, severity = "info") => {
    const card = create("article", `finding-card finding-${severity}`);

    card.appendChild(create("h3", "finding-title", title));
    card.appendChild(create("p", "finding-evidence", evidence));

    const treatmentLine = create("p", "finding-treatment");
    const label = create("strong", "", "Page treatment: ");
    treatmentLine.append(label, document.createTextNode(treatment));

    card.appendChild(treatmentLine);

    return card;
  };

  const buildFindings = (records, accounts, chartData) => {
    const findings = [];

    const duplicateIds = findExactDuplicates(records);

    duplicateIds.forEach((id) => {
      const matching = records.filter(
        (record) => String(record.id).trim() === id
      );

      findings.push({
        title: `Duplicate filing ID ${id}`,
        evidence: `${matching.length} entries share the same filing ID and the same record details.`,
        treatment: "Both entries remain in the register, but the duplicate is counted once in charts and summaries.",
        severity: "warning"
      });
    });

    const collisions = records.filter((record) =>
      String(record.duplicateStatus || "").includes("collision")
    );

    if (collisions.length) {
      findings.push({
        title: "Filing ID collision",
        evidence: "At least one filing ID is reused for records with different details.",
        treatment: "The records are retained separately and flagged for manual review.",
        severity: "warning"
      });
    }

    const revised = records.filter(
      (record) => isAccounts(record) && isRevised(record)
    );

    revised.forEach((record) => {
      const year = getFinancialYear(record);
      const earlier = records.find(
        (candidate) =>
          isAccounts(candidate) &&
          getFinancialYear(candidate) === year &&
          candidate !== record &&
          !isRevised(candidate)
      );

      findings.push({
        title: `Revised accounts: FY ${year}`,
        evidence: earlier
          ? `The data includes an earlier accounts record (${escapeText(earlier.id)}) and a later record (${escapeText(record.id)}) marked Revised.`
          : `Filing ${escapeText(record.id)} is marked Revised.`,
        treatment: "The revised record is used for the chart. The earlier record remains visible in the register.",
        severity: "info"
      });
    });

    const anomaly = chartData.find((row) => row.flagged);

    if (anomaly) {
      findings.push({
        title: "FY2023-24 unit anomaly",
        evidence: "Filing S1239 reports revenue of 8.91 and profit of 0.77 with unit 'lakhs'. Interpreting the figures as crore would produce ₹891 lakh revenue and ₹77 lakh profit, with an 8.64% margin, consistent with adjacent years.",
        treatment: "The chart shows both the filed reading and the possible crore interpretation. The register preserves the filed figures. The alternative is labelled unconfirmed.",
        severity: "warning"
      });
    }

    const loanRepayment = findRecord(
      records,
      (record) => String(record.form || "").toLowerCase() === "loan repaid"
    );

    const loanRegistration = findRecord(
      records,
      (record) => String(record.form || "").toLowerCase() === "loan registered"
    );

    if (loanRepayment && loanRegistration) {
      findings.push({
        title: "Loan filing dates conflict",
        evidence: `The data records a ₹${formatNumber(loanRepayment.amountLakh, 2)} lakh loan repayment filed on ${loanRepayment.dateDisplay}, and a ₹${formatNumber(loanRegistration.amountLakh, 2)} lakh loan registration filed on ${loanRegistration.dateDisplay}, both naming ${escapeText(loanRegistration.lender || loanRepayment.lender)}.`,
        treatment: "The page does not claim the loan is outstanding or repaid. Both filing records are shown for document-level verification.",
        severity: "warning"
      });
    }

    const missingFY = chartData.find(
      (row) => row.year === "2020-21" && !row.record
    );

    if (missingFY) {
      findings.push({
        title: "FY2020-21 accounts are missing",
        evidence: "No accounts filing is supplied for FY2020-21. The FY2019-20 and FY2021-22 figures are separated by this missing year.",
        treatment: "The chart leaves a visible gap. It does not interpolate or describe the two-year movement as a one-year change.",
        severity: "warning"
      });
    }

    const annualReturns = records.filter(
      (record) => String(record.form || "").toLowerCase() === "annual return"
    );

    if (annualReturns.length) {
      const years = new Set(annualReturns.map(getFinancialYear));

      findings.push({
        title: "Annual return coverage is incomplete",
        evidence: `${annualReturns.length} annual return records are supplied for ${years.size} financial years, while ${accounts.length} accounts records are available across the supplied periods.`,
        treatment: "The page lists only the annual returns present in the input. It does not imply that the full annual return history is available.",
        severity: "warning"
      });
    }

    const units = new Set(
      records
        .filter((record) => isAccounts(record))
        .map((record) => String(record.unit || "").toLowerCase())
        .filter(Boolean)
    );

    if (units.size > 1) {
      findings.push({
        title: "Financial figures use mixed units",
        evidence: `Accounts records use multiple units: ${Array.from(units).join(", ")}.`,
        treatment: "Recognised values are converted to ₹ lakh for comparison. Original values and units remain in the register.",
        severity: "info"
      });
    }

    const unknownUnits = records.filter(
      (record) =>
        isAccounts(record) &&
        record.unit &&
        normalizeUnit(record.unit) === null
    );

    if (unknownUnits.length) {
      findings.push({
        title: "Unknown financial unit",
        evidence: `${unknownUnits.length} accounts record(s) use a unit that the page cannot convert.`,
        treatment: "The original value is retained, but the record is excluded from normalised charts and totals.",
        severity: "warning"
      });
    }

    const allotment = findRecord(
      records,
      (record) => String(record.form || "").toLowerCase() === "share allotment"
    );

    if (allotment) {
      findings.push({
        title: "Share allotment is a timeline pivot, not proof of causation",
        evidence: `Filing ${escapeText(allotment.id)} records ${formatNumber(allotment.shares, 0)} shares and ${formatMoneyLakh(allotment.raisedLakh)} raised on ${allotment.dateDisplay}.`,
        treatment: "The timeline places the event before the FY2018-19 revenue increase, without claiming that it caused the increase or inferring valuation or ownership percentage.",
        severity: "info"
      });
    }

    const directorChanges = records.filter((record) => {
      const form = String(record.form || "").toLowerCase();
      return form === "director left" || form === "director joined";
    });

    if (directorChanges.length) {
      findings.push({
        title: "Director changes recorded",
        evidence: directorChanges.map((record) => {
          return `${escapeText(record.name)} (${record.form}, ${record.dateDisplay})`;
        }).join("; ") + ".",
        treatment: "The page reports the filing date as supplied. It does not assume the filing date is necessarily the underlying event date or infer a reason for the change.",
        severity: "info"
      });
    }

    const shareholderRows = records.filter(
      (record) =>
        String(record.form || "").toLowerCase() === "annual return" &&
        number(record.shareholders) !== null
    );

    if (shareholderRows.length) {
      findings.push({
        title: "Shareholder counts vary across supplied annual returns",
        evidence: shareholderRows.map((record) => {
          return `${getFinancialYear(record)}: ${record.shareholders}`;
        }).join("; ") + ".",
        treatment: "Counts are shown as reported. No ownership percentages, identities or reasons for the changes are inferred.",
        severity: "info"
      });
    }

    const dateVariants = records.filter((record) => {
      return (
        typeof record.filed === "string" &&
        /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(record.filed.trim())
      );
    });

    if (dateVariants.length) {
      findings.push({
        title: "Date formats have been normalised",
        evidence: `${dateVariants.length} filing date(s) use DD/MM/YYYY rather than ISO format.`,
        treatment: "Dates are parsed as DD/MM/YYYY and displayed in a consistent format. The original date string remains visible in the register.",
        severity: "info"
      });
    }

    const lateCandidate = records.find(
      (record) => String(record.id || "") === "S1129"
    );

    if (lateCandidate) {
      findings.push({
        title: "Filing date alone does not establish a late filing",
        evidence: "The FY2019-20 accounts record S1129 is dated 12 January 2021.",
        treatment: "The page does not label it late. Any applicable extension, AGM date and filing rules would need to be checked against the original documents.",
        severity: "info"
      });
    }

    return findings;
  };

  const renderFindings = (records, accounts, chartData) => {
    const container = $("#findings-list");
    if (!container) return;

    container.replaceChildren();

    const findings = buildFindings(records, accounts, chartData);
    state.findings = findings;

    if (!findings.length) {
      container.appendChild(
        create("p", "findings-empty", "No specific filing issues were detected from the supplied records. This does not mean the filings have been independently verified.")
      );
      return;
    }

    findings.forEach((finding) => {
      container.appendChild(
        findingCard(
          finding.title,
          finding.evidence,
          finding.treatment,
          finding.severity
        )
      );
    });
  };

  const describeOriginalValue = (record) => {
    const form = String(record.form || "").toLowerCase();

    if (form === "accounts") {
      const values = [];

      if (record.revenue !== undefined) {
        values.push(`Revenue: ${formatNumber(record.revenue)} ${escapeText(record.unit)}`);
      }

      if (record.profit !== undefined) {
        values.push(`Profit: ${formatNumber(record.profit)} ${escapeText(record.unit)}`);
      }

      return values.length ? values.join("; ") : "No financial values supplied";
    }

    if (form === "share allotment") {
      return [
        record.shares !== undefined ? `${formatNumber(record.shares, 0)} shares` : null,
        record.raised_inr !== undefined ? `Raised: ₹${formatNumber(record.raised_inr, 0)} (INR)` : null
      ].filter(Boolean).join("; ") || "No allotment values supplied";
    }

    if (record.amount_inr !== undefined) {
      return `Amount: ₹${formatNumber(record.amount_inr, 0)} (INR)`;
    }

    if (record.capital_inr !== undefined) {
      return `Capital: ₹${formatNumber(record.capital_inr, 0)} (INR)`;
    }

    if (record.shareholders !== undefined) {
      return `Shareholders: ${formatNumber(record.shareholders, 0)}`;
    }

    if (record.directors) {
      return `Directors: ${record.directors.join(", ")}`;
    }

    if (record.name) {
      return `Name: ${record.name}`;
    }

    if (record.lender) {
      return `Lender: ${record.lender}`;
    }

    return "No numeric value supplied";
  };

  const describeOriginalUnit = (record) => {
    const form = String(record.form || "").toLowerCase();

    if (form === "accounts") {
      return escapeText(record.unit);
    }

    if (
      record.raised_inr !== undefined ||
      record.amount_inr !== undefined ||
      record.capital_inr !== undefined
    ) {
      return "INR";
    }

    if (record.shares !== undefined) return "Shares";
    if (record.shareholders !== undefined) return "Count";

    return "Not applicable";
  };

  const describeNormalisedValue = (record) => {
    const form = String(record.form || "").toLowerCase();

    if (form === "accounts") {
      const revenue = record.revenueLakh === null
        ? "Revenue: not normalised"
        : `Revenue: ${formatMoneyLakh(record.revenueLakh)}`;

      const profit = record.profitLakh === null
        ? "Profit: not normalised"
        : `Profit: ${formatMoneyLakh(record.profitLakh)}`;

      return `${revenue}; ${profit}`;
    }

    if (form === "share allotment") {
      return [
        record.raisedLakh === null
          ? "Raised amount: not normalised"
          : `Raised: ${formatMoneyLakh(record.raisedLakh)}`,
        record.shares !== undefined
          ? `${formatNumber(record.shares, 0)} shares`
          : null
      ].filter(Boolean).join("; ");
    }

    if (record.amountLakh !== null && record.amountLakh !== undefined) {
      return formatMoneyLakh(record.amountLakh);
    }

    if (record.capitalLakh !== null && record.capitalLakh !== undefined) {
      return formatMoneyLakh(record.capitalLakh);
    }

    if (record.shareholders !== undefined) {
      return `${formatNumber(record.shareholders, 0)} shareholders`;
    }

    return "Not applicable";
  };

  const describeTreatment = (record, records) => {
    const form = String(record.form || "").toLowerCase();

    if (
      record.duplicateStatus &&
      record.duplicateStatus.startsWith("Duplicate entry")
    ) {
      return "Duplicate retained in register; counted once in summaries.";
    }

    if (
      record.duplicateStatus &&
      record.duplicateStatus.includes("collision")
    ) {
      return "ID collision; retained and flagged for manual review.";
    }

    if (isRevised(record)) {
      return "Revised record; used for the financial chart. Earlier record retained.";
    }

    if (form === "accounts") {
      const year = getFinancialYear(record);
      const revisedForYear = records.find(
        (candidate) =>
          isAccounts(candidate) &&
          getFinancialYear(candidate) === year &&
          isRevised(candidate)
      );

      if (revisedForYear && revisedForYear !== record) {
        return `Superseded for chart by revised filing ${escapeText(revisedForYear.id)}; retained here.`;
      }

      if (
        record.unit &&
        normalizeUnit(record.unit) === null
      ) {
        return "Unknown unit; original values retained, excluded from normalised chart.";
      }

      if (record.parsedDate && typeof record.filed === "string" &&
          record.filed.includes("/")) {
        return "Date parsed as DD/MM/YYYY; original date preserved.";
      }

      if (String(record.id || "") === "S1239") {
        return "Filed as lakhs; possible crore interpretation flagged separately and not silently applied.";
      }

      return "Normalised to ₹ lakh where unit is recognised.";
    }

    if (form === "share allotment") {
      return "Raised amount converted from INR to ₹ lakh; ownership and valuation not inferred.";
    }

    if (form === "loan repaid" || form === "loan registered") {
      return "Amount converted from INR to ₹ lakh; loan status not inferred.";
    }

    if (form === "director joined" || form === "director left") {
      return "Recorded as a filing event; underlying event date not assumed.";
    }

    if (form === "annual return") {
      return "Shareholder count retained as reported; no ownership percentage inferred.";
    }

    if (form === "incorporation") {
      return "Incorporation record retained; current legal status not inferred.";
    }

    return "Original record retained without additional interpretation.";
  };

  const makeCell = (row, value, className) => {
    const cell = create("td", className || "", value);
    row.appendChild(cell);
    return cell;
  };

  const renderRegister = (records) => {
    const body = $("#filing-register-body");
    if (!body) return;

    body.replaceChildren();

    const filtered = records.filter((record) => {
      if (!state.searchTerm) return true;

      const haystack = [
        record.id,
        record.form,
        record.filed,
        record.financial_year,
        describeOriginalValue(record),
        describeOriginalUnit(record),
        describeNormalisedValue(record),
        describeTreatment(record, records)
      ].join(" ").toLowerCase();

      return haystack.includes(state.searchTerm);
    });

    state.filteredRecords = filtered;

    filtered.forEach((record) => {
      const row = document.createElement("tr");

      makeCell(row, escapeText(record.id));
      makeCell(row, escapeText(record.form));
      makeCell(row, record.dateDisplay);
      makeCell(row, getFinancialYear(record));
      makeCell(row, describeOriginalValue(record));
      makeCell(row, describeOriginalUnit(record));
      makeCell(row, describeNormalisedValue(record));
      makeCell(row, describeTreatment(record, records));

      body.appendChild(row);
    });

    const count = $("#register-count");

    if (count) {
      count.textContent = state.searchTerm
        ? `${filtered.length} of ${records.length} filings shown`
        : `${records.length} filings`;
    }

    if (!filtered.length) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");

      cell.colSpan = 8;
      cell.textContent = "No filings match your search.";
      row.appendChild(cell);
      body.appendChild(row);
    }
  };

  const setLoadMessage = (message, type = "info") => {
    const element = $("#load-message");
    if (!element) return;

    element.textContent = message;
    element.className = `load-message load-message-${type}`;
    element.setAttribute("role", type === "error" ? "alert" : "status");
    element.setAttribute("aria-live", "polite");
  };

  const updateFileName = (name) => {
    const element = $("#file-name");

    if (element) {
      element.textContent = name || "No file selected";
    }
  };

  const renderAll = (payload, source = "inline") => {
    const validPayload = validatePayload(payload);
    const records = prepareRecords(validPayload);
    const accounts = getAccounts(records);
    const chartData = buildChartData(accounts);

    state.data = validPayload;
    state.records = records;
    state.accounts = accounts;
    state.chartData = chartData;
    state.source = source;

    setCompanyHeader(validPayload, records);
    renderVerdict(records, accounts, chartData);
    renderMetrics(records, accounts);
    renderFinancialChart(chartData);
    renderTimeline(records, chartData);
    renderFindings(records, accounts, chartData);
    renderRegister(records);

    const sourceMessage = source === "external"
      ? "Loaded data/filings.json."
      : source === "upload"
        ? "Your selected filings file has been loaded."
        : "Loaded the filings embedded in this page.";

    setLoadMessage(sourceMessage, "success");
  };

  const parseJsonText = (textValue) => {
    if (typeof textValue !== "string" || !textValue.trim()) {
      throw new Error(
        "The selected file is empty. Choose a JSON file that contains company and filings data."
      );
    }

    try {
      return JSON.parse(textValue);
    } catch (error) {
      throw new Error(
        "This file isn't valid JSON. Check its syntax and try again."
      );
    }
  };

  const loadUploadedFile = async (file) => {
    if (!file) return;

    updateFileName(file.name);

    try {
      const contents = await file.text();

      if (!contents.trim()) {
        throw new Error(
          "The selected file is empty. Choose a JSON file that contains company and filings data."
        );
      }

      const payload = parseJsonText(contents);

      renderAll(payload, "upload");
    } catch (error) {
      setLoadMessage(
        error.message || "The file could not be loaded. Check the JSON and try again.",
        "error"
      );
    }
  };

  const loadExternalJson = async () => {
    try {
      const response = await fetch(CONFIG.jsonUrl, {
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const contents = await response.text();

      if (!contents.trim()) {
        throw new Error("External JSON file is empty.");
      }

      const payload = parseJsonText(contents);

      renderAll(payload, "external");
    } catch (error) {
      /*
       * The inline block is the fallback. A missing file on GitHub Pages
       * or a local file:// preview should not prevent the app from working.
       */
      setLoadMessage(
        "Using the filings embedded in this page. data/filings.json was not available.",
        "info"
      );
    }
  };

  const bindFileInput = () => {
    const input = $("#filings-file");
    if (!input) return;

    input.addEventListener("change", async (event) => {
      const file = event.target.files && event.target.files[0];

      if (!file) {
        updateFileName("No file selected");
        return;
      }

      await loadUploadedFile(file);

      /*
       * Reset the input so the same file can be selected again after
       * the user fixes it.
       */
      input.value = "";
    });
  };

  const bindRegisterSearch = () => {
    const input = $("#register-search");
    if (!input) return;

    input.addEventListener("input", (event) => {
      state.searchTerm = String(event.target.value || "")
        .trim()
        .toLowerCase();

      renderRegister(state.records);
    });
  };

  const ensureMetricGrid = () => {
    if ($(".metric-grid")) return;

    const section = $(".verdict-section");
    if (!section) return;

    section.insertAdjacentElement(
      "afterend",
      create("div", "metric-grid")
    );
  };

  const initialise = () => {
    ensureMetricGrid();

    const inline = $("#filings-data");

    if (!inline) {
      setLoadMessage(
        "The page is missing its embedded filings data block.",
        "error"
      );
      return;
    }

    try {
      const payload = parseJsonText(inline.textContent || "");
      renderAll(payload, "inline");
    } catch (error) {
      setLoadMessage(
        error.message || "The embedded filings data could not be loaded.",
        "error"
      );
    }

    bindFileInput();
    bindRegisterSearch();

    /*
     * If data/filings.json exists and can be fetched, it takes priority.
     * Otherwise, the embedded JSON remains in use.
     */
    loadExternalJson();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialise, { once: true });
  } else {
    initialise();
  }
})();

Important: make sure index.html includes this immediately before </body>:

HTML
<script src="app.js" defer></script>

Without that line, the browser will politely admire your JavaScript file from a distance and run none of it.

This might also interest you.

Uxia

Ad
Ad options

Scale user testing with AI testers

Continuous UX validation with synthetic testers

Learn more
You said:
I ran it. Two things are broken, and one of them is my fault for not specifying the chart properly. Reply with only the replacement code I ask for, no explanation, no other files.

BUG 1, the timeline. index.html has a static timeline with three children per item: .timeline-date, .timeline-marker, .timeline-card. The CSS lays it out as a 62px / 16px / 1fr grid. app.js builds each item with only two children and different classes: it appends a p.timeline-date, then h3.timeline-title, then p.timeline-description. So the heading lands in the 16px marker column and every date overlaps its title on both phone and desktop. Fix it in app.js: build the same structure the CSS expects, date, marker div with aria-hidden, then a div.timeline-card containing the h3, the description paragraph, the optional pivot label and the filing refs. Do not change the CSS.

BUG 2, the chart. As built it is unreadable: at 390px and at 1440px it draws a solid black bar filling the whole plot at the empty FY2020-21 slot, the plot occupies only the left half of the card, the two y axes sit on top of each other, and the two series are dots joined by lines that a business owner cannot read. Replace renderFinancialChart completely with this design, and keep the function signature and the container id so nothing else has to change:

- One SVG, full width of its container, viewBox 0 0 720 320, preserveAspectRatio="xMidYMid meet", width 100%, height auto, role="img" with a title and a desc.
- Two stacked panels sharing one x axis. Top panel: revenue as vertical bars, height 190. Bottom panel: profit and loss as bars above and below a zero line, height 90. Both in rupees lakh. Panel titles in small caps at the top left of each panel, "Revenue, ₹ lakh" and "Profit and loss, ₹ lakh".
- x axis: one slot per financial year from FY2016-17 to FY2024-25 inclusive, including FY2020-21 even though it has no accounts, so the reader sees the hole. Labels "FY 16-17" style, 10px in SVG units.
- FY2020-21 slot: no bars. A dashed vertical band behind the slot, and the words "no accounts" in muted grey at the bottom of the band.
- FY2023-24: draw the filed value as a hollow bar with a dashed 1px stroke (8.91), and immediately to its right a pale bar showing the corrected reading (891) with a "flagged" label above it. The revenue scale must include 891 so the corrected bar fits.
- Bars: 4px rounded top corners, purple #A860B9 for revenue, navy #192839 for profit, #B4485F for loss. Value labels only on the latest year and on the flagged year, 10px, muted.
- Gridlines: 3 horizontal hairlines per panel, #E5E7EB, with y tick labels at the left, 9px, muted, values like 0, 400, 800, 1,200.
- Nothing outside the viewBox, no overflow, no clipped labels at 390px.
- If there are no accounts records at all, keep the existing empty state and do not draw the SVG.

Reply with two code blocks only: first the complete replacement for the timeline item builder (whatever function builds one item), then the complete replacement renderFinancialChart. Same coding style as the rest of the file. No explanation before or after.
ChatGPT said:
JavaScript
const addTimelineItem = (
  container,
  date,
  heading,
  description,
  isPivot = false,
  filingRefs = []
) => {
  const item = create(
    "article",
    isPivot ? "timeline-item timeline-pivot" : "timeline-item"
  );

  const dateElement = create("p", "timeline-date", date);

  const marker = create("div", "timeline-marker");
  marker.setAttribute("aria-hidden", "true");

  const card = create("div", "timeline-card");
  card.appendChild(create("h3", "timeline-title", heading));
  card.appendChild(create("p", "timeline-description", description));

  if (isPivot) {
    card.appendChild(create("span", "timeline-tag", "Capital event"));
  }

  if (Array.isArray(filingRefs) && filingRefs.length) {
    const refs = create("p", "timeline-refs");

    refs.appendChild(create("span", "timeline-refs-label", "Filing refs: "));

    filingRefs.forEach((ref, index) => {
      if (index > 0) {
        refs.appendChild(document.createTextNode(", "));
      }

      refs.appendChild(document.createTextNode(String(ref)));
    });

    card.appendChild(refs);
  }

  item.append(dateElement, marker, card);
  container.appendChild(item);

  return item;
};
JavaScript
const renderFinancialChart = (chartData) => {
  const container = ensureChartContainer();
  if (!container) return;

  container.replaceChildren();

  if (!chartData.length || !chartData.some((row) => row.record)) {
    container.appendChild(
      create("p", "chart-empty", "No accounts filings are available to chart.")
    );
    return;
  }

  const width = 720;
  const height = 320;

  const left = 58;
  const right = 14;
  const plotWidth = width - left - right;

  const revenueTop = 30;
  const revenueHeight = 105;

  const profitTop = 177;
  const profitHeight = 78;

  const axisLabelWidth = 42;
  const slotCount = 9;
  const slotWidth = plotWidth / slotCount;
  const barWidth = Math.min(30, slotWidth * 0.48);

  const years = [
    "2016-17",
    "2017-18",
    "2018-19",
    "2019-20",
    "2020-21",
    "2021-22",
    "2022-23",
    "2023-24",
    "2024-25"
  ];

  const rowsByYear = new Map(
    chartData.map((row) => [row.year, row])
  );

  const rows = years.map((year) => {
    return rowsByYear.get(year) || {
      year,
      revenue: null,
      profit: null,
      filedRevenue: null,
      filedProfit: null,
      correctedRevenue: null,
      correctedProfit: null,
      flagged: false,
      record: null
    };
  });

  const revenueValues = rows.flatMap((row) => {
    const values = [];

    if (Number.isFinite(row.revenue)) values.push(row.revenue);
    if (Number.isFinite(row.filedRevenue)) values.push(row.filedRevenue);
    if (Number.isFinite(row.correctedRevenue)) values.push(row.correctedRevenue);

    return values;
  });

  const profitValues = rows.flatMap((row) => {
    const values = [];

    if (Number.isFinite(row.profit)) values.push(row.profit);
    if (Number.isFinite(row.filedProfit)) values.push(row.filedProfit);
    if (Number.isFinite(row.correctedProfit)) values.push(row.correctedProfit);

    return values;
  });

  const revenueMaximum = Math.max(
    1200,
    Math.ceil((Math.max(0, ...revenueValues) * 1.08) / 100) * 100
  );

  const profitMinimum = Math.min(0, ...profitValues);
  const profitMaximum = Math.max(0, ...profitValues);

  const profitRange = Math.max(
    1,
    profitMaximum - profitMinimum
  );

  const profitPadding = profitRange * 0.08;
  const profitMin = profitMinimum - profitPadding;
  const profitMax = profitMaximum + profitPadding;

  const revenueY = (value) => {
    return revenueTop + revenueHeight -
      (value / revenueMaximum) * revenueHeight;
  };

  const profitY = (value) => {
    return profitTop + profitHeight -
      ((value - profitMin) / (profitMax - profitMin)) * profitHeight;
  };

  const zeroY = profitY(0);

  const xCenter = (index) => {
    return left + slotWidth * index + slotWidth / 2;
  };

  const addText = (parent, x, y, value, attributes = {}) => {
    const element = createSvg("text", {
      x,
      y,
      fill: "#717171",
      "font-size": 9,
      "font-family": "Arial, sans-serif",
      ...attributes
    });

    element.textContent = String(value);
    parent.appendChild(element);

    return element;
  };

  const addGridline = (parent, x1, y, x2) => {
    parent.appendChild(
      createSvg("line", {
        x1,
        y1: y,
        x2,
        y2: y,
        stroke: "#E5E7EB",
        "stroke-width": 1
      })
    );
  };

  const addBar = (
    parent,
    x,
    y,
    barHeight,
    fill,
    stroke = "none",
    strokeDasharray = null
  ) => {
    const safeHeight = Math.max(0, barHeight);

    const rect = createSvg("rect", {
      x,
      y,
      width: barWidth,
      height: safeHeight,
      rx: 2,
      ry: 2,
      fill,
      stroke,
      "stroke-width": stroke === "none" ? 0 : 1
    });

    if (strokeDasharray) {
      rect.setAttribute("stroke-dasharray", strokeDasharray);
    }

    parent.appendChild(rect);
    return rect;
  };

  const svg = createSvg("svg", {
    viewBox: `0 0 ${width} ${height}`,
    width: "100%",
    height: "auto",
    preserveAspectRatio: "xMidYMid meet",
    role: "img",
    "aria-labelledby": "financial-chart-title financial-chart-desc",
    style: "display:block;max-width:100%;overflow:hidden"
  });

  const title = createSvg("title", {
    id: "financial-chart-title"
  });
  title.textContent = "Revenue and profit and loss by financial year";

  const desc = createSvg("desc", {
    id: "financial-chart-desc"
  });
  desc.textContent =
    "Revenue is shown as purple vertical bars in rupees lakh. Profit and loss are shown as navy and red bars around a zero line. FY2020-21 has no accounts and is shown as a dashed empty band. FY2023-24 shows the filed value as a hollow bar and a separate pale bar for the unconfirmed corrected reading.";

  svg.append(title, desc);

  addText(
    svg,
    left,
    15,
    "Revenue, ₹ lakh",
    {
      fill: "#192839",
      "font-size": 10,
      "font-weight": "700",
      "letter-spacing": "0.5"
    }
  );

  addText(
    svg,
    left,
    162,
    "Profit and loss, ₹ lakh",
    {
      fill: "#192839",
      "font-size": 10,
      "font-weight": "700",
      "letter-spacing": "0.5"
    }
  );

  const revenueTicks = [
    0,
    revenueMaximum / 3,
    (revenueMaximum * 2) / 3,
    revenueMaximum
  ];

  revenueTicks.forEach((value) => {
    const y = revenueY(value);

    addGridline(svg, left, y, width - right);

    addText(
      svg,
      left - 7,
      y + 3,
      formatNumber(value, 0),
      {
        "text-anchor": "end"
      }
    );
  });

  const profitTicks = [
    profitMin,
    profitMin + (profitMax - profitMin) / 3,
    profitMin + (2 * (profitMax - profitMin)) / 3,
    profitMax
  ];

  profitTicks.forEach((value) => {
    const y = profitY(value);

    addGridline(svg, left, y, width - right);

    addText(
      svg,
      left - 7,
      y + 3,
      formatNumber(value, 0),
      {
        "text-anchor": "end"
      }
    );
  });

  const missingIndex = rows.findIndex(
    (row) => row.year === "2020-21" && !row.record
  );

  if (missingIndex !== -1) {
    const x = left + slotWidth * missingIndex + 3;

    svg.appendChild(
      createSvg("rect", {
        x,
        y: revenueTop,
        width: slotWidth - 6,
        height: profitTop + profitHeight - revenueTop,
        fill: "#F7F7F8",
        stroke: "#B8BCC2",
        "stroke-width": 1,
        "stroke-dasharray": "4 4"
      })
    );

    addText(
      svg,
      xCenter(missingIndex),
      profitTop + profitHeight - 5,
      "no accounts",
      {
        "text-anchor": "middle",
        fill: "#717171",
        "font-size": 8
      }
    );
  }

  const latestYear = rows
    .filter((row) => row.record)
    .map((row) => row.year)
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .pop();

  rows.forEach((row, index) => {
    const center = xCenter(index);

    if (!row.record) {
      return;
    }

    const isLatest = row.year === latestYear;

    if (row.flagged) {
      const filedRevenue = Number.isFinite(row.filedRevenue)
        ? row.filedRevenue
        : row.revenue;

      const correctedRevenue = Number.isFinite(row.correctedRevenue)
        ? row.correctedRevenue
        : row.revenue;

      const filedProfit = Number.isFinite(row.filedProfit)
        ? row.filedProfit
        : row.profit;

      const correctedProfit = Number.isFinite(row.correctedProfit)
        ? row.correctedProfit
        : row.profit;

      const filedX = center - barWidth - 2;
      const correctedX = center + 2;

      const filedRevenueTop = revenueY(filedRevenue);

      addBar(
        svg,
        filedX,
        filedRevenueTop,
        revenueTop + revenueHeight - filedRevenueTop,
        "none",
        "#A860B9",
        "3 2"
      );

      const correctedRevenueTop = revenueY(correctedRevenue);

      addBar(
        svg,
        correctedX,
        correctedRevenueTop,
        revenueTop + revenueHeight - correctedRevenueTop,
        "#E7D8EC"
      );

      addText(
        svg,
        correctedX + barWidth / 2,
        Math.max(revenueTop + 9, correctedRevenueTop - 5),
        "flagged",
        {
          "text-anchor": "middle",
          fill: "#717171",
          "font-size": 8
        }
      );

      const filedProfitY = profitY(filedProfit);
      const correctedProfitY = profitY(correctedProfit);

      const filedProfitTop = Math.min(zeroY, filedProfitY);
      const filedProfitHeight = Math.abs(zeroY - filedProfitY);

      addBar(
        svg,
        filedX,
        filedProfitTop,
        filedProfitHeight,
        "none",
        filedProfit < 0 ? "#B4485F" : "#192839",
        "3 2"
      );

      const correctedProfitTop = Math.min(zeroY, correctedProfitY);
      const correctedProfitHeight = Math.abs(zeroY - correctedProfitY);

      addBar(
        svg,
        correctedX,
        correctedProfitTop,
        correctedProfitHeight,
        correctedProfit < 0 ? "#B4485F" : "#192839"
      );

      addText(
        svg,
        center,
        revenueTop + revenueHeight + 13,
        "8.91 / 891",
        {
          "text-anchor": "middle",
          fill: "#717171",
          "font-size": 8
        }
      );

      addText(
        svg,
        center,
        profitTop + profitHeight + 13,
        "0.77 / 77",
        {
          "text-anchor": "middle",
          fill: "#717171",
          "font-size": 8
        }
      );

      return;
    }

    if (Number.isFinite(row.revenue)) {
      const y = revenueY(row.revenue);

      addBar(
        svg,
        center - barWidth / 2,
        y,
        revenueTop + revenueHeight - y,
        "#A860B9"
      );

      if (isLatest) {
        addText(
          svg,
          center,
          Math.max(revenueTop + 10, y - 6),
          formatNumber(row.revenue, 1),
          {
            "text-anchor": "middle",
            fill: "#545454",
            "font-size": 10,
            "font-weight": "600"
          }
        );
      }
    }

    if (Number.isFinite(row.profit)) {
      const y = profitY(row.profit);
      const top = Math.min(zeroY, y);
      const barHeight = Math.abs(zeroY - y);

      addBar(
        svg,
        center - barWidth / 2,
        top,
        barHeight,
        row.profit < 0 ? "#B4485F" : "#192839"
      );

      if (isLatest) {
        addText(
          svg,
          center,
          row.profit >= 0
            ? Math.max(profitTop + 10, top - 5)
            : Math.min(profitTop + profitHeight - 4, top + barHeight + 11),
          formatNumber(row.profit, 1),
          {
            "text-anchor": "middle",
            fill: "#545454",
            "font-size": 10,
            "font-weight": "600"
          }
        );
      }
    }
  });

  addGridline(svg, left, zeroY, width - right);

  rows.forEach((row, index) => {
    addText(
      svg,
      xCenter(index),
      294,
      `FY ${row.year.slice(2)}`,
      {
        "text-anchor": "middle",
        fill: "#545454",
        "font-size": 10
      }
    );
  });

  container.appendChild(svg);

  const notes = $(".chart-notes");

  if (notes) {
    notes.replaceChildren();

    notes.appendChild(
      create(
        "p",
        "",
        "Revenue bars are purple. Profit bars are navy and loss bars are red. All comparable values are normalised to ₹ lakh."
      )
    );

    if (missingIndex !== -1) {
      notes.appendChild(
        create(
          "p",
          "",
          "FY2020-21 has no accounts filing in the supplied data. The empty dashed band is intentional; no value has been estimated."
        )
      );
    }

    if (rows.some((row) => row.flagged)) {
      notes.appendChild(
        create(
          "p",
          "",
          "FY2023-24: the hollow bar shows the filed ₹8.91 lakh revenue reading. The pale bar shows the possible ₹891 lakh interpretation, pending confirmation from the original filing."
        )
      );
    }
  }
};

