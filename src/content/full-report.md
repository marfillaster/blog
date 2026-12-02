---
feed: false
href: "/solar-report/full-report"
eyebrow: "Full report · 2026-11"
title: "Full residential 6.5 kWp solar performance report — Cavite, Philippines"
description: >-
  Full hourly-data analysis of a 6.5 kWp / 14.3 kWh / 8 kW residential solar-plus-battery system in Cavite, Philippines: generation, self-sufficiency, recommendations, bill impact, ROI, battery health, and projections.
datePublished: "2026-05-01"
dateModified: "2026-12-02"
category: "Home & Energy"
---

# Solar System Recommendations

Based on analysis of solar data from December 2025 – November 2026 (364 days).

## Executive Summary

The first full measured year is complete. Between December 2025 and November 2026 the system generated ~8,131 kWh, covered ~62.6% of a ~12,335 kWh load, and saved **₱122,945** at the rates in effect each month, recovering ~31% of the ₱400,000 invested. Priced at today's ₱17.58/₱10.58 tariff, the same year is worth ~₱139,086, a 64% cut in the bill. The remaining ₱277,055 takes ~2.0 years at that rate, for a total payback of **~3.0 years**.

November reversed October's load rise. Consumption fell ~20% to ~32.7 kWh/day, the overnight floor dropped from ~1,057 W to ~800 W, and self-sufficiency recovered ~9 points to ~62.4% while generation eased ~6% to ~20.7 kWh/day. The month saved ₱10,780 at a new ₱17.58/kWh import rate, and the grid bill fell to ₱6,481 from ₱10,023.

Charging has moved to midday: four of six November sessions ran between 11:00 and 15:00. The battery has held a ~20% floor since October 16, against ~10% from June to mid-October. Nov 30 produced only ~3.8 kWh. Its readings are complete and output stayed low across the whole daylight window. The overnight floor remains the largest addressable saving at ~₱15,400/year per 100 W.

The system avoided ~5.3 tonnes of CO₂ over the measured year.

## System Profile

- **PV capacity**: 6.5 kWp, inverter: 8 kW AC (DC/AC ratio: 0.81 — inverter substantially oversized, large expansion headroom)
- **Battery**: 14.3 kWh nominal, ~14.1 kWh usable estimated; discharge floor ~20% since 2026-10-16 (~10% from June to mid-October)
- **EV/PHEV**: PHEV present; charging detected on 57 of 364 days (4 in November, plus two sessions below the detection threshold)
- **Tariff**: Flat — ₱17.58/kWh import (current, effective November 2026); past months billed at their then-current rate (see monthly table)
- **Feed-in tariff**: ₱10.58/kWh export credit (~60% of import rate)
- **Location**: Cavite, Philippines — tropical, ~14.4°N
- **Array layout**: 10 modules in landscape, six on the west roof and four on the east roof, between masonry parapets; parapet shading costs ~10% of annual output (see System Size Assessment)

## Alerts

### PV Generation Alerts

**Action required:** On 2026-11-30, PV generation was 3.8 kWh against an expected ~21.0 kWh (82% below baseline). All 24 hours carry a full set of readings. Output was present all day but low: ~0.87 kW at 08:00, then ~0.2–0.6 kW through 16:00, with no abrupt cut-off. Heavy overcast produces that shape; an inverter trip or breaker fault would show output stopping partway through the day. The battery stayed at 21–24% all day. If there was no heavy cloud that day, check the inverter logs and error codes for 2026-11-30.

| Date | Daily PV (kWh) | Expected (kWh) | Deviation |
|---|---|---|---|
| 2026-11-20 | 12.1 | ~22.2 | -45% |

Nov 20 has the same all-day shape at a milder depth, and the nine days after it averaged ~21.8 kWh. Nov 30 is the last day in the dataset, so December's export will show whether output recovered.

## Recommendations

### 1. Meter the overnight load floor (highest impact)

