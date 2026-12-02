// Port of src/routes/solar-report.tsx (solar report summary).

import type { Handle } from "remix/component";
import type { MetaDescriptor } from "../head.ts";
import { breadcrumbList } from "../site.ts";
import { Comments, SiteShell } from "../components.tsx";
import { PageStats, ShareLinks } from "../interactive.tsx";

const title =
  "Residential 6.5 kWp Solar Performance Summary — Cavite, Philippines (Dec 2025–Nov 2026)";
const description =
  "Summary of a full measured year of real residential solar performance from a 6.5 kWp / 14.3 kWh / 8 kW system in Cavite, Philippines: bill cut, payback, self-sufficiency, and battery behavior. Links to the full report and raw markdown.";
const url = "https://blog.homestack.space/solar-report/";
const ogImage = "https://blog.homestack.space/solar-report/og-image.png";
const author = "Ken Marfilla";
const datePublished = "2026-05-01";
const dateModified = "2026-12-02";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  url,
  mainEntityOfPage: url,
  image: ogImage,
  datePublished,
  dateModified,
  author: {
    "@type": "Person",
    name: author,
    url: "https://github.com/marfillaster",
  },
  publisher: {
    "@type": "Person",
    name: author,
    url: "https://github.com/marfillaster",
  },
  inLanguage: "en",
};

export const solarReportDescriptors: MetaDescriptor[] = [
  { title },
  { name: "description", content: description },
  { name: "author", content: author },
  { property: "og:url", content: url },
  { property: "og:type", content: "article" },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:image", content: ogImage },
  { property: "og:site_name", content: "marfillaster · notes" },
  { property: "og:locale", content: "en_PH" },
  { property: "article:published_time", content: datePublished },
  { property: "article:modified_time", content: dateModified },
  { property: "article:author", content: author },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: title },
  { name: "twitter:description", content: description },
  { name: "twitter:image", content: ogImage },
  { tagName: "link", rel: "canonical", href: url },
  { "script:ld+json": structuredData },
  {
    "script:ld+json": breadcrumbList([
      { name: "marfillaster · notes", item: "https://blog.homestack.space/" },
      { name: "Solar report", item: "https://blog.homestack.space/solar-report/" },
    ]),
  },
];

const systemChips = [
  "6.5 kWp PV",
  "14.3 kWh battery",
  "8.0 kW AC inverter",
  "Cavite, Philippines",
  "₱17.58/kWh flat · 60% feed-in",
];

const headlineMetrics = [
  {
    label: "Annual bill cut",
    value: "₱139,086",
    note: "~64% · measured year at today's rate",
  },
  {
    label: "Simple payback",
    value: "~3.0 yrs",
    note: "on ₱400k turnkey · ~2.0 yrs left",
  },
  {
    label: "Year-1 generation",
    value: "~8,131 kWh",
    note: "measured · ~22.3 kWh/day",
  },
  {
    label: "CO₂ avoided",
    value: "~5.3 t/yr",
    note: "≈239 trees · 25,000 km",
  },
];

const monthlyBills = [
  { month: "Dec 2025", without: "₱13,424", net: "₱7,291" },
  { month: "Jan 2026", without: "₱11,736", net: "₱7,039" },
  { month: "Feb 2026", without: "₱10,609", net: "₱8,420" },
  { month: "Mar 2026", without: "₱12,464", net: "₱10,520" },
  { month: "Apr 2026", without: "₱17,542", net: "₱12,165" },
  { month: "May 2026", without: "₱18,633", net: "₱13,162" },
  { month: "Jun 2026", without: "₱18,539", net: "₱11,144" },
  { month: "Jul 2026", without: "₱18,001", net: "₱12,129" },
  { month: "Aug 2026", without: "₱15,302", net: "₱8,148" },
  { month: "Sep 2026", without: "₱18,439", net: "₱10,765" },
  { month: "Oct 2026", without: "₱21,405", net: "₱11,382" },
  { month: "Nov 2026", without: "₱17,236", net: "₱10,780" },
];

