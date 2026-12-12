# Ideas

## Born from yak shaving

### Side-Quest Parking Lot

**One-liner:** An assistant that notices you're four layers deep in a rabbit hole and offers to park the side quest so you can get back to what you started.
**Why it might work:** ADHD brains (and most developers) lose whole days to yak shaving. Proactive assistants exist, but none are built around working memory.
**Why it's bat-shit:** It's software whose main job is interrupting you, and people hate being interrupted.
**Smallest test:** A Claude Code or terminal hook that logs what you're working on every 20 minutes and pings you when the topic has drifted three times from where you started. Use it on yourself for a week.
**Crazy / Could-be-good:** 🦇🦇 / ⭐⭐⭐⭐

### Yak Shave Replay

**One-liner:** Records your rabbit hole (commands, searches, chats) and turns it into a blog post or tutorial automatically.
**Why it might work:** Every yak shave is a tutorial someone else needs. Writing it up afterwards is the part nobody does.
**Why it's bat-shit:** Publishing your chaotic Saturday morning as content.
**Smallest test:** Feed one real session transcript (like the GBrain → Convex spiral) to a model and see if the post is good enough to publish.
**Crazy / Could-be-good:** 🦇🦇 / ⭐⭐⭐

## The agent-fleet era

### Agent Air Traffic Control

**One-liner:** One dashboard for a personal fleet of agents: who owns which lane, what each is doing, and what each one costs.
**Why it might work:** People are running Hermes, OpenClaw, Claude Code, Codex, and Duet at the same time with no shared view, and overlap causes double emails and surprise bills.
**Why it's bat-shit:** It's a control tower for maybe a few thousand nerds right now.
**Smallest test:** A single page that reads your agents' logs and API usage and shows today's activity and spend. Build it for your own fleet first.
**Crazy / Could-be-good:** 🦇🦇 / ⭐⭐⭐⭐

### Free-Tier Sommelier

**One-liner:** Routes every AI task to the cheapest model that's good enough, across all the free tiers and subscriptions you already have, and tracks when each limit resets.
**Why it might work:** Free Luna for briefings, Haiku for routing, subscription for heavy work. People do this by hand today, badly.
**Why it's bat-shit:** The business model is helping people pay less for things, and the providers can change the rules overnight.
**Smallest test:** A config file and a tiny proxy for your own Argus that picks a model by task type and logs the savings.
**Crazy / Could-be-good:** 🦇🦇🦇 / ⭐⭐⭐

### Side-Project Life Support

**One-liner:** Watches all your side projects for slow deaths: paused databases, expiring domains, dying TLS certs, free tiers changing, API keys with auto-recharge quietly running.
**Why it might work:** Supabase pausing, Neon cold starts, a forgotten OpenAI key: everyone with 50 repos has been bitten.
**Why it's bat-shit:** Keep-alive pingers already exist; this is "what if the pinger also had anxiety about everything else."
**Smallest test:** A script that scans your GitHub repos for env files and configs, lists every external service they touch, and checks each one's status.
**Crazy / Could-be-good:** 🦇 / ⭐⭐⭐

### Old Laptop Agent Farm

**One-liner:** Turn old laptops into a home cluster of always-on agent workers, with lid-close, sleep, and job queues handled for you.
**Why it might work:** A $5 VPS can't code; a dusty laptop with 16 GB of RAM can. Lots of people have one in a drawer.
**Why it's bat-shit:** A data center made of e-waste in your closet.
**Smallest test:** A one-command installer for an Arch or Ubuntu laptop that sets up logind, tmux or systemd, and a job folder Argus can drop tasks into.
**Crazy / Could-be-good:** 🦇🦇🦇 / ⭐⭐⭐

### Model Release Radar

**One-liner:** A briefing that tells you when a model release actually matters to your setup, not just that it happened.
**Why it might work:** New models drop weekly. Nobody needs the news; they need "this one is cheaper for what Argus does, here's the config change."
**Why it's bat-shit:** It's a newsletter that reads your config files.
**Smallest test:** A scheduled Argus job that checks the Anthropic, OpenAI, and Google news pages and compares any new release against your current model list.
**Crazy / Could-be-good:** 🦇 / ⭐⭐⭐

## Main Street meets AI

### Agent-Readable Main Street

