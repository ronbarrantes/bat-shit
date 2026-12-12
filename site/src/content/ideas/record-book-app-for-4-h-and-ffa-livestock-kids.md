---
title: "Record book app for 4-H and FFA livestock kids"
oneLiner: "A phone app where kids raising a show pig or steer log feed, weights and costs in the barn, then print their county's exact 4-H record book at the end of the year; parents pay about $15 to $30 a season or counties buy a license."
kind: proven-new-angle
form: software
whoPays: [consumers, government-nonprofit]
patterns: [lightweight-pro-tool, hobby-to-tool]
teamSize: solo
coding: some
skills: [design, domain-expertise]
startupCost: under-1k
timeCommitment: nights-weekends
timeToFirstDollar: months
tags: [agriculture, 4-h, ffa, livestock, kids, rural, record-keeping, save-time]
scores: { opportunity: 2, proof: 3, ease: 4, crazy: 1 }
status: researched
author: duet
submittedBy: ""
added: 2026-12-12
updated: 2026-12-12
sources:
  - https://theaet.com/signup
  - https://www.ffa.org/press-releases/national-ffa-announces-new-membership-numbers/
  - https://extension.illinois.edu/sites/default/files/livestock_record_book_instruction_guide_f.pdf
  - https://www.uvm.edu/d10-files/documents/2026-11/4-h-livestock-record-book-revison-for-2025.pdf
  - https://apps.nmsu.edu/4h-livestock-record.html
  - https://apps.apple.com/us/app/4-h-livestock-record/id898568078
  - https://www.farmkeep.com/features/4h-project-app
  - https://training.reeis.usda.gov/reports-and-documents/4-h-reports/overview.html
---

## The idea

Kids who raise a lamb, goat, pig or steer for the county fair must keep a record book: every bag of feed, every weigh-in, every vet bill. Today most of them scribble on paper in the barn and retype it into a county PDF form in August; this app lets them log it on a phone and prints the county's own form when they're done.

The money: parents pay about $15 to $30 per season, or a county extension office pays a few hundred dollars a year for all its members. Revenue is seasonal and will take months to build.

## Why now

The free tools are getting old. The 4-H Livestock Record app from New Mexico State, offered through National 4-H Council, was [last updated in July 2020](https://apps.apple.com/us/app/4-h-livestock-record/id898568078), and its own page still talks about [updating for iOS 11](https://apps.nmsu.edu/4h-livestock-record.html).

Meanwhile record books keep asking for more. Vermont's 2024 revision is a [multi-page fillable form](https://www.uvm.edu/d10-files/documents/2026-11/4-h-livestock-record-book-revison-for-2025.pdf) covering goals, a health chart, monthly feed costs, work hours and profit or loss.

## Proof and signals

- **The FFA side already pays for software.** AET, the record system most FFA chapters use, charges schools [$210 to $2,900 a year](https://theaet.com/signup) depending on student count. It is not sold to individual students.
- **FFA is at a record size.** National FFA reported [1,053,847 members in 9,591 chapters](https://www.ffa.org/press-releases/national-ffa-announces-new-membership-numbers/) for 2025 to 2026, led by Texas, California, Georgia, Florida and North Carolina.
- **4-H is run county by county.** USDA says 4-H programs run in [3,150 counties](https://training.reeis.usda.gov/reports-and-documents/4-h-reports/overview.html), and forms differ by state and often by county.
- **Clear complaints about the free app.** It has 3.9 stars from 54 ratings. Reviewers most often ask for [records that sync across phones and computers](https://apps.apple.com/us/app/4-h-livestock-record/id898568078), and also want average daily gain math, cleaner per-animal reports and a way to mark animals as sold.
- **The math is required.** Illinois asks for at least two weigh-ins, [average daily gain (pounds gained divided by days on feed)](https://extension.illinois.edu/sites/default/files/livestock_record_book_instruction_guide_f.pdf), feed even when parents paid for it, and parent signatures, due by September 15.

## Who it serves

Kids from about age 8 to 18 in 4-H livestock projects and FFA animal projects. Parents usually pay and do much of the nagging.

County 4-H educators and fair boards also feel the pain. They collect and judge hundreds of handwritten books every fall.

How many: FFA alone has over a million members. We could not find a national count of 4-H livestock members, so treat the 4-H market size as unconfirmed.

## What already exists

- **AET (the incumbent for FFA).** Deep and school-paid, but built for ag teachers and grading, and not sold to families.
- **The free 4-H Livestock Record app.** iPhone and iPad only, no sync, last updated in 2020.
- **FarmKeep.** A farm record app with a [4-H project feature](https://www.farmkeep.com/features/4h-project-app), a free plan and paid upgrades. It exports data for record books but does not say it fills state or county forms.
- **Paper and the county PDF**, which is what most families fall back on.

The slice: 4-H families whose county wants its own form. The product wins if the exported PDF looks exactly like the one the judge expects.

## How it makes money

- Family plan: about $15 to $30 per season, covering all of one family's kids and animals. This is a rough estimate.
- County or club license: a few hundred dollars a year, so every member gets it free. The county gets a dashboard of who is behind.
- Later, sponsorships from feed stores or farm supply chains. The old free app was [sponsored by Tractor Supply Company](https://apps.nmsu.edu/4h-livestock-record.html), which shows the model exists.

## Smallest test

Pick one county. Rebuild its record book as a phone form that fills its PDF, using a no-code app builder.

Offer it to 20 families at the spring weigh-in for $10. If most are still logging in July, and the 4-H educator accepts the printout, you have something.

## First 100 customers

- **Spring weigh-in days**, when every market animal family shows up at the fairgrounds.
- **4-H club leaders and FFA advisors**, who can tell a whole club about it in one meeting.
- **County extension 4-H educators**, who choose and publish the forms.
- **Show-family Facebook groups** and feed store bulletin boards.

## Execution plan

1. Collect record book forms from 10 counties in one or two states and list what they share.
2. Build the logging app around the shared core (animals, feed, weights, costs, income, hours) with offline use, since barns have weak signal.
3. Add a form "template" for each county. That template library is the real product.
4. Run the weigh-in test, then pitch county educators with real usage numbers.
5. Expand state by state, starting where livestock shows are biggest.

## Risks and open questions

- **Small and seasonal.** A family pays once a year, and many will stick with paper. This may stay a side business.
- **Kids' privacy.** Many users are children, so privacy rules for children's apps likely apply. Get legal advice and make parents the account holders.
- **Will judges accept it?** Some counties may insist on handwriting or their own fillable PDF. We could not confirm how many accept printouts.
- **AET and FFA.** AET is entrenched with schools. We could not confirm whether it accepts imports from other apps.
- **Free competition.** National 4-H or a farm supply sponsor could refresh the free app.

## Scores

- **Opportunity: 2.** A real yearly chore for many families, but each pays little and only once a season.
- **Proof: 3.** Schools pay for AET and families complain about the free app, but we found no strong proof that 4-H parents pay.
- **Ease: 4.** One county's form in a no-code builder can be tested this spring for very little money.
- **Crazy: 1.** A record-keeping app for show animals is about as down-to-earth as software gets.