The household drew ~800 W through the small hours of November (01:00–05:00), down from ~1,057 W in October and back to the ~810 W dataset average. Grid import between midnight and 06:00 fell to ~4.5 kWh per night from ~6.4 kWh. Part of October's figure was overnight charging: on ordinary days alone the October floor was ~949 W, so ordinary-day overnight load fell ~150 W. The floor rose in September and October and fell in November with no recorded change in the household. That pattern fits loads that respond to conditions, such as air conditioning on warm nights, but metering is needed to confirm it.

The 01:00–05:00 floor was still ~4.0 kWh per night, ~120 kWh in November, or ~₱2,110. Every 100 W removed is ~2.4 kWh/day and **~₱15,400/year** at ₱17.58/kWh. Bringing the floor to ~700 W, where it sat from December to March (~660–740 W), would shorten the remaining payback from ~2.0 years to ~1.8.

Identifying what makes up the floor needs measurement: a plug-in power meter moved around the house over a week, or a clamp meter on individual circuits. Start with air-conditioner thermostat settings and run times overnight, then anything with a compressor or motor, then standby loads. October's ordinary-day ~949 W is the reference for what the overnight load can reach without charging.

### 2. Keep charging at midday

November's charging moved to the generation window. Of six sessions, four ran 11:00–15:00 (Nov 7, 12, 19, 23), one ran 16:00–19:00 (Nov 2), and one ran 06:00–08:00 (Nov 10). Sessions now draw ~7 kW for two to three hours (~18–20 kWh each), against ~3.4–3.7 kW of average midday generation in November, so even a midday session pulls roughly half its energy from the battery or the grid. Charging-day import fell to ~24.4 kWh from ~29.6 kWh in October, mostly because each charging day used less energy (~48.3 against ~52.5 kWh).

With export near zero, timing has little effect on cost from September to January: the array's output is used either way, and import is set by how much is charged. The timing matters in the surplus months. February and March exported ~214 kWh between them at the feed-in rate. A midday session in those months absorbs that surplus at the import rate, which is worth ₱7.00/kWh at today's tariff, ~₱1,500 a year. Keep sessions inside 09:00–15:00, and avoid the 06:00 and late-afternoon starts, which land on a battery near its floor.

### 3. Don't add battery capacity

On November ordinary days the array made ~20.3 kWh against ~30.3 kWh of load. On charging days it made ~23.4 kWh against ~48.3 kWh. The battery reached 100% on two days (Nov 5–6) and averaged a ~76% daily peak, and export totalled 2.3 kWh, the first since August. Across the year the array exported ~313 kWh (~0.9 kWh/day), ~214 kWh of it in February and March, so a second battery would have almost nothing to store for the rest of the year. Avoidable import, the ceiling on what better battery scheduling could recover, is ~1.1 kWh/day, ~₱7,060/year, and that is an upper bound.

The inverter has room for more generation: peak output has never exceeded 5.44 kW against an 8 kW AC rating (68%), with zero clipping hours in 364 days and a DC/AC ratio of 0.81. Roughly 3–4 kWp could be added before the inverter becomes the limit, but the roof has no space for more panels, so nothing is modelled.

### Not Recommended

- **Grid-charging the battery off-peak**: the tariff is flat at ₱17.58/kWh around the clock, so there is no cheap window to arbitrage. Grid-charging would only add round-trip losses.
- **Lowering the discharge floor back to ~10%**: the battery cycles the same energy either way when the array's output is fully used. In November the higher floor cost only the 2.3 kWh exported, ~₱16, and it keeps ~1.4 kWh more in reserve for outages.

## Bill Impact

### Monthly Electricity Cost Comparison