**One-liner:** Make local businesses readable and bookable by AI agents: hours, menus, prices, and booking in a format agents can use.
**Why it might work:** As Duet, Dots, and Muse start booking things for people, a business agents can't understand becomes invisible, just like businesses without websites did in 2005.
**Why it's bat-shit:** Selling small businesses on customers that are robots.
**Smallest test:** Pick 10 Lake Norman businesses, make each an agent-friendly page, and see if an assistant can book with them end to end.
**Crazy / Could-be-good:** 🦇🦇🦇 / ⭐⭐⭐⭐⭐

### Bookkeeper Chase-Bot

**One-liner:** Texts small-business clients to chase missing receipts and documents, accepts photos, and files them where the bookkeeper wants.
**Why it might work:** Chasing clients for paperwork is the most hated part of bookkeeping, and it's the first rung of your bookkeeper → accountant → CPA ladder.
**Why it's bat-shit:** A bot whose whole personality is polite nagging.
**Smallest test:** Ask three bookkeepers how many hours a month they spend chasing documents. If the answer is "a lot," run it by hand for one of them for a month.
**Crazy / Could-be-good:** 🦇 / ⭐⭐⭐⭐⭐

### Tax-Season Surge Agents

**One-liner:** Rent AI agents to CPA firms for February to April only, set up and torn down by you.
**Why it might work:** Accounting firms hire temp staff for the crunch every year. Agents don't need desks or training.
**Why it's bat-shit:** Seasonal staffing agency where none of the staff exist.
**Smallest test:** Pitch one small firm a fixed-price "tax season assistant" for intake and document sorting, and see if they bite.
**Crazy / Could-be-good:** 🦇🦇 / ⭐⭐⭐⭐

### Ghost Office Manager

**One-liner:** A fixed-monthly AI-plus-human office manager for 1–5 person firms that have no admin staff.
**Why it might work:** Small firms with no IT person are scared of the setup, not the idea. They'd pay to never think about it.
**Why it's bat-shit:** You are the human part, and you can only clone yourself so many times.
**Smallest test:** Do it for one business for a month at a friend price and track hours spent.
**Crazy / Could-be-good:** 🦇 / ⭐⭐⭐⭐

### Contractor Voice-to-Estimate

**One-liner:** A contractor talks through the job on site and gets back an estimate, a materials list, and an invoice draft.
**Why it might work:** Trades hate office work and are never at a desk. Voice models like Gemini Live now sound natural enough for it.
**Why it's bat-shit:** Selling AI to people who mostly want you to leave them alone.
**Smallest test:** Record three real walkthroughs with a handyman friend and see if the generated estimates are close to what they'd write.
**Crazy / Could-be-good:** 🦇🦇 / ⭐⭐⭐⭐

### Permit Whisperer

**One-liner:** Tracks building permit statuses across every municipality a builder works in and pings them when something moves or stalls.
**Why it might work:** Every town has its own portal, and builders lose days checking them. Permitting services already show up in your local research.
**Why it's bat-shit:** Scraping a dozen government websites built in 2009.
**Smallest test:** Pick two towns, track five real permits for a builder by hand for two weeks, and see if they'd pay to have it done for them.
**Crazy / Could-be-good:** 🦇🦇 / ⭐⭐⭐

### Chamber Matchmaker

**One-liner:** An AI that reads a chamber of commerce's member directory and introduces members who should be referring work to each other.
**Why it might work:** Chambers sell membership on networking but mostly run mixers. Referrals are what members actually want.
**Why it's bat-shit:** Automating the one thing chambers exist to do in person.
**Smallest test:** Use a public chamber directory, make 10 "you two should talk" pairings, and see if the chamber director thinks they're good.
**Crazy / Could-be-good:** 🦇🦇 / ⭐⭐⭐

## Truly unhinged

### Reverse Upwork

**One-liner:** Small businesses post admin tasks; AI agents bid and do them; a human checks the work before it's delivered.
**Why it might work:** Tons of small tasks on Upwork are agent-sized now.
**Why it's bat-shit:** A freelance marketplace where the freelancers are robots and you're the QA department.
**Smallest test:** Take five small real Upwork-style tasks, do them with agents, and time how long the human check takes.
**Crazy / Could-be-good:** 🦇🦇🦇🦇 / ⭐⭐⭐

### Agent Accountability Duets

**One-liner:** Your agent and a stranger's agent check in with each other daily to keep both of you on track with your goals.
**Why it might work:** Accountability partners work, but humans flake. Agents don't.
**Why it's bat-shit:** Two AIs gossiping about whether you went to the gym.
**Smallest test:** Pair Argus with a friend's agent over a shared Discord channel for two weeks.
**Crazy / Could-be-good:** 🦇🦇🦇🦇🦇 / ⭐⭐
