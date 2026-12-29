# A company's story: Tarangini Packaging Private Limited

A single page that turns one made-up company's MCA filings into a story a business
owner can read in a minute, built for the FileSure AI Builder Internship take-home.

Live page: (added after deploy)
Repository: this one.

## What it is

`index.html` is the whole page. `assets/styles.css` and `assets/app.js` hold the
presentation and the logic, no framework, no build step, no CDN, no external fonts or
icons. It works on GitHub Pages and it works offline from `file://`.

The page reads the filings from `data/filings.json` when it is served over HTTP. The
same data is embedded in `index.html` in a `<script type="application/json">` block, so
the page still renders if the file is missing. A "Load another filings.json" control at
the bottom accepts any file the reader drops in, and says plainly what is wrong with it
when the file is empty, not JSON, has no filings array, or uses a unit or a date the
page cannot read.

## The company story it tells

The accounts run from FY2016-17 to FY2024-25. Revenue goes from ₹18.4 lakh to ₹1,124.6
lakh. There are two loss years, one year with no accounts at all, a share allotment in
February 2019 that lands just before revenue doubles, and one filing whose figures only
make sense if the unit is read as crore rather than lakh.

## The problems in the data, and what the page does about each

| # | Problem | Evidence | What the page does |
|---|---|---|---|
| 1 | Three different units: rupees, lakh, crore | S1014 is in rupees, S1204 in crore, the rest in lakh | Converts everything to ₹ lakh for comparison, shows the original value and unit in the register |
| 2 | FY2023-24 revenue reads as 8.91 lakh, between 638 lakh and 1,124.6 lakh | 0.77 / 8.91 = 8.64% margin, the years either side are 8.46% and 9.10%; read as crore it is 891 lakh and 77 lakh, the same 8.64% margin | Shows the filed figure as a hollow bar and the crore reading as a pale bar marked "flagged", states the evidence, and calls the correction unconfirmed |
| 3 | The same filing appears twice, S1081 | Identical id, year and figures, one date as 29/10/2019 and one as 2019-10-29 | Dates parsed in both formats, duplicate detected on id plus identical numbers, counted once, noted in the findings |
| 4 | FY2021-22 filed twice, second marked "Revised" | S1166 revenue 402.9, profit 31.5; S1171 revenue 412.9, profit 29.8 | The revised filing is the record, the original is kept and shown as superseded |
| 5 | FY2020-21 has no accounts and no annual return | Gap between S1129 (FY2019-20) and S1166 (FY2021-22) | Left as a visible hole in the chart, no interpolation, and the two-year jump from 198.3 to 412.9 lakh is labelled as two years, not one |
| 6 | A ₹1.2 crore loan is registered on 20 Jan 2020 but repaid on 30 Jun 2019 | S1102 and S1190, same lender and amount | Both filings shown, the record described as contradicting itself, no claim about whether the loan is outstanding |
| 7 | Annual returns exist for only three of the nine years | S1015, S1043, S1205 | Shown as a coverage gap, not as a clean "all filed" tick |
| 8 | The FY2019-20 accounts were filed on 12 Jan 2021 | S1129 | Not called late: the MCA extended that year's deadline to 15 Feb 2021, and the page says the filing date alone cannot establish lateness |
| 9 | Share allotment of 15,000 shares for ₹45 lakh | S1077, against ₹1 lakh of capital at incorporation | Placed as the pivot in the timeline: ₹300 a share, 45 times the starting capital, in the same year revenue went from 96.4 to 214.7 lakh. It does not claim the allotment caused the growth |
| 10 | Director change on a single date | S1130 Arvind Rao left, S1131 Farah Khan joined, both 2 Dec 2020 | Shown as two filings on one date, without inferring an underlying event date |
| 11 | Dates arrive in two formats | 29/10/2019 and 2019-10-29 | One parser handles ISO and DD/MM/YYYY, and says so in the findings |

## How the page is built

```
index.html          structure, brand, the embedded copy of the filings
assets/styles.css   one type scale, FileSure colours, mobile first, print and reduced motion
assets/app.js       parse -> validate -> normalise -> select the record per year -> render
data/filings.json   the file FileSure supplied
ai-chats/           the ChatGPT conversation used to build this, as Markdown
```

`app.js` is a pipeline, not a pile of DOM code:

1. `parseDate` reads ISO and DD/MM/YYYY and returns null rather than guessing.
2. `normaliseMoney` converts rupees, lakh and crore to lakh, and returns null for a unit
   it does not know.
3. `prepareRecords` attaches the parsed date, the financial year and the normalised
   values to every filing.
4. `findExactDuplicates` groups by id and keeps one record only when the numbers are
   identical. Two records with the same id and different numbers are kept and flagged.
5. `getAccounts` picks one accounts record per financial year, preferring the revised
   filing and then the later date.
6. `buildChartData` fills every financial year in the range, including the missing one.
7. The render functions take that prepared data and draw the page. The chart is SVG
   built in code, with a viewBox and no library.

Everything the page asserts about the data comes from those steps, so the "what we found
in the filings" section is generated from the same records the reader is looking at.

## Run it locally

```
python3 -m http.server 8000
# then open http://localhost:8000
```

## Note on the data

The company and every figure are made up, as the file itself says. The page presents a
reading of the supplied filings, not an official company record.