| Month | Rate (₱/kWh) | Without Solar | With Solar | Feed-in Credit | Net Savings |
|---|---|---|---|---|---|
| Dec 2025 | 14.41 | ₱13,424 | ₱6,133 | ₱0 | ₱7,291 |
| Jan 2026 | 14.13 | ₱11,736 | ₱4,697 | ₱0 | ₱7,039 |
| Feb 2026 | 13.80 | ₱10,609 | ₱2,871 | ₱682 | ₱8,420 |
| Mar 2026 | 14.14 | ₱12,464 | ₱2,928 | ₱983 | ₱10,520 |
| Apr 2026 | 14.98 | ₱17,542 | ₱5,585 | ₱208 | ₱12,165 |
| May 2026 | 15.50 | ₱18,633 | ₱5,599 | ₱128 | ₱13,162 |
| Jun 2026 | 16.10 | ₱18,539 | ₱7,443 | ₱47 | ₱11,144 |
| Jul 2026 | 16.00 | ₱18,001 | ₱6,038 | ₱166 | ₱12,129 |
| Aug 2026 | 16.75 | ₱15,302 | ₱7,371 | ₱217 | ₱8,148 |
| Sep 2026 | 16.71 | ₱18,439 | ₱7,674 | ₱0 | ₱10,765 |
| Oct 2026 | 16.78 | ₱21,405 | ₱10,023 | ₱1 | ₱11,382 |
| **Nov 2026** | **17.58** | **₱17,236** | **₱6,481** | **₱24** | **₱10,780** |
| **12 months** | | **₱193,330** | **₱72,843** | **₱2,456** | **₱122,945** |

Each month is billed at the rate in effect that month. November's import rate rose ₱0.80 to ₱17.58, the largest rise since April, and the feed-in credit rose ₱0.44 to ₱10.58. November's ₱10,780 saving is ~₱600 below October's because the array offset a smaller load. The grid bill fell to ₱6,481, the lowest since July, as import dropped ~229 kWh to ~369 kWh.

The measured year saved ₱122,945. The import rate has risen 22% since December 2025, so the same year priced at today's tariff is worth more:

- Measured-year bill without solar at ₱17.58: ₱216,853
- Measured-year bill with solar at ₱17.58, less ₱10.58 export credit: ₱77,766 (₱81,079 import, ₱3,313 credit)
- **Annual bill reduction: ₱139,086 (64%)**

`analyze.py`'s seasonal projection at the same tariff gives ₱139,469, within 0.3% of the measured year.

## ROI Estimate

