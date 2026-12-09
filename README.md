# 16-Week Rolling Cash Flow Forecast Excel Template: Direct-Method Liquidity Planner, PO Commitment Tracker & Working Capital Model

<img width="1672" height="941" alt="16-Week Rolling Cash Flow Forecast Excel Template showing weekly cash inflows, supplier PO prepayments, net liquidity balance, and shortfall alerts" src="https://github.com/user-attachments/assets/d43699bc-4a15-470c-901e-7b372c953861" />

<div align="center">

![Price](https://img.shields.io/badge/price-Free%20%2F%20Pay%20What%20You%20Want-brightgreen)
![Status](https://img.shields.io/badge/status-Complete%20%26%20Actively%20Updated-007ec6)
![Platform](https://img.shields.io/badge/platform-Microsoft%20Excel-217346)
![Formulas](https://img.shields.io/badge/macros-None%20%28100%25%20Native%20Excel%29-blue)
![Focus](https://img.shields.io/badge/focus-Working%20Capital%20%26%20Cash%20Flow-orange)
![License](https://img.shields.io/badge/license-Apache%202.0-lightgrey)

</div>

A plug-and-play, **direct-method 16-week rolling cash flow forecast workbook** built in 100% native Microsoft Excel (zero macros). Designed for wholesale, import/export, e-commerce inventory, and light manufacturing teams who need weekly liquidity visibility across **Accounts Receivable (AR)**, **Accounts Payable (AP)**, **unbilled Sales Orders (SO)**, and **open Purchase Orders (PO)**—so you can spot cash shortfalls 6–12 weeks ahead without enterprise ERP software.

Unlike standard 13-week (90-day) cash templates that cut off mid-supply-chain, this workbook tracks a full **112-day operating cycle** with automatic PO-to-invoice deduplication, dynamic date-to-week mapping, and custom minimum cash buffer alerts.

- **Try the workflow:** [Open the interactive browser trial](https://hyvoid.github.io/rolling-cashflow-forecast/) — Explore a representative cash-timing workflow in your browser to see how supplier deposits, shipment delays, and payment terms reshape weekly bank balances. This trial demonstrates the core decision logic; it does not include the full analysis capabilities of the Excel workbook.
- **Use the Excel workbook:** [Get the Complete Excel Workbook (Free / Pay What You Want)](https://www.theseusworkshop.com/l/16wcashflow?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=rolling-16-week-cashflow) — Download the unlocked, macro-free `.xlsx` file (`$0` or Pay What You Want) for your real weekly cash planning.

---

## Browser Demo vs. Complete Excel Workbook at a Glance

This product is offered as **one complete, unlocked Excel edition** (distributed under a Free / Pay What You Want commercial offer), paired with a lightweight **Browser Demo** on GitHub Pages so you can test the cash-timing workflow before downloading.

| Capability / Component | Browser Demo (GitHub Pages Trial) | Complete Excel Workbook (`.xlsx`) |
| --- | :---: | :---: |
| **Best For** | Exploring how deposits, payment terms, and delays affect weekly cash | Running real weekly 16-week cash flow forecasts and PO affordability checks |
| **Privacy & Offline Use** | Runs in browser for interactive walkthroughs; intended for sample testing | 100% local, offline Microsoft Excel file; your financial data stays on your device |
| **Save & Reuse Work** | Session-based trial preview; not designed for ongoing weekly ledger storage | Save, duplicate, roll forward weekly, and customize formulas freely |
| **16-Week Direct-Method Timeline** | Representative interactive preview | Full automated 16-week (112-day) rolling calendar engine |
| **Unified AR / AP / Open SO / Open PO Table** | Guided sample inputs | Full multi-order commitment register (optimized for 5–50 concurrent open orders) |
| **PO-to-Invoice Deduplication Engine** | Illustrative concept only | Included — single status flag prevents double-counting when orders convert to invoices |
| **Dynamic Date-to-Week Offset Mapping** | Simplified scenario controls | Included — automatically maps deposits and balances from ship dates, ETAs, and Net terms |
| **Minimum Safe Cash Buffer & Shortfall Alerts** | Basic visual balance preview | Included — customizable threshold with automated weekly safety-cushion alerts |
| **Pre-Decision PO & Terms Sandbox** | Quick browser stress-testing | Included — test proposed factory POs or Net 60 terms against actual bank commitments |
| **Access / Commercial Offer** | Free online walkthrough (no signup) | Free / Pay What You Want (`$0+`) unlocked `.xlsx` via the product page |

> **Alternative Delivery Option (Google Sheets Copy):** If store checkout (`$0` / Pay What You Want) is not convenient, leave your **email address** and the repository name (`rolling-cashflow-forecast`) in [GitHub Discussions — Questions](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions) to request a free Google Sheets copy. *(Compatibility note: The Google Sheets copy is converted from the master `.xlsx` workbook and may render modern dynamic-array functions such as `LET` and spilling ranges differently. For full calculation accuracy, download it as `.xlsx` and open it in Microsoft Excel 365 or Excel 2021+.)*

---

## What It Helps You Track

This workbook connects everyday supply chain commitments and accounting receivables into one weekly bank-balance timeline, translating operational dates into concrete cash decisions.

| User Question / Operational Problem | What the Workbook Handles | Output or Decision Supported |
| --- | --- | --- |
| **Will we have enough cash in the bank 6–12 weeks from now?** | Rolls opening bank balance forward across 16 consecutive weeks using direct-method inflows and outflows | Weekly ending cash balance and 112-day runway visibility across full import/manufacturing cycles |
| **What cash is already committed to unbilled supplier POs?** | Combines billed AP/AR with unbilled Sales Orders and open Purchase Orders in one commitment register | Visibility into factory deposits, pre-shipment balances, and arrival wires before vendor bills exist |
| **Are we accidentally double-counting a PO and its supplier invoice?** | Applies a single invoice-conversion status flag to open SO and PO lines | Automatic exclusion of converted orders so every dollar is counted exactly once |
| **How does a 2-week vessel or production delay change our bank balance?** | Dynamic date-offset rules tied to operational dates (ETA, ship date, invoice date) and payment terms | Instant timeline recalculation across all 16 weeks without cutting, pasting, or fixing columns |
| **Which exact week will our cash dip below our safety threshold?** | Compares projected weekly ending cash against your custom Minimum Safe Cash Threshold | Red-flag shortfall alerts 6–12 weeks early, traceable to the specific order causing the pinch |
| **Can we safely afford to place this next PO or offer Net 60 terms?** | Pre-decision sandbox entry in Weeks 9–16 (Decision Window) | Clear go / no-go visibility on deposit splits (e.g., 30/70 vs. 50/50) and credit terms before signing |

---

## Quick Start Workflow

Move from initial setup to a repeatable 5-minute weekly cash check-in in five steps:

1. **Download the Excel Workbook**
   Grab the unlocked `.xlsx` file from the [Theseus Workshop product page](https://www.theseusworkshop.com/l/16wcashflow?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=rolling-16-week-cashflow) and open it in Microsoft Excel 365 or Excel 2021+.
2. **Set Your Starting Balance, Date & Safety Buffer**
   Enter today's actual bank balance, your starting Monday date, and your **Minimum Safe Cash Threshold** (for example, `$25,000` or one month of payroll and rent).
3. **Enter Open Accounts Receivable (AR) & Accounts Payable (AP)**
   Add unpaid customer invoices and vendor bills with expected settlement dates to establish your near-term baseline cash flow.
4. **Log Unbilled Sales Orders (SO) & Open Purchase Orders (PO)**
   Enter active unbilled orders with deposit percentages, balance percentages, estimated ship or arrival dates, and payment terms. Flip the status flag whenever an order converts into an official invoice so the deduplication engine skips it automatically.
5. **Review Alerts & Run a 5-Minute Weekly Check-In**
   Inspect the 16-week dashboard for weeks dipping below your safety threshold, trace the order driving the gap, and update only your opening bank balance, new orders, and shifted ETAs each week.

> **Using the Browser Demo vs. the Excel Workbook:** You can use the [interactive browser trial](https://hyvoid.github.io/rolling-cashflow-forecast/) to experiment with a guided version of Steps 4 and 5 (testing how deposit splits, payment terms, and shipment delays affect weekly cash). Full multi-order AR/AP tracking, PO-to-invoice deduplication, custom safety thresholds, and saved weekly roll-forwards require the complete `.xlsx` workbook in Microsoft Excel.

---

## The Business Logic & Methodology

This workbook implements **Direct-Method Rolling Cash Flow Forecasting**—the practical short-term liquidity standard recommended by the [AICPA](https://www.aicpa-cima.com) and the [Association for Financial Professionals (AFP)](https://www.afponline.org)—adapted specifically for physical supply chains and inventory-heavy businesses.

### The Industry Logic Behind Rolling Cash Flow Forecasting (and 4 Costly Blind Spots)

> **Core Operational Principle:** *Profit is measured by the month, but liquidity survival is measured by the week.* In physical supply chains, you commit cash in lump sums for factory deposits, pre-shipment balances, and freight weeks before customer payments settle in your bank account.

Without a dedicated treasury team, profitable product businesses frequently run into four structural blind spots:

1. **Billed vs. Committed Cash (Trusting Bank Balances & Accounting Reports)**
   - *What happens in practice:* A supplier balance wire is due on Friday, so you check your bank app and QuickBooks/Xero AP aging report—only to realize unbilled PO deposits and pre-shipment wires were never on the report.
   - *Why the common approach fails:* Accounting software is designed to record historical transactions after an official invoice or vendor bill is issued, not forward-looking PO commitments.
   - *Consequence:* Cash shortfalls are discovered 24–48 hours before a wire deadline, leaving no room to negotiate terms or arrange short-term funding.
   - *How this workbook addresses it:* Tracks billed AR/AP and unbilled SOs/POs together in one unified commitment structure.

2. **The "Monthly Total" Illusion**
   - *What happens in practice (illustrative example):* You start with `$10,000` in the bank, close a `$100,000` Customer Sales Order, and place a linked `$50,000` Supplier Purchase Order. In **Week 5**, you owe the supplier a `$30,000` (60%) arrival balance; in **Week 6**, the customer pays their `$70,000` (70%) balance prior to dispatch.
   - *Why the common approach fails:* Monthly P&Ls and monthly cash summaries net Weeks 5 and 6 together into a healthy `+$50,000` month-end cash position, hiding the mid-month cash trough.
   - *Consequence:* You approve the order based on monthly totals and hit an unexpected `-$20,000` overdraft in Week 5 (`$10,000 - $30,000`) before the Week 6 recovery (`-$20,000 + $70,000 = +$50,000`).
   - *How this workbook addresses it:* Maps every payment tranche to its exact weekly bucket and flags the Week 5 gap five weeks in advance.

   | Tracking Method | Week 5 Projected Balance | Week 6 Projected Balance | Operational Outcome |
   | --- | --- | --- | --- |
   | **Monthly Cash Summary** | *Hidden inside monthly total* | `+$50,000` Month-End Cash | Looks safe on paper; mid-month overdraft hits unexpectedly |
   | **16-Week Rolling Weekly Model** | `-$20,000` Shortfall Alert | `+$50,000` Recovery | Flags the `$20,000` gap five weeks early so you can adjust terms or funding |

3. **Double-Counting & Broken Date Columns in Ad-Hoc Spreadsheets**
   - *What happens in practice:* You log a `$40,000` open PO in a manual sheet today; next month, the supplier sends the formal invoice and both lines remain active in the forecast—or a factory slips production by two weeks and columns have to be cut and pasted manually.
   - *Why the common approach fails:* Static spreadsheets lack state-aware deduplication and date-driven week mapping.
   - *Consequence:* Cash projections drift by tens of thousands of dollars, causing teams to stop trusting and updating the spreadsheet.
   - *How this workbook addresses it:* Uses a single invoice-conversion status flag to drop unbilled POs/SOs automatically once invoiced, and recalculates weekly buckets dynamically whenever an operational date changes.

4. **The "13-Week Ceiling" on Physical Supply Chains**
   - *What happens in practice:* Standard 13-week (90-day) cash templates stop right before long manufacturing lead times (45–60 days), ocean transit (25–30 days), and Net 30 customer terms finish playing out.
   - *Why the common approach fails:* A 90-day horizon fits service businesses, but physical product cash cycles routinely span 100–120 days.
   - *Consequence:* Major supplier balance payments or delayed collections sit just beyond the forecast horizon until they suddenly enter the near-term window.
   - *How this workbook addresses it:* Extends visibility to **16 weeks (112 days)**, structured into two operational horizons:
     - **Weeks 1–8 (Action Window):** High-certainty cash movements driven by issued invoices, locked shipping schedules, and active production—used to schedule wires, protect payroll, and follow up on receivables.
     - **Weeks 9–16 (Decision Window):** Forward-looking visibility driven by open POs and pipeline orders—used as a pre-decision sandbox before signing new supplier commitments or credit terms.

### Core Treasury Mechanics Under the Hood

- **Direct-Method Bank Movement:** Maps real expected cash-in and cash-out wires directly to weekly buckets rather than backing into cash from accrual Net Income (Indirect Method).
- **Dynamic Date-to-Week Mapping:** Enter the operational milestone date and payment term, and the workbook assigns each cash tranche to its calendar week automatically:

  | Operational Date Entered | Payment Term Rule | Automatic Weekly Cash Placement |
  | --- | --- | --- |
  | **Estimated Customer Ship Date** | *Balance Due Prior to Shipment* | **Cash Inflow** mapped to the week immediately before dispatch |
  | **Estimated Goods Arrival (ETA)** | *Balance Due on Delivery / Arrival* | **Cash Outflow** mapped to the expected port or warehouse arrival week |
  | **Customer Invoice Date** | *Net 30 Days* | **Cash Inflow** mapped 4 weeks after the invoice date |

- **Weekly Safety Buffer Checks:** Every projected week evaluates your ending bank position against your custom liquidity floor:

$$\text{Ending Cash}_{\text{week}} = \text{Opening Cash} + \text{Expected Cash Inflows} - \text{Expected Cash Outflows}$$

$$\text{Safety Cushion} = \text{Ending Cash}_{\text{week}} - \text{Minimum Safe Cash Threshold}$$

Whenever $\text{Safety Cushion} < 0$, the dashboard flags that week red so you can inspect the exact PO or delayed receivable driving the breach.

---

### Why Understanding Weekly Cash Timing Is Easy — But Applying It Yourself Breaks Down

Listing cash inflows and outflows in a weekly spreadsheet seems straightforward at first. In live inventory operations, however, six interacting variables constantly shift at the same time—causing manual spreadsheets to break down within weeks:

| Interacting Factor | What Goes Wrong in a DIY Spreadsheet / Manual Process | How This Workbook Handles It |
| --- | --- | --- |
| **PO-to-Invoice Conversion** | Open POs and newly issued vendor bills overlap, silently double-counting major outflows | Single status flag automatically excludes unbilled SO/PO lines the moment they are invoiced |
| **Shifting Shipment ETAs & Ship Dates** | A 2-week factory delay forces manual cutting, pasting, and formula dragging across 16 columns | Dynamic date-offset formulas re-bucket deposits and balances instantly when one date changes |
| **Split Payment Milestones** | One order generates multiple cash events (e.g., 30% deposit on order, 70% balance at port arrival) that are easy to miss or misalign | Structured deposit % and balance % fields map each tranche independently to its trigger date |
| **Rolling Calendar Roll-Forward** | Shifting "Week 1" every Monday breaks hardcoded column headers and historical references | Automated weekly calendar roll-forward updates all 16 weekly columns from a single start-date cell |
| **Mixed Billed & Unbilled Sources** | AR/AP exports live in accounting software while open POs/SOs sit in procurement or CRM tabs | Unified commitment table consolidates AR, AP, Open SOs, and Open POs in one reconciled view |
| **Safety Threshold Monitoring** | Teams eyeball ending balances without a consistent floor for payroll, rent, and fixed overhead | Automated weekly comparison against a user-defined Minimum Safe Cash Threshold with red-flag alerts |

---

### Everyday DIY Spreadsheets vs. This Workbook

| Real-World Challenge | Common DIY / Manual Approach | How This Workbook Handles It |
| --- | --- | --- |
| **Consolidating Cash Data** | Scattered across CRM order sheets, procurement PO logs, bank apps, and QuickBooks/Xero exports | Single Excel workbook unifying billed AR/AP with unbilled SOs and open POs |
| **Weekly Forecast Maintenance** | Manual copy-pasting, fragile `VLOOKUP` repairs, and column shifts every week | Designed for ~5-minute weekly refreshes: update opening cash, new orders, and shifted ETAs |
| **Pre-Invoice Visibility** | Reliance on AP aging reports leaves factory deposits and arrival wires invisible until billed | Maps full milestone schedules (deposits, pre-shipment balances, arrival wires) upfront |
| **Shortfall Early Warning** | Cash squeezes surface 24–48 hours before a wire due date | Flags projected safety-buffer breaches 6–12 weeks ahead for proactive term or funding decisions |
| **Evaluating a New PO or Credit Term** | Mental estimates or ad-hoc scratchpad calculations | Built-in Weeks 9–16 decision sandbox tests exact cash impact before committing |

---

## Who Uses It & Where It Applies

### Intended Users

- **Founders & SME Business Owners** *(Wholesale, Import/Export, E-Commerce)* — Replace daily bank-balance guesswork with a structured 16-week runway view while scaling inventory.
- **Operations, Supply Chain & Purchasing Leads** — Evaluate the weekly cash impact of a large factory PO, a 30/70 vs. 50/50 deposit split, or a 2-week vessel delay before confirming orders.
- **Finance Managers & Solo Bookkeepers** — Standardize weekly 13-week or 16-week cash reporting in native Excel without fragile macros or hours of manual reconciliation.
- **Fractional CFOs & Business Advisors** — Deploy a transparent, easy-to-explain weekly liquidity model that non-finance clients, partners, and lenders can review directly.

### Supported Scenarios & Practical Boundaries

- **Best-Fit Operating Profile:** Product-based SMEs (typically `$1M–$15M` in revenue across wholesale, importing/exporting, e-commerce inventory, or light manufacturing) managing **5 to 50 concurrent open orders/POs** per rolling cycle in a single base currency.
- **Multi-Currency Handling:** Operates in one base reporting currency; enter foreign-currency POs or receivables using your budgeted or hedged exchange rate.
- **Stress-Testing Late Payments:** Uses exact expected settlement dates; to model slow-paying customers, shift expected payment dates forward by 1–2 weeks.
- **Out-of-Scope Uses:** This is an operational forward-looking cash planning tool, not accounting software. It complements—and does not replace—QuickBooks/Xero, formal GAAP/IFRS financial statements, tax filings, or licensed financial advice. Forecast reliability requires refreshing opening cash, new commitments, and shifted ETAs weekly.

---

## Technical Details

<details>
<summary>Expand for workbook architecture, formula compatibility, data inputs, and technical limitations</summary>

### Workbook & Formula Architecture
- **Platform:** Microsoft Excel 365 or Microsoft Excel 2021+ (`.xlsx`).
- **Formula Engine:** 100% native Microsoft Excel formulas with zero VBA macros, zero external add-ins, and zero third-party data connectors. Uses modern dynamic-array functions (including `LET` and spilling ranges) for automated date-to-week bucketing and timeline roll-forward.
- **Google Sheets Compatibility Note:** A Google Sheets copy converted from the master `.xlsx` file may render certain dynamic-array formulas (`LET`, spilling ranges) differently. Download as `.xlsx` and run final calculations in Microsoft Excel 365 / 2021+ for full calculation fidelity.

### Core Data Inputs & Commitment Logic
1. **Control Parameters:** Opening bank balance, starting Monday anchor date, and Minimum Safe Cash Threshold.
2. **Billed Ledger Lines (AR / AP):** Open customer invoices and vendor bills mapped by expected due/settlement date.
3. **Unbilled Order Commitments (Open SO / Open PO):** Order value, deposit %, balance %, operational trigger date (Estimated Ship Date, Estimated Goods Arrival / ETA, or Invoice Date), payment term rule, and an invoice-conversion status flag.
4. **Deduplication Rule:** When an unbilled SO or PO is flagged as invoiced, the formula engine automatically excludes that commitment line from weekly aggregations so it never overlaps with the corresponding AR or AP entry.

### Horizon & Alert Structure
- **16-Week Rolling Grid (112 Days):** Divided into Weeks 1–8 (*Action Window* for near-term execution) and Weeks 9–16 (*Decision Window* for forward commitment testing).
- **Automated Variance & Alerts:** Weekly Ending Cash and Safety Cushion recalculate automatically on every input edit, highlighting any week where projected cash falls below the Minimum Safe Cash Threshold.

### Browser Demo Scope
- The GitHub Pages browser trial (`https://hyvoid.github.io/rolling-cashflow-forecast/`) is an interactive front-end demonstration designed to illustrate how deposits, payment terms, and schedule delays impact a weekly liquidity curve. It does not replicate the full Excel workbook's AR/AP/SO/PO register, deduplication engine, or offline saved-file workflow.

### Technical Scope & Limitations
- **Recommended Scale:** Optimized for 5–50 concurrent active orders/POs per 16-week rolling cycle.
- **Currency Model:** Single base currency per workbook (convert foreign-currency commitments at budgeted/hedged FX rates before entry).
- **Date Precision:** Deterministic date-to-week mapping (no built-in Monte Carlo or probabilistic delay modeling; run manual sensitivity checks by shifting expected dates).

</details>

---

## Questions, Feedback & Ongoing Product Updates

This workbook is maintained and improved through practical use and user feedback. If you use the template, you can ask questions, suggest improvements, report issues, or follow product updates through the links below:

- **Questions & workflow fit:** [Ask about PO/SO deduplication, payment milestones, AR/AP mapping, or cash buffer alerts](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
- **Ideas & improvements:** [Suggest new cash event types, stress tests, or dashboard outputs](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
- **Report a bug or issue:** [Open the product issue form](https://github.com/HyVoid/rolling-cashflow-forecast/issues/new?template=bug-report.yml)
- **Product updates & changelog:** [Follow template improvements and release notes](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)

*Privacy reminder: Share anonymized or fictional amounts and dates only. Never post real bank statements, customer or supplier names, account numbers, or confidential cash data—and please note whether your question refers to the Excel workbook, the browser demo, or the Google Sheets copy.*

---

## About Theseus Workshop

**Practical industry frameworks, simplified into everyday Excel tools.**

Theseus Workshop turns established business and operational logic into practical, lightweight decision tools. Our focus is to make useful analysis accessible through familiar spreadsheets—using 100% transparent native Excel formulas with clear workflows and without unnecessary software complexity.

- **Get this tool:** [16-Week Rolling Cash Flow Forecast Excel Template](https://www.theseusworkshop.com/l/16wcashflow?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=rolling-16-week-cashflow)
- **Browse all toolkits:** [Theseus Workshop](https://theseusworkshop.com)

### Companion Tools

Explore adjacent Excel workbooks that connect to upstream costing, pricing, trade FX, and longer-term financial planning:

- **[shopify-cash-flow-forecast-excel-toolkit](https://github.com/HyVoid/shopify-cash-flow-forecast-excel-toolkit)** — Connects Shopify sales, bank transactions, ad spend, and inventory purchasing into a 12-week cash flow framework for e-commerce operators.
- **[b2b-pricing-landed-cost-excel-model](https://github.com/HyVoid/b2b-pricing-landed-cost-excel-model)** — Calculates SKU-level landed costs, cost-to-serve, and pocket-margin waterfalls once freight, duties, payment terms, and FX are fully costed.
- **[landed-cost-calculator-retail-deduction-excel](https://github.com/HyVoid/landed-cost-calculator-retail-deduction-excel)** — Reconciles PO-estimated landed costs against actual freight, duty, FX, and retailer remittance deductions to reveal true SKU net margin.
- **[Multi-Currency-Trade-Financial-Analyzer](https://github.com/HyVoid/Multi-Currency-Trade-Financial-Analyzer)** — Measures multi-currency trade profitability across cross-border operations once currency effects are accounted for.
- **[3-statement-financial-model-excel](https://github.com/HyVoid/3-statement-financial-model-excel)** — Links revenue, expenses, working capital, and debt into an integrated 3-statement model for multi-period operating and financing scenarios.

---

## License

Repository documentation and browser demo materials are distributed under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). For the downloadable Microsoft Excel workbook (`.xlsx`), please refer to the access terms on the [Theseus Workshop product page](https://www.theseusworkshop.com/l/16wcashflow?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=rolling-16-week-cashflow).

---

## Stay Connected with Theseus Workshop

This workbook is part of a wider collection of practical tools for recurring business decisions. **Theseus Workshop** turns established business and industry logic into straightforward Excel tools that everyday operators can use—without unnecessary software complexity.

If you would like to hear about new tools, practical workflow ideas, and updates from our work, you are welcome to follow along *(completely optional)*:

1. **Browse all toolkits:** [Theseus Workshop](https://theseusworkshop.com)
2. **Read the Journal:** [learn the magic here](https://blog.theseusworkshop.com/)
3. **subscribe to our latest updates:** [let's see what's cool next](https://theseusworkshop.com/subscribe)

Thank you again for being part of **Theseus Workshop**. We hope this workbook makes your cash flow planning clearer, smoother, and more rewarding.
