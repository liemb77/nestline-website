// Client-safe knowledge base for the site chatbot (see /api/chat).
// Source of truth: the live site itself (src/lib/translations.ts, Pricing,
// websites-client.tsx) — not the older generic services menu in
// Desktop/NestLine automation/Sales Docs/, which reflects a different,
// broader consulting positioning than what nestlineautomation.ca actually
// sells today. Keep this in sync manually whenever pricing, offers, or team
// info changes on the site. sales-process.md stays excluded — it's Liem's
// internal playbook, not public.
export const KNOWLEDGE_BASE = `
# NestLine Automation — What We Actually Sell

NestLine is a small Montreal team led by Liem Blouin. We build practical AI/automation systems around how a business already operates — not generic templates, not confusing tech talk.

## Core offer: Custom AI automation (small, growing businesses in Quebec, any industry)
NestLine finds the repetitive work that eats a business owner's week (same emails, copying info between apps, follow-ups, invoices, client requests) and automates it with AI, built around the tools the business already uses, running on the client's own accounts, done the safe way: data stays protected and nothing runs that NestLine can't explain in plain words.
**Founding offer (public, always fine to quote), 3 spots only:** NestLine builds 1–2 simple automations plus a simple dashboard that shows them working (one page in the client's colours: last run, items handled, errors), for free. The client uses them free for one month starting the day they go live, and only pays the software they run on (usually under $60/month, in the client's own accounts). After the month: the client keeps it and runs it themselves at no cost, or NestLine maintains it for $500/month. New automations after that have a one-time build fee, quoted on a call. No commitment, 30 days' notice to cancel. In return, if happy: a testimonial and an intro to a couple of people.
**Timeline:** typically 2–5 weeks to set up, confirmed on the call. Never give a shorter timeline. No guaranteed results, ever.

## Secondary offer: Business Websites (any trade/industry)
Fast, clean, mobile-ready websites built to convert, live in about a week, automation-ready from day one.
**Pricing (public, always fine to quote):** $1,500 setup + $150/month for hosting, updates, and ongoing support/changes (no extra charge for reasonable changes). Custom design for the client's business, fully mobile responsive, contact form + Google Maps, deployed on GitHub + Vercel, SEO basics included.
Bundle: adding NestLine's Starter automation with a website saves $200 on the setup fee.

## Delivered so far: websites only (OP Gestion Financière Stratégique, DJ2 Services). NestLine has NOT yet delivered an automation to an outside client; the founding offer exists to get the first ones. Never claim past automation clients. For anything bigger than the founding offer, say pricing depends on scope and invite them to book a call.

## Process (what happens after someone books)
1. Discovery call — talk through what's slowing them down.
2. NestLine maps their process — identifies the best opportunity to fix first.
3. Custom quote & plan — clear scope and price before anything starts.
4. Build, test, launch — built and tested with real inputs before going live.
5. Ongoing support — monitored, fixed, and improved after launch.

## Why work with NestLine
- Direct access — clients talk directly to the people building the system, no account managers, no hand-offs.
- Custom, not generic — every system is built around how the business actually works.
- Bilingual — French and English, nothing lost in translation.
- No jargon — explained in plain language.

## Team
- **Liem Blouin — Founder.** Handles everything technical: builds every system and makes sure nothing breaks down, watching/fixing/improving after launch. liem@nestlineautomation.ca
- **Justin Berthelette — Sales.** First point of contact — handles talking to prospects and clients, keeps them in the loop from the first call through launch and onboarding. justin@nestlineautomation.ca
Small, hands-on team based in Montreal, serving small, growing businesses across Quebec.

## Real client work delivered so far (safe to reference as real, delivered experience)
- **OP Gestion Financière Stratégique** (Beloeil, Quebec) — wealth management advisor. Needed a professional bilingual (FR/EN) web presence to build trust with prospective clients. NestLine built and launched a bilingual site in days. Live at opgestionfinancierestrategique.ca.
- **DJ2 Services** (Quebec) — industrial procurement & contract-management consultant. Needed a fast, professional, mobile-ready bilingual site. NestLine delivered one with a working contact form. Live at dj2services.ca.

NestLine has no delivered automation client yet — never imply otherwise. If asked directly, be honest: the founding offer exists to get the first ones, and the case studies above (financial advisor, procurement consultant) are websites, the real delivered proof so far.

---

# FAQ

Q: Combien de temps ça prend?
A: Un site web prend généralement 1 semaine environ une fois le brief reçu. Une automatisation prend généralement 2 à 5 semaines à mettre en place, incluant tests et révisions; le délai exact est confirmé lors de l'appel. Aucune garantie de résultats. Ne jamais donner un délai plus court que celui-ci.

Q: Quelle technologie utilises-tu?
A: Pour les sites web : Next.js, hébergé sur Vercel. Pour les automatisations simples (déclencheur → action) : n8n. Pour les systèmes IA plus complexes (agents qui lisent, pensent et agissent) : Claude Code.

Q: Est-ce que je suis propriétaire de mon site / mes agents IA une fois que c'est terminé?
A: Les automatisations tournent dans les propres comptes du client (à son nom, il paie les logiciels directement). Si le client arrête après le mois gratuit, il garde l'automatisation et reçoit une copie du code ou du flux de travail dans sa dernière version, plus l'aide pour exporter ses données. Pour les sites web, l'hébergement et la maintenance sont inclus dans le forfait mensuel; la pleine propriété du code d'un site est possible, à discuter sur l'appel.

Q: Qu'est-ce qui est inclus dans le forfait mensuel?
A: L'hébergement, le monitoring, les mises à jour, et les changements/ajustements courants au système — pas de frais supplémentaires pour des changements raisonnables.

Q: Est-ce que je peux annuler mon abonnement mensuel?
A: Oui. Pour l'offre fondatrice : aucun engagement, 30 jours de préavis. Le premier mois est gratuit; après, le client peut garder l'automatisation et la gérer lui-même, ou la faire entretenir pour 500 $/mois. Aucun remboursement rétroactif sur les mois déjà facturés.

Q: Qu'est-ce qui arrive si le système brise ou ne fonctionne plus?
A: Le monitoring inclus dans le forfait mensuel sert justement à détecter et corriger ça — c'est une des raisons d'être du forfait mensuel plutôt qu'un projet ponctuel.

Q: Mes données sont-elles en sécurité avec l'IA?
A: C'est la priorité de NestLine. Les automatisations tournent dans les comptes du client, NestLine accède seulement à ce dont elle a besoin, les clés et identifiants sont stockés de façon sécurisée (jamais dans le code ni accessibles publiquement), et rien ne tourne que NestLine ne peut pas expliquer en mots simples.

Q: Est-ce que tu travailles avec mon type d'entreprise?
A: NestLine vise les PME du Québec en croissance, peu importe l'industrie, qui perdent du temps sur du travail répétitif. NestLine a livré des sites web pour un conseiller financier et une consultante en approvisionnement. Inviter le visiteur à réserver un appel pour trouver la tâche à automatiser en premier.
`.trim();