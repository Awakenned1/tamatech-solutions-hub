export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  /** Markdown */
  body: string;
  category: string;
  tags: string[];
  cover: string | null;
  author: string;
  publishedAt: string; // ISO date
  seoTitle?: string | null;
  seoDescription?: string | null;
};

/** Seed articles, shown when the Supabase `posts` table is empty or unavailable. */
export const seedPosts: Post[] = [
  {
    slug: "where-ai-agents-help-small-business",
    title: "Where AI agents actually help a small business",
    excerpt:
      "Skip the hype. Start with one repetitive job, a clear boundary and a person who approves anything that matters.",
    category: "AI & Automation",
    tags: ["AI agents", "Automation", "SMEs"],
    cover: null,
    author: "TamaTech",
    publishedAt: "2026-12-13",
    body: `AI agents are software that can read, decide and act inside your tools. That makes them powerful, and it also makes it easy to start in the wrong place. The businesses getting real value from AI usually begin small and specific.

## Start with a job, not a technology

Look for work that is **frequent, repetitive and rules-based**, where the cost of a mistake is low or easy to catch. Good first candidates:

- **Answering common questions** from website visitors and passing qualified enquiries to your team
- **Turning emails into records**, such as creating a job, a lead or a support ticket from an incoming request
- **Extracting data from documents** like invoices, applications and order forms
- **Writing first drafts** of quotes, proposals or replies for a person to review
- **Summarising activity** into a daily or weekly report

If you can describe the task in a page of instructions and a handful of examples, an agent can probably help.

## Keep a person in control

AI is good at drafting and sorting, but it can be confidently wrong. Decide up front which steps need approval. A sensible rule: **anything binding, such as quotations, payments, contracts or messages to customers that commit you to something, is approved by a person.** The agent prepares; your team decides.

## Be careful with personal information

Under POPIA you remain responsible for personal information you process, including when an AI provider handles it for you. Practical steps:

- Send the model only the information the task needs
- Use providers whose terms cover how your data is stored and used
- Tell customers when they are talking to an AI assistant
- Keep records in systems you control, not only in chat logs

## Measure before you scale

Run a pilot on real examples. Track how often the agent gets it right, how much time it saves and where people step in. Once the numbers hold up, extend it to the next task.

## A simple way to begin

List the five tasks your team repeats most often each week. For each one, note how long it takes and what goes wrong. The one that is frequent, well-defined and low-risk is your first AI project.

*Want help finding that first task? Book a free AI discovery consultation and we'll work through it with you.*`,
  },
  {
    slug: "website-popia-checklist",
    title: "Your website and POPIA: a practical checklist",
    excerpt:
      "Contact forms, chat widgets and analytics all collect personal information. Here is what a South African business website should get right.",
    category: "Compliance",
    tags: ["POPIA", "Privacy", "Websites"],
    cover: null,
    author: "TamaTech",
    publishedAt: "2026-12-13",
    body: `The Protection of Personal Information Act (POPIA) applies to almost every business website in South Africa. If your site has a contact form, a chat widget, a newsletter sign-up or analytics, it processes personal information. This checklist covers the practical basics.

> This article is general information, not legal advice. For advice on your specific situation, speak to a qualified legal professional.

## 1. Know what you collect and why

Write down every place your website collects personal information: forms, bookings, chat, newsletter sign-ups, analytics and embedded tools. For each, note the purpose. POPIA expects information to be collected for a **specific, lawful purpose**, and only what is needed for it.

## 2. Publish a clear privacy notice

Your privacy notice should explain, in plain language:

- Who you are and how to contact you
- What information you collect and why
- Who you share it with, including service providers such as hosting, email and AI tools
- Whether information leaves South Africa
- How long you keep it
- How people can access, correct or delete their information, or object

## 3. Ask for consent where it is needed

Use an unticked checkbox to confirm people have read your privacy notice when they submit a form. **Direct marketing by email or SMS needs opt-in consent** from people who are not existing customers, so keep marketing consent separate from the enquiry itself.

## 4. Collect less

Every extra field is more information to protect. If you don't need an ID number or a home address to answer an enquiry, don't ask for it.

## 5. Secure it

Use HTTPS everywhere, keep your website software updated, restrict who can see submissions and use strong authentication for admin access. Store enquiries in a secure system rather than a shared inbox where possible.

## 6. Check your service providers

Your hosting, email, CRM and AI providers process information on your behalf. Make sure their terms are appropriate and that you know where the data is stored.

## 7. Register your Information Officer

Every responsible party has an Information Officer, usually the head of the business by default, who must be registered with the Information Regulator.

## 8. Plan for incidents

If personal information is compromised, POPIA requires you to notify the Information Regulator and affected people as soon as reasonably possible. Know who will do what before it happens.

## 9. Make requests easy

Give people a simple way to ask what you hold about them, or to have it corrected or deleted, and respond promptly.

*We build websites and forms with these controls built in. Get in touch if you'd like your current site reviewed.*`,
  },
  {
    slug: "questions-before-custom-software",
    title: "Six questions to answer before you commission custom software",
    excerpt:
      "Clear answers to these six questions will save you time, money and rework before a single line of code is written.",
    category: "Software",
    tags: ["Custom software", "Planning"],
    cover: null,
    author: "TamaTech",
    publishedAt: "2026-12-13",
    body: `Custom software can transform how a business runs, or become an expensive detour. The difference is usually decided before development starts. These six questions help you get it right.

## 1. What problem are we solving, and for whom?

Describe the problem in one or two sentences, without mentioning features. *"Our technicians lose an hour a day rewriting job cards"* is a problem. *"We need an app"* is not. Name the people who feel the problem most: staff, customers or managers.

## 2. What does success look like?

Pick measures you can check after launch: hours saved, faster turnaround, fewer errors, more online orders. These guide every trade-off during the project.

## 3. What is the smallest useful first version?

Most projects deliver value faster in phases. Identify the few features that solve the core problem and launch those first. The rest can follow, informed by real use.

## 4. What does it need to connect to?

List the systems involved: accounting, payments, email, messaging, existing databases or spreadsheets. Integrations are often where the real value is, and where hidden effort lives.

## 5. Who will own and look after it?

Agree who owns the code, data and accounts (it should be you), how it will be hosted and backed up, and who supports it after launch.

## 6. What about data and security?

If the software handles personal information, plan for POPIA from the start: who can see what, how access is controlled and how long information is kept.

## Bringing it together

With these answers, a development partner can give you a realistic proposal with a scope, timeline and price you can compare, rather than a guess.

*Ready to talk it through? Start your project and we'll help you shape the first version.*`,
  },
];
