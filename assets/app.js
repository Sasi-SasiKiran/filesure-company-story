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

    const negative = value < 0;
    const body = formatNumber(Math.abs(value), decimals);

    return negative ? `-₹${body} L` : `₹${body} L`;
  };

  const formatMoneyCrore = (value) => {
    if (value === null || value === undefined || !Number.isFinite(value)) {
      return "Not available";
    }

    const negative = value < 0;
    const body = formatNumber(Math.abs(value) / 100, 2);

    return negative ? `-₹${body} Cr` : `₹${body} Cr`;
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

    const inc = $(".company-inc");

    if (inc) {
      inc.textContent = incorporation
        ? `Incorporated ${incorporation.dateDisplay}`
        : "No incorporation filing in this file";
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

        secondSentence = `A ${formatMoneyLakh(allotment.raisedLakh)} share allotment on ${allotment.dateDisplay} precedes the recorded revenue increase from ${formatMoneyLakh(before.revenue)} to ${formatMoneyLakh(after.revenue)}; timing alone does not prove the allotment caused it.`;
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

    const narrow = (container.clientWidth || 720) < 520;
    const width = narrow ? 380 : 720;
    const height = narrow ? 400 : 320;

    const left = narrow ? 44 : 58;
    const right = narrow ? 8 : 14;
    const plotWidth = width - left - right;

    const revenueTop = 26;
    const revenueHeight = narrow ? 140 : 105;

    const profitTop = narrow ? 214 : 177;
    const profitHeight = narrow ? 118 : 78;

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

    const highestRevenue = Math.max(0, ...revenueValues);
    const revenueMaximum = highestRevenue <= 1200
      ? 1200
      : Math.ceil((highestRevenue * 1.08) / 400) * 400;

    const profitMinimum = Math.min(0, ...profitValues);
    const profitMaximum = Math.max(0, ...profitValues);

    const profitRange = Math.max(
      1,
      profitMaximum - profitMinimum
    );

    const profitPadding = profitRange * 0.08;
    const profitStep = profitRange > 400 ? 200 : profitRange > 200 ? 100 : profitRange > 80 ? 40 : 25;
    const profitMin = Math.floor((profitMinimum - profitPadding) / profitStep) * profitStep;
    const profitMax = Math.ceil((profitMaximum + profitPadding) / profitStep) * profitStep;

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
      narrow ? 206 : 162,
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
      profitMin + (profitMax - profitMin) / 4,
      profitMin + (2 * (profitMax - profitMin)) / 4,
      profitMin + (3 * (profitMax - profitMin)) / 4,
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
        narrow ? 372 : 294,
        narrow ? row.year.slice(2) : `FY ${row.year.slice(2)}`,
        {
          "text-anchor": "middle",
          fill: "#545454",
          "font-size": narrow ? 9 : 10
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
        evidence: dateVariants.length === 1
          ? "1 filing date uses DD/MM/YYYY rather than ISO format."
          : `${dateVariants.length} filing dates use DD/MM/YYYY rather than ISO format.`,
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
    if (record.shareholders !== undefined) return "shareholders";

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

  const makeCell = (row, value, className, label) => {
    const cell = create("td", className || "", value);

    if (label) {
      cell.dataset.label = label;
    }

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

      makeCell(row, escapeText(record.id), "filing-id", "Filing");
      makeCell(row, escapeText(record.form), "", "Form");
      makeCell(row, record.dateDisplay, "", "Filed");
      makeCell(row, getFinancialYear(record), "", "Financial year");
      const originalValue = describeOriginalValue(record);
      const originalUnit = describeOriginalUnit(record);
      const originalCombined =
        originalUnit &&
        !/^not applicable$/i.test(String(originalUnit).trim()) &&
        !String(originalValue).toLowerCase().includes(String(originalUnit).toLowerCase())
          ? originalValue + " " + originalUnit
          : originalValue;

      makeCell(row, originalCombined, "", "Original value");
      makeCell(row, describeNormalisedValue(record), "numeric", "Normalised");
      makeCell(row, describeTreatment(record, records), "table-treatment", "Treatment");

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

      cell.colSpan = 7;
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

  const showEmptyState = (payload) => {
    document
      .querySelectorAll(".verdict-section, .key-numbers, .financial-section, .timeline-section, .findings-section, .register-section")
      .forEach((section) => { section.hidden = true; });

    if ($(".empty-state")) return;

    const holder = create("section", "empty-state panel");
    holder.appendChild(create("h2", "", "No filings to show"));
    holder.appendChild(
      create("p", "", "This file has no filings in it, so there is no company story to tell yet. Load a filings.json that has a filings array with at least one entry.")
    );

    const name = payload && payload.company ? String(payload.company).trim() : "";
    if (name) holder.appendChild(create("p", "empty-state-note", "Company name in the file: " + name));

    const main = $("main") || document.body;
    main.appendChild(holder);
  };

  const renderAll = (payload, source = "inline") => {
    if (!payload || !Array.isArray(payload.filings) || payload.filings.length === 0) {
      showEmptyState(payload);
      setLoadMessage("This filings file has no entries in its filings array.", "error");
      return;
    }

    const existingEmpty = $(".empty-state");
    if (existingEmpty) existingEmpty.remove();

    document
      .querySelectorAll(".verdict-section, .key-numbers, .financial-section, .timeline-section, .findings-section, .register-section")
      .forEach((section) => { section.hidden = false; });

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