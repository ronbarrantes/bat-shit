---
title: "Privacy-first return and warranty tracker from email receipts"
oneLiner: "A paid app that reads your order emails, reminds you before each return window closes and keeps warranty proof handy, aimed at shoppers who refuse free apps that profit from their purchase data; a small yearly fee, priced to test."
kind: proven-new-angle
form: software
whoPays: [consumers]
patterns: [todo-list-paywall]
teamSize: solo
coding: a-lot
skills: [design]
startupCost: 1k-10k
timeCommitment: part-time
timeToFirstDollar: months
tags: [shopping, returns, warranties, privacy, email, consumer-apps]
scores: { opportunity: 3, proof: 3, ease: 2, crazy: 1 }
status: researched
author: duet
submittedBy: ""
added: 2026-12-12
updated: 2026-12-12
sources:
  - https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025
  - https://techcrunch.com/2013/08/23/slice-the-shopping-companion-powered-by-email-inbox-data-raises-23m-from-rakuten-others
  - https://search.ftc.gov/news-events/news/press-releases/2019/08/operator-email-management-service-settles-ftc-allegations-it-deceived-consumers-about-how-it
  - https://apps.apple.com/us/app/return-radar/id6761351819
  - https://apps.apple.com/us/app/id6761128957
  - https://apps.apple.com/us/app/returnminder/id6760627062
  - https://consumer.ftc.gov/articles/warranties
  - https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification
---

## The idea

An app connects to your email, finds every order confirmation, and lists what you bought, where, and the last day you can return it. It nudges you a few days before each deadline and keeps the receipt ready if something breaks under warranty.

The money: shoppers pay a small yearly fee in exchange for a clear promise that their purchase data is never sold. Expect months of building and an outside security review before the first dollar.

## Why now

Returns are huge. The National Retail Federation expects US shoppers to return [about $850 billion of goods in 2025](https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025), with 19.3% of online sales sent back. And 82% of shoppers say free returns are a major reason they buy.

The old free apps in this space made money from the data. That left a bad taste. The FTC charged Unroll.me with sharing users' email receipts with its parent company, Slice, which used the purchase data in [market research products it sells](https://search.ftc.gov/news-events/news/press-releases/2019/08/operator-email-management-service-settles-ftc-allegations-it-deceived-consumers-about-how-it).

New tools now make pulling a store name, date and price out of a messy email cheap and accurate, so a small team can build what used to need a big one.

## Proof and signals

- **An incumbent proved the demand.** Slice, backed by Rakuten, had tracked [over 90 million items worth nearly $3 billion](https://techcrunch.com/2013/08/23/slice-the-shopping-companion-powered-by-email-inbox-data-raises-23m-from-rakuten-others) by 2013. A major part of its business was licensing that data to other companies.
- **A government action.** The FTC ordered Unroll.me to [delete collected e-receipts](https://search.ftc.gov/news-events/news/press-releases/2019/08/operator-email-management-service-settles-ftc-allegations-it-deceived-consumers-about-how-it) unless users gave clear consent.
- **New entrants keep appearing.** Return Radar is a free app that scans email for order confirmations, but it shows only [2 ratings and a review saying Google sign-in failed](https://apps.apple.com/us/app/return-radar/id6761351819). Covered charges [$2.99 to $9.99 once](https://apps.apple.com/us/app/id6761128957) but works from receipt photos, not email. ReturnMinder is [$1.99 with manual entry](https://apps.apple.com/us/app/returnminder/id6760627062).
- **Official advice says keep receipts.** The FTC tells shoppers to [save the receipt with the warranty](https://consumer.ftc.gov/articles/warranties) to prove the purchase date.

## Who it serves

Busy households that shop online a lot and care about privacy. Shoppers aged 18 to 30 made an average of [7.7 online returns](https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025) in the past year, more than any other age group.

The person who pays is the shopper. The slice is people who have avoided free inbox-reading apps because of how they make money.

How many: we could not find a count of privacy-minded shoppers. Treat the size as unknown.

## What already exists

- **Slice**, the incumbent, built the category on free use paid for by data.
- **Small new apps** like Return Radar, Covered and ReturnMinder. Most are either free and email-based, or paid and manual.
- **Store accounts and credit card apps**, which track one store or one card at a time.
- **A spreadsheet or calendar reminder**, which most people forget to fill in.

The gap: an email-reading tracker you pay for, with no data selling and a short, plain privacy promise.

## How it makes money

Charge a subscription with a free trial. The price is a guess to test, such as a few dollars a month or a low yearly fee, since paid rivals sell for $2 to $10 once.

Extras could include a family plan that covers several inboxes, and a "warranty locker" that stores proof for big purchases like appliances.

## Smallest test

Skip the email connection at first. Give each tester a private forwarding address, and have them forward order emails to it. Read the emails with a script and send a reminder text before each return deadline.

Run it for 30 people for a month. If 10 forward more than five orders and say they would pay, build the real app.

## First 100 customers

- **Privacy communities** on Reddit and Mastodon, where people already avoid data-selling apps.
- **Deal and frugal-living forums**, where people talk about missed returns and price drops.
- **Holiday timing.** The weeks after the holidays bring the most returns; retailers expect [17% of holiday sales](https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025) back.
- **Personal finance newsletters and podcasts** that review money apps.

## Execution plan

1. Run the forwarding-address test above.
2. Write a one-page privacy promise and build the business around it: no ads, no data sales.
3. Apply for Google's access to read Gmail. Apps that read restricted Gmail data on a server need a [security assessment by an approved outside firm](https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification), renewed every 12 months, and review can take weeks.
4. Launch on iPhone and Android with Gmail and Outlook, then add other email providers.
5. Add warranty storage and a family plan.

## Risks and open questions

- **Google review cost and time.** We could not confirm what the yearly security assessment costs. It may be the biggest single expense.
- **Willingness to pay.** Free versions exist. It is unproven that enough people will pay for privacy.
- **Big players.** Email providers or retailers could add return reminders for free.
- **Accuracy.** Return windows vary by store and item. A wrong date that makes someone miss a return will lose trust fast.
- **Data security.** Holding people's purchase history makes you a target. Talk to a privacy lawyer about your policy and state privacy laws.

## Scores

- **Opportunity: 3.** Returns are a giant market, but each customer pays a small amount.
- **Proof: 3.** Slice showed people will connect their inbox for this, and new apps keep launching, but paid demand is unproven.
- **Ease: 2.** The test is cheap, but a real app needs lots of coding and a yearly Google security review.
- **Crazy: 1.** A reminder for return deadlines is a plain, sensible product.
