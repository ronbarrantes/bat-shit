---
title: "Baby gear recall alerts for what you own"
oneLiner: "Parents snap a photo of each crib, stroller, car seat and bouncer they own (new or secondhand), and get a text if that exact model is recalled, for a few dollars a month or free through a sponsor."
kind: brand-new
form: software
whoPays: [consumers, small-businesses]
patterns: [chase-list]
teamSize: solo
coding: some
skills: [design, marketing]
startupCost: 1k-10k
timeCommitment: nights-weekends
timeToFirstDollar: months
tags: [parents, babies, product-safety, recalls, secondhand, lower-risk]
scores: { opportunity: 3, proof: 3, ease: 4, crazy: 1 }
status: researched
author: duet
submittedBy: ""
added: 2026-12-12
updated: 2026-12-12
sources:
  - https://www.cpsc.gov/s3fs-public/February_2016_Report_to_Congress_Pursuant_to_Section_104d_Recall_Notification_Effectiveness-FINAL.pdf
  - https://kidsindanger.org/2024/09/new-kid-reports-show-urgent-improvements-needed-in-the-childrens-product-recall-process
  - https://www.cpsc.gov/Newsroom/News-Releases/2010/CPSC-Approves-Final-Rule-on-Registration-Requirements-For-Durable-Infant-or-Toddler-Products
  - https://www.cpsc.gov/About-CPSC/Chairman/Alexander-Hoehn-Saric/Letter/Letter-to-Meta-CEO-Zuckerberg-from-CPSC-Commissioners
  - https://catalog.data.gov/dataset/recalls-api
  - https://www.cdc.gov/nchs/products/databriefs/db571.htm
  - https://www.babylist.com/hello-baby/how-to-check-for-baby-product-recalls
  - https://tinybeans.com/whystle-app-recalls-product-alerts/
  - https://www.gao.gov/products/GAO-21-56
---

## The idea

Parents build a list of the baby gear in their home by snapping a photo of each product's label (brand, model number and date). The app checks that list against government recall data every day and sends a text the moment one of their items is recalled, with the fix or refund steps.

The money: parents might pay $3 to $5 a month, or the service is free and paid for by baby stores, resale shops or daycares that want to offer it. Expect months, not weeks, to first dollar.

## Why now

Phone cameras and AI tools can now read a product label from a photo, so parents don't have to type model numbers. The Consumer Product Safety Commission (CPSC) publishes its recall database through a [free, public-domain recalls API](https://catalog.data.gov/dataset/recalls-api) (a data feed that apps can read).