export function SolarReportPage(_: Handle) {
  return () => (
    <SiteShell>
      <div className="container max-w-[48rem] py-12 leading-relaxed">
        <article>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Case study · 6.5 kWp · Cavite, PH · Dec 2025 – Nov 2026
          </p>
          <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Residential solar performance — one year in
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Real generation, self-sufficiency, bill impact, and battery
            behavior from a 6.5 kWp / 14.3 kWh / 8 kW system across 364 days of
            hourly data.
          </p>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
            <time dateTime={datePublished}>Published 1 May 2026</time>
            <PageStats path="/solar-report/" title={title} />
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-2 gap-y-1 text-xs text-muted-foreground">
            {systemChips.map((chip) => (
              <li className="rounded-full border px-2.5 py-1 font-mono">{chip}</li>
            ))}
          </ul>

          <p className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <a
              href="/solar-report/full-report"
              className="underline underline-offset-4 hover:text-primary"
            >
              Read the full report →
            </a>
            <a
              href="/solar-report/full-report.md"
              download
              className="underline underline-offset-4 hover:text-primary"
            >
              Download raw markdown ↓
            </a>
          </p>

          <p className="mt-8 border-l-2 border-primary/40 pl-4 text-sm leading-relaxed text-muted-foreground">
            The short version: the first full measured year is in. From
            December 2025 to November 2026 the array generated ~8,131 kWh,
            covered ~62.6% of the household's load, and saved ₱122,945 at the
            rates in effect each month, ~31% of the ₱400k invested. Priced at
            today's ₱17.58/kWh, the same year is worth ~₱139,086, which puts
            total payback at ~3.0 years. November reversed October's spike:
            load fell ~20% to ~32.7 kWh/day, the overnight base load dropped
            from ~1,057 W to ~800 W, and self-sufficiency recovered to ~62.4%.
            Part of October's spike was overnight charging; on ordinary days
            the floor fell from ~949 W to ~800 W with no change in the
            household. If you're sizing a system here, the variable that
            generalizes from this single-site data is the always-on load floor,
            not panel count. Installing it needed the subdivision
            developer's approval first:{" "}
            <a
              href="/solar-application-lancaster/"
              className="underline underline-offset-4 hover:text-primary"
            >
              Solar Panel Installation Application Guide for Lancaster New City
            </a>
            . Once it was running I also took it through Meralco net metering —
            that paperwork is its own story:{" "}
            <a
              href="/net-metering-general-trias/"
              className="underline underline-offset-4 hover:text-primary"
            >
              Net Metering Journey in General Trias
            </a>
            .
          </p>
        </article>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">
            Headline numbers
          </h2>
          <dl className="not-prose mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {headlineMetrics.map((m) => (
              <div className="rounded-md border p-4">
                <dt className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  {m.label}
                </dt>
                <dd className="mt-2 text-2xl font-semibold tracking-tight">
                  {m.value}
                </dd>
                <p className="mt-1 text-xs text-muted-foreground">{m.note}</p>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">
            What the data shows
          </h2>
          <p className="mt-3">
            Self-sufficiency climbed from 54.3% in December to a peak of 76.5%
            in March, eased through the wet season to 59.9% in June, recovered
            to 66.5% in July, fell to the dataset low of 51.8% in August, came
            back to 58.4% in September, dropped to 53.2% in October on load,
            and recovered to 62.4% in November. November generation eased ~6%
            to ~20.7 kWh/day, but load fell ~20% to ~32.7 kWh/day: four
            detected charging days against ten in October, and ordinary days
            down ~5.5 kWh, most of it in the overnight floor and the
            16:00–20:00 evening. Import fell ~229 kWh to ~369 kWh, and the grid
            bill fell to ₱6,481 from ₱10,023.
          </p>
          <p className="mt-3">
            No equipment fault is visible. Peak PV reached 5.44 kW (68% of
            inverter capacity), with zero clipping in 364 days. Nov 30 made
            only 3.8 kWh, but its output stayed low across the whole day with
            no cut-off, the shape of heavy overcast. The battery had no flags
            in November; adjusted round-trip efficiency was ~96.7%, and across
            twelve months it ranges 95.3%–99.6% with no downward trend. Since
            October 16 the battery has held a ~20% discharge floor, up from
            ~10%. The roof is the array's handicap: besides having no space
            for more panels, its masonry parapets shade the module edges in
            the morning and after 14:00, costing ~10% of annual output, ~₱15,000
            a year at today's rate. Mounts tall enough to clear them would
            expose the array to typhoon uplift, so the shading stays a fixed
            site constraint.
          </p>
          <p className="mt-3">
            The highest-impact lever is still the overnight floor: ~800 W in
            November, against ~660–740 W from December to March. Every 100 W
            trimmed off it is worth ~₱15,400 a year at ₱17.58/kWh. Charging
            has already moved to midday, with four of six November sessions
            running 11:00–15:00. With export near zero for most of the year,
            timing matters mainly in February and March, when the array
            exported ~214 kWh.{" "}
            <a
              href="/solar-report/full-report#recommendations"
              className="underline underline-offset-4 hover:text-primary"
            >
              See recommendations →
            </a>
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">
            Monthly bill impact
          </h2>
          <div className="not-prose mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead className="border-b text-left text-muted-foreground">
                <tr>
                  <th className="py-2 pr-4 font-medium">Month</th>
                  <th className="py-2 pr-4 font-medium">Bill without solar</th>
                  <th className="py-2 pr-4 font-medium">Net savings</th>
                </tr>
              </thead>
              <tbody>
                {monthlyBills.map((row) => (
                  <tr className="border-b last:border-b-0">
                    <td className="py-2 pr-4 align-top">{row.month}</td>
                    <td className="py-2 pr-4 align-top">{row.without}</td>
                    <td className="py-2 pr-4 align-top">{row.net}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Net savings peaked in May at ₱13,162, fell to ₱8,148 in the
            August monsoon, and ran ₱10,765–₱11,382 from September to
            November, for ₱122,945 across the twelve months. November's
            ₱10,780 was ~₱600 below October's because the solar offset a
            smaller load, and its grid bill (₱6,481) was the lowest since July.
            Each month is billed at the rate that applied then (rates moved
            from ₱14.41 in December to ₱17.58 in November); the ~₱139k annual
            figure is the measured year repriced at today's rate.
          </p>
          <p className="mt-6 text-sm">
            <a
              href="/solar-report/full-report"
              className="underline underline-offset-4 hover:text-primary"
            >
              Full analysis · methodology · alerts · projections →
            </a>
          </p>
        </section>

        <section className="mt-16 rounded-md border bg-muted/30 p-4 text-sm text-muted-foreground">
          <p>
            <strong className="text-foreground">Disclaimer:</strong> the report
            is AI-assisted. While the underlying data comes from the inverter
            export, the narrative analysis, recommendations, projections, and
            financial interpretation may contain inaccuracies. Verify critical
            findings against your own records, manufacturer specs, or a
            qualified solar professional before acting on them.
          </p>
        </section>

        <ShareLinks url={url} title={title} />

        <Comments />
      </div>
    </SiteShell>
  );
}