| Metric | With Battery | Without Battery |
|---|---|---|
| System cost | ₱400,000 | ₱300,000 |
| Saved in the measured year (rates then in effect) | ₱122,945 | ₱103,352 |
| Measured year at today's tariff | ₱139,086 | ₱122,772 |
| Recovered to date | 31% | 34% |
| **Remaining payback at today's tariff** | **~2.0 years** | **~1.6 years** |
| **Simple payback** | **~3.0 years** | **~2.6 years** |
| 25-year lifetime savings (0.5%/yr degradation, today's tariff) | ₱3,276,314 | ₱2,892,002 |

**Battery incremental ROI**: the battery (~₱100,000 of the total) added ₱19,593 over the panels-only case in the measured year, and is worth ~₱16,315/year at today's tariff. It shifts ~8.0 kWh/day of discharge from export at ₱10.58 to self-consumption displacing ₱17.58 import. Standalone battery payback is **~6.1 years** against a ~28-year projected cycle life.

That is shorter than October's ~6.5 years. November's import rate rose ₱0.80 and the feed-in credit ₱0.44, widening the import/export spread from ₱6.64 to ₱7.00/kWh, and each stored kWh is worth that spread. The measured-year figure is higher than today's because December and January paid no export credit, which made every stored kWh worth the full import rate. The panels carry most of the return either way, and the battery remains justified over its life.

Payback is measured against a 25+ year panel lifespan. The system was financed with a credit card credit-to-cash loan, and the ₱400,000 is the total invested figure including that financing cost; hardware-only cost would yield a shorter payback.

## Key Metrics

| Metric | Non-EV Days | EV Days |
|---|---|---|
| Daily PV generation | ~21.9 kWh | ~24.6 kWh |
| Daily consumption | ~30.9 kWh | ~50.1 kWh |
| Daily grid import | ~10.3 kWh | ~25.7 kWh |
| Daily grid export | ~1.0 kWh | ~0.2 kWh |
| Evening SOC | ~43% | ~21% |

- Self-consumption rate: ~95.0% across the measured year; 99.7% in October, 98.4% in November
- Self-sufficiency: 62.6% across the measured year; 53.2% in October, 62.4% in November
- Grid export is concentrated at 12:00–15:00 once the battery is full; November exported 2.3 kWh at 13:00–14:00 on Nov 5, 6 and 25
- Battery drains from ~47% to ~19% overnight on ordinary days (~27 points); in November it reached its ~20% floor every day and ended the month at 24%
- Charging days generate slightly more than ordinary days (~24.6 vs ~21.9 kWh) because charging clusters on better-weather days
- Ordinary-day load (~30.9 kWh) exceeds generation (~21.9 kWh), giving a PV/load ratio of 0.71 across the year

### Hourly Patterns

- Peak generation runs 09:00–14:00, with output topping out at 5.44 kW (2026-03-15, 12:00), 84% of panel nameplate and 68% of inverter capacity
- Ordinary-day load peaks around midday to mid-afternoon (~1.8–2.0 kW) and again in the evening, while the overnight floor sits at ~810 W on the yearly average and ~800 W in November
- November's ordinary-day load ran below October's in nearly every hour, by the most at 16:00–20:00 (~380–750 W, peaking at 19:00). The only rise, at 07:00–08:00, comes from the Nov 10 charging session, which falls below the detection threshold and counts as an ordinary day
- November charging ran mostly at 11:00–15:00, adding up to ~5.2 kW at 13:00 on the charging-day average; sessions draw ~7 kW above household load
- Overnight import runs from roughly 18:00 through 06:00, when the battery is at its floor and generation is zero
- Peak grid draw across the whole dataset was 9.1 kW on 2026-05-15 at 18:00, on an ordinary day, from household loads running together in the evening

### Weekday vs Weekend

Weekday and weekend consumption are similar (~30.7 vs ~31.4 kWh/day, 66% vs 68% self-sufficiency). Weekend load runs ~210–290 W higher at 10:00–11:00 and 15:00, when occupants are home and generation is at its peak, so load-shifting is more practical at weekends; weekday gains need timer-based automation instead.

### Peak Demand

- Peak grid draw: 9.1 kW on 2026-05-15 at 18:00 (ordinary day)
- Average daily peak: ~1.9 kW (ordinary), ~6.1 kW (charging days)
- Peak PV output: 5.4 kW on 2026-03-15 at 12:00 (68% of inverter capacity)
- No inverter limiting observed at any point in 364 days

## System Size Assessment

The roof has no space for more panels, so no expansion is modelled.

### Roof constraint: parapet shading (~10% of output, ~₱15,000/year)

The array sits between masonry parapets whose tops stand above the lower module edges. The six west-roof modules fill a ~2.35 m channel between the party-wall parapet and the middle parapet. At 2.38 m long in landscape they do not lie flat in it and sit tilted ~10° east, with their east edge low beside the middle parapet. The four east-roof modules run along the other side of the middle parapet.

- Annual loss: ~885 kWh, ~10% of what the array would generate unshaded, worth ~₱15,000/year at ₱17.58/kWh and ~₱13,500 at the measured year's rates. The range is ~800–1,050 kWh (₱13,000–18,000) depending on the share of the year's energy that arrives as direct sun (50–65%); shading does not reduce output on overcast days
- The west string carries most of it: ~25% of clear-day output, ~755 kWh/year. The east string loses ~6–7% of clear-day output, ~130 kWh/year
- Timing: the middle parapet shades the west modules' east edges in the morning, and on clear dry-season days 07:00–10:00 output runs ~15–20% below a clear-sky curve scaled to noon. After 14:00 it shades the east modules and the party-wall parapet shades the west modules' west edges. Noon is close to unshaded: the best hour reached 5.44 kW, 84% of nameplate
- The shadows cover ~2% of the module area. The rest of the loss is electrical: a shadow strip across the short edge of a landscape half-cut module limits that whole half of the module, and in a series string the weakest module limits the others
- Without the shading, the measured ~1,251 kWh/kWp would be ~1,375–1,410 kWh/kWp
- Mounts tall enough to clear the parapets, or rails on the parapets, would remove most of the loss but leave an open gap under the modules that typhoon winds can lift, so the shading is treated as a fixed site constraint alongside roof space

Method: a ray trace of the townhouse's 3D model (roof and parapet geometry, modules as laid) for the 15th of each month at 15-minute steps, with a cell-level model of each module's three bypass diodes and of the two strings, using a clear-sky irradiance curve. Its hourly shape matches the measured clear-day profile within a few points from 11:00 onward; the measured morning dip runs about an hour earlier than the trace places it.

### PV Array (6.5 kWp): correctly sized for base load, short in the wet season and on charging days

- Peak output reached 5,436 W (84% of nameplate, 68% of inverter capacity)
- Zero clipping hours against either panel nameplate or inverter AC rating across 364 days
- Peak sun hours ranged from 2.4/day (August) to 4.3/day (April–May); yearly average 3.44
- Ordinary-day PV/load ratio is 0.71: generation covers roughly 70% of an ordinary day's consumption
- On charging days the array covers ~49% of load (~24.6 kWh against ~50.1 kWh); the shortfall is generation
- November's ~20.7 kWh/day covered ~63% of a ~32.7 kWh/day load, against ~53% in October

### Battery (14.3 kWh): adequate, and not the bottleneck

- Ordinary days: ~8.3 kWh charged, ~8.0 kWh discharged, ~56% cycle depth
- Charging days: ~56% cycle depth, emptying every evening because generation runs out before the battery fills
- November: ~229 kWh charged, peak SOC 100% on two days, average daily peak ~76%; extra capacity would have sat mostly empty
- Round-trip efficiency ~95–99.6% once month-boundary carry-over is accounted for
- Avoidable import averages ~1.1 kWh/day (~404 kWh over the year), bounding what better scheduling could recover

### Verdict

The system is well-sized for the household's base load. Storage has never been the limiting factor and the inverter has never come close. Across the measured year, import has come from two sources that only lower load or added generation address: the overnight floor, and charging days that consume about twice what the array produces. October's load surge receded in November. With no roof space for more panels and parapets that cost ~10% of output, the work is on the load side: the overnight floor first, then holding charging in the midday window.

## Battery Health

- Nominal capacity: 14.3 kWh, estimated usable: ~14.1 kWh (99% of nominal, from 311 qualifying days)
- Daily equivalent full cycles: ~0.57 (~207 per year); ~213 cycles used to date
- Estimated cycle life remaining: ~28 years at current usage (based on a 6,000-cycle LFP rating)
- No battery flags in November; six low-efficiency days in 364 (2026-03-17, 2026-05-17, 2026-08-01, 2026-09-15, 2026-09-23, 2026-10-18), all low-throughput days where a partial cycle makes the daily ratio unreliable

Raw monthly round-trip efficiency is distorted whenever a month starts and ends at very different states of charge, because energy charged in one month is discharged in the next. Adjusting for that carry-over using the ~14.1 kWh usable estimate:

| Month | Raw | SOC start → end | Carry-over | Adjusted |
|---|---|---|---|---|
| Dec 2025 | 98.3% | 23% → 20% | −0.5 kWh | 98.1% |
| Jan 2026 | 96.7% | 17% → 46% | +4.1 kWh | 98.3% |
| Feb 2026 | 96.3% | 42% → 22% | −2.8 kWh | 95.3% |
| Mar 2026 | 94.5% | 22% → 53% | +4.4 kWh | 95.8% |
| Apr 2026 | 98.0% | 22% → 21% | −0.1 kWh | 97.9% |
| May 2026 | 97.4% | 21% → 11% | −1.4 kWh | 96.9% |
| Jun 2026 | 96.2% | 11% → 11% | ±0.0 kWh | 96.2% |
| Jul 2026 | 91.9% | 11% → 92% | +11.4 kWh | 95.8% |
| Aug 2026 | 105.8% | 91% → 24% | −9.4 kWh | 99.2% |
| Sep 2026 | 96.7% | 16% → 12% | −0.6 kWh | 96.5% |
| Oct 2026 | 98.9% | 12% → 21% | +1.3 kWh | 99.6% |
| **Nov 2026** | **96.5%** | **21% → 24%** | **+0.4 kWh** | **96.7%** |

Across twelve months the adjusted range is 95.3%–99.6% with no downward trend. LFP is typically rated 92–95%.

The discharge floor has changed with the battery settings. The daily minimum SOC sat at ~20% from February to May, at ~10–11% from June to 2026-10-15, and at 20–22% on every day since 2026-10-16. The higher floor holds ~1.4 kWh more in reserve. With the array's output fully used, it moves where the battery cycles and leaves the energy it shifts about the same.

## Month-over-Month Trends

| Metric | Oct 2026 | Nov 2026 | Change |
|---|---|---|---|
| Avg daily PV | ~22.0 kWh | ~20.7 kWh | −6% |
| Avg daily load | ~41.1 kWh | ~32.7 kWh | −20% |
| Self-sufficiency | 53.2% | 62.4% | +9pp |
| Grid dependence | 47% | 38% | −9pp |
| Battery efficiency (adjusted) | 99.6% | 96.7% | −2.9pp |

The change is again almost all load. Total load fell ~295 kWh (1,276 to 980 kWh) while generation fell ~59 kWh, so import dropped ~229 kWh. Detected charging days fell from ten to four. Ordinary days fell from ~35.8 to ~30.3 kWh, even with two sub-threshold charging sessions counted among them. On ordinary days the 01:00–05:00 floor accounts for ~0.75 kWh/day of that drop and the 16:00–20:00 evening for ~2.4 kWh/day, with the rest spread across the day. The all-days floor fell further, from ~1,057 W to ~800 W, because October also had overnight charging sessions.

Across the measured year, self-sufficiency ran from a December floor of 54.3% to a March peak of 76.5%. It declined through the wet season to 59.9% (June), recovered to 66.5% (July), and fell to the dataset low of 51.8% (August). It then recovered to 58.4% (September), fell to 53.2% (October) on load, and is now at 62.4%.

## Annual Projection

- Data coverage: 12 months, 364 days (high confidence); the annual figures below are measured
- Measured year (Dec 2025 – Nov 2026): ~8,131 kWh generated, ~7,723 kWh self-consumed, ~313 kWh exported, ~12,335 kWh consumed, ~4,612 kWh imported
- `analyze.py`'s de-seasonalized projection gives ~8,175 kWh/year (baseline ~22.4 kWh/day), within 0.5% of the measured year
- Projected annual generation: ~8,131 kWh (year 1), ~7,773 kWh (year 10), ~7,210 kWh (year 25), degrading the measured year at 0.5%/year
- Environmental impact: ~5.3 tonnes CO₂ avoided over the measured year (~7,723 kWh self-consumed at 0.68 kg CO₂/kWh), equivalent to ~239 trees planted or ~25,000 km not driven

### August was a flood month

The August monsoon flooded much of Luzon, and in parts of the island the water had not receded by early September. It should not be treated as a normal August or folded into a revised wet-season factor.

Excluding it raises the de-seasonalized baseline from ~22.4 to ~22.9 kWh/day, lifting projected annual generation from ~8,175 to ~8,350 kWh, **~2%**. August does not dominate the average because December and January are independently weak.

### The site's measured seasonal profile

With a full year, each month's output against the twelve-month mean (~22.4 kWh/day) gives this site's own seasonal profile, in place of the generic tropical factors the model assumes:

| Month | Observed factor | Assumed factor |
|---|---|---|
| Dec 2025 | 0.74 | 1.00 |
| Jan 2026 | 0.75 | 1.07 |
| Feb 2026 | 1.06 | 1.07 |
| Mar 2026 | 1.22 | 1.07 |
| Apr 2026 | 1.23 | 1.07 |
| May 2026 | 1.24 | 1.07 |
| Jun 2026 | 1.05 | 0.93 |
| Jul 2026 | 1.14 | 0.93 |
| Aug 2026 | 0.71 | 0.93 |
| Sep 2026 | 0.97 | 0.93 |
| Oct 2026 | 0.98 | 0.93 |
| Nov 2026 | 0.93 | 1.00 |

The site peaks March–May (~1.22–1.24) and troughs December–January (~0.74–0.75); the assumed factors overstate the amihan months by roughly a third. November came in at 0.93, closer to September and October than to December's 0.74, so the measured year does not show the trough beginning in November. Each factor is still one observation, and August's is a flood month. December 2026 is the first month that can be compared against itself.

## Methodology Notes

### Data Processing
- Energy values assume 1-hour buckets (each row = 1 hour). Days with ≤20 of 24 hourly rows are excluded from daily statistics as partial days.
- Self-consumed energy is calculated as `total_load - grid_import`, which measures actual solar offset and avoids inflating by battery round-trip losses.

### EV Detection
- Charging days are detected using a threshold of 10.2 kWh above the 33.9 kWh daily average (formula: `max(8, avg_daily_load × 0.3)`). November's lower load nudged the cut-off down to ~44.1 kWh, which reclassified one September and one October day as charging days: September now has eight and October ten, against seven and nine in the October report.
- Two November sessions fall below the cut-off: Nov 10 (43.3 kWh, ~19 kWh drawn 06:00–08:00) and Nov 12 (43.8 kWh, 13:00–15:00). They count as ordinary days in the statistics and as charging sessions in Recommendation 2.
- Days near the threshold may be misclassified. The heuristic cannot distinguish charging from other high-load events such as guests or unusual appliance use.

### Battery Analysis
- **Usable capacity** is estimated from the deepest monotonic SOC decline per day, using only days with >30% SOC swing (311 qualifying days). BMS-reported SOC may not be linear at extremes.
- **Round-trip efficiency** is computed on monthly aggregates. The adjusted column corrects for start/end SOC imbalance using the ~14.1 kWh usable estimate; that correction is itself an approximation, and is most sensitive in low-throughput months.
- **Avoidable import** is a daily upper-bound estimate that overstates savings because it ignores hourly timing mismatches between surplus generation and demand.
- **Overnight floor** figures are the mean load across the 01:00–05:00 hours, computed outside `analyze.py`. The discharge-floor dates come from each day's minimum SOC.

### Anomaly Detection
- **PV anomalies**: flags days generating \<60% of the rolling 14-day mean (first 3 days excluded). Cannot distinguish equipment faults from weather; a monsoon month triggers heavy false positives, as August demonstrates.
- **Load anomalies**: flags non-EV days exceeding mean + 2 standard deviations. None were found.
- **Battery anomalies**: flags days with round-trip efficiency \<80% where start/end SOC are within 5% and charging exceeds 1 kWh.

### Financial Estimates
- Past months are billed at the rate in effect that month. The measured-year totals at today's tariff reprice the year's load, import and export at ₱17.58/₱10.58.
- Payback is cash-based: savings to date at the rates then in effect, with the remaining cost recovered at the measured year's value at today's tariff. `analyze.py`'s degradation-adjusted formula, which applies today's tariff from day one, gives 2.9 years (with battery) and 2.5 years (without).
- Feed-in credit applies a flat rate regardless of period.
- ROI uses 0.5%/year panel degradation for lifetime savings. It does not model inverter replacement (~10–15 years), battery degradation beyond cycle count, or electricity price inflation. Price inflation matters here: the import rate has moved from ₱14.41 to ₱17.58 in twelve months.
- The without-battery case is computed separately from `analyze.py`, which does not model it: direct self-consumption (`min(pv, load)` in generating hours) is valued at the import rate, and export plus battery discharge at the feed-in rate.
- Battery cycle life uses a 6,000-cycle LFP rating. Calendar aging is not modelled.

### Projections
- The annual projection de-seasonalizes observed data using tropical seasonal factors, then re-applies all 12 months, assuming 30.44 days/month. With a full year measured, it serves as a cross-check; the measured profile above replaces the assumed factors for describing this site.

### Environmental
- Avoided CO₂ is computed as self-consumed kWh × grid factor, not gross PV × grid factor. This is conservative, since exported kWh also displace fossil generation.
- Carbon equivalents use fixed values: 22 kg CO₂/tree/year, 0.21 kg CO₂/km.

## Appendix

### Best and Worst Days

**Best day: 2026-03-19.** PV: 30.0 kWh, Load: 25.5 kWh, Import: 1.4 kWh, Export: 6.4 kWh. Ordinary day. Peak dry-season generation against a modest load, with the battery reaching 100% and carrying the evening almost unaided. Self-sufficiency: 95%.

**Worst day: 2026-08-29.** PV: 1.4 kWh, Load: 21.4 kWh, Import: 20.0 kWh, Export: 0 kWh. Ordinary day. The deepest point of the August monsoon; the array produced almost nothing, the battery never rose above 23% SOC, and effectively the entire day ran on grid import. Self-sufficiency: 6%.

### Capacity Factor

| Month | Avg Daily kWh | Peak Sun Hours | Capacity Factor | Grid Dependence |
|---|---|---|---|---|
| Dec 2025 | 16.5 | 2.5 | 10.5% | 46% |
| Jan 2026 | 16.7 | 2.6 | 10.7% | 40% |
| Feb 2026 | 23.6 | 3.6 | 15.1% | 27% |
| Mar 2026 | 27.2 | 4.2 | 17.4% | 23% |
| Apr 2026 | 27.6 | 4.3 | 17.7% | 32% |
| May 2026 | 27.8 | 4.3 | 17.8% | 30% |
| Jun 2026 | 23.4 | 3.6 | 15.0% | 40% |
| Jul 2026 | 25.4 | 3.9 | 16.3% | 34% |
| Aug 2026 | 15.8 | 2.4 | 10.1% | 48% |
| Sep 2026 | 21.7 | 3.3 | 13.9% | 42% |
| Oct 2026 | 22.0 | 3.4 | 14.1% | 47% |
| Nov 2026 | 20.7 | 3.2 | 13.3% | 38% |

### Next Steps

- Check the inverter logs for 2026-11-30 if that day was not heavily overcast
- Meter the overnight load floor over one week per Recommendation 1, starting with air-conditioner settings and run times
- Keep charging sessions inside 09:00–15:00 per Recommendation 2; the Nov 10 06:00 and Nov 2 16:00 sessions are the ones to move
- Re-run this analysis after December; December 2026 is the first month with a year-ago comparison (16.5 kWh/day, 54.3% self-sufficiency)
- Continue tracking the tariff: the import rate is now ₱17.58 and the export credit ₱10.58 (~60% of import)
- Record notable weather or occupancy events in `data/month_notes.md` as they happen

### Disclaimer

This report was generated by an AI model. While the numerical computations are performed by a deterministic script (`analyze.py`), the narrative interpretation, recommendations, and contextual inferences (seasonal factors, grid emission factors, sizing assessments) are AI-generated and may contain inaccuracies. The without-battery ROI, the measured-year repricing, the SOC-adjusted battery efficiency and the overnight floor figures are computed outside that script and carry the extra assumptions noted in the methodology. Verify critical findings, especially financial estimates and equipment diagnostics, against your own records, manufacturer specifications, or a qualified solar professional before making decisions based on this report.

### Data Sources

- [`data/solar_hourly_2025-12.csv`](/solar-report/data/solar_hourly_2025-12.csv) — 31 days
- [`data/solar_hourly_2026-01.csv`](/solar-report/data/solar_hourly_2026-01.csv) — 31 days
- [`data/solar_hourly_2026-02.csv`](/solar-report/data/solar_hourly_2026-02.csv) — 28 days
- [`data/solar_hourly_2026-03.csv`](/solar-report/data/solar_hourly_2026-03.csv) — 30 days
- [`data/solar_hourly_2026-04.csv`](/solar-report/data/solar_hourly_2026-04.csv) — 30 days
- [`data/solar_hourly_2026-05.csv`](/solar-report/data/solar_hourly_2026-05.csv) — 31 days
- [`data/solar_hourly_2026-06.csv`](/solar-report/data/solar_hourly_2026-06.csv) — 30 days
- [`data/solar_hourly_2026-07.csv`](/solar-report/data/solar_hourly_2026-07.csv) — 31 days
- [`data/solar_hourly_2026-08.csv`](/solar-report/data/solar_hourly_2026-08.csv) — 31 days
- [`data/solar_hourly_2026-09.csv`](/solar-report/data/solar_hourly_2026-09.csv) — 30 days
- [`data/solar_hourly_2026-10.csv`](/solar-report/data/solar_hourly_2026-10.csv) — 31 days
- [`data/solar_hourly_2026-11.csv`](/solar-report/data/solar_hourly_2026-11.csv) — 30 days
- `data/month_notes.md` — monthly context, including the August monsoon and November's low-generation days