Secondhand baby gear is common, and those buyers never get a registration card. The CPSC told Meta it was asking for [about 1,000 takedowns a month of one recalled infant lounger](https://www.cpsc.gov/About-CPSC/Chairman/Alexander-Hoehn-Saric/Letter/Letter-to-Meta-CEO-Zuckerberg-from-CPSC-Commissioners) on Facebook Marketplace, a product linked to ten deaths.

## Proof and signals

- **Recalls mostly miss parents.** The nonprofit Kids In Danger found [only 22% of recalled children's products in consumers' hands were successfully recalled](https://kidsindanger.org/2024/09/new-kid-reports-show-urgent-improvements-needed-in-the-childrens-product-recall-process). It recommends recall alerts by text, email and social media.
- **Registration cards rarely come back.** A CPSC report to Congress found [an average of 13% of buyers registered](https://www.cpsc.gov/s3fs-public/February_2016_Report_to_Congress_Pursuant_to_Section_104d_Recall_Notification_Effectiveness-FINAL.pdf) in recalls where products came with cards, ranging from 1% to 45%.
- **Even fixed recalls reach few.** The same report found firms in 21 recalls had about 33% of products returned or repaired on average.
- **Federal auditors flagged it.** The Government Accountability Office reviewed [how CPSC measures recall success](https://www.gao.gov/products/GAO-21-56) and noted people often throw away cheap recalled products instead of claiming a remedy.
- **The law already lists the products.** Since 2010, CPSC requires registration cards on [18 kinds of infant and toddler gear](https://www.cpsc.gov/Newsroom/News-Releases/2010/CPSC-Approves-Final-Rule-on-Registration-Requirements-For-Durable-Infant-or-Toddler-Products), including cribs, high chairs, strollers, play yards, swings, bassinets and baby carriers.
- **People pay for related apps.** Whystle, a safety and recall alert app for parents, [charged $2 to $5.99 a month in 2020](https://tinybeans.com/whystle-app-recalls-product-alerts/). We could not confirm it is still running.

## Who it serves

New and expecting parents, grandparents who keep a second crib or high chair, and anyone who bought gear secondhand. The U.S. had [about 3.6 million births in 2025](https://www.cdc.gov/nchs/products/databriefs/db571.htm), so millions of homes add baby gear every year.

Possible business buyers: consignment and resale shops (a list check before they sell), home daycares, and baby stores that want a reason for parents to come back.

## What already exists

- **Government email lists.** CPSC and FDA send recall emails, but for every recall, not the items you own.
- **Product registration.** It works only for the first buyer and only if they mail the card or fill the form, per the 13% figure above.
- **Babylist.** Its recall guide points parents to [CPSC searches, brand sites, registration and a weekly newsletter](https://www.babylist.com/hello-baby/how-to-check-for-baby-product-recalls). It does not describe automatic alerts for registry items.

The gap: one list of what is actually in your home, matched to recalls, with no typing and no card to mail.

## How it makes money

- **Parents:** $3 a month or $25 a year after a free first item or two.
- **Sponsors:** a baby store or resale shop pays perhaps $200 to $500 a month to offer it free to its customers, with its name on the alerts.
- **Resale shops:** a per-scan fee to check an item before listing it.

All prices are guesses to test. Rough estimate: 5,000 paying parents at $25 a year is $125,000 a year.

## Smallest test

Skip the app at first. Run a text-message sign-up where parents send photos of their gear labels, and enter the items in a spreadsheet by hand.

Check the CPSC recall list weekly and text anyone affected. Ask after two weeks whether they would pay $25 a year. Fifty sign-ups and ten yes answers is a good start.

## First 100 customers

- **Baby showers and registry season.** Parent Facebook groups and local "buy nothing" groups, where secondhand gear trades hands.
- **Consignment and kids' resale shops.** Offer a free check of their inventory.
- **Childbirth classes and hospital parenting classes.**
- **Home daycare provider groups**, since they own a lot of cribs and play yards.

## Execution plan

1. Run the manual text test above for one month.
2. Connect to the CPSC recall data feed and build a simple matching tool.
3. Add photo label reading so parents can add an item in seconds.
4. Pitch two resale shops and one baby store on a sponsored version.
5. Add car seats, which are recalled through a different agency (the National Highway Traffic Safety Administration), once the core works.

## Risks and open questions

- **Matching errors.** A missed match could leave a parent thinking a product is safe. The app must say clearly it is a helper, not a guarantee.
- **Parents may not pay.** Free government emails exist, and parents already juggle many apps.
- **Big players could copy it.** A registry site or retailer could add the same alert to what parents bought from them.
- **Data quality.** Recall notices list model numbers and dates in different formats. We could not confirm how complete the API's model data is, and the Data.gov listing was last updated in 2021.
- **Old registration numbers.** The 13% figure is from a 2016 report. We found no newer national rate.

## Scores

- **Opportunity: 3.** The safety problem is serious, but each household pays little.
- **Proof: 3.** Government and nonprofit data show recalls miss most parents, though paid demand is unproven.
- **Ease: 4.** A manual version runs on texts and a spreadsheet, and the recall data is free.
- **Crazy: 1.** It is a reminder service for something parents already worry about.
