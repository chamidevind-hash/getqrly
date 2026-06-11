const categoryDetails = {
  "QR Codes": {
    label: "QR CODE GUIDES",
    tool: "/qr-code-generator",
    toolName: "free QR code generator",
    principle: "A QR code is a bridge between a physical or visual prompt and a digital action.",
    channels: "signs, packaging, documents, displays, labels, and presentations",
    measurement: "successful scans, destination visits, completed actions, and support questions",
  },
  "WhatsApp Marketing": {
    label: "WHATSAPP MARKETING",
    tool: "/whatsapp-qr-code-generator",
    toolName: "WhatsApp QR code generator",
    principle: "WhatsApp QR marketing works when a scan starts a useful, expected conversation.",
    channels: "storefronts, product packaging, receipts, advertisements, event booths, and service vehicles",
    measurement: "conversation starts, qualified inquiries, response time, and completed bookings or sales",
  },
  "Restaurant QR Menus": {
    label: "RESTAURANT QR MENUS",
    tool: "/restaurant-menu-qr-code-generator",
    toolName: "restaurant menu QR code generator",
    principle: "A menu QR code succeeds only when the mobile menu behind it is fast, readable, and current.",
    channels: "table cards, entrances, counters, windows, hotel rooms, takeaway packaging, and outdoor seating",
    measurement: "menu opens, ordering starts, completed orders, load speed, and guest questions",
  },
  "Google Reviews": {
    label: "GOOGLE REVIEW GUIDES",
    tool: "/google-review-qr-code-generator",
    toolName: "Google review QR code generator",
    principle: "A review QR code should make honest feedback convenient without pressuring the customer.",
    channels: "receipts, completion cards, table displays, post-visit handouts, packaging, and service desks",
    measurement: "review-page visits, authentic review volume, response rate, and recurring feedback themes",
  },
  "Business Cards": {
    label: "BUSINESS CARD GUIDES",
    tool: "/business-card-qr-code-generator",
    toolName: "business card QR code generator",
    principle: "A business card QR code should make a professional follow-up easier and more accurate.",
    channels: "business cards, badges, brochures, proposals, email signatures, and presentation slides",
    measurement: "contact saves, profile visits, qualified follow-ups, and corrected data-entry errors",
  },
  "Event QR Codes": {
    label: "EVENT QR CODE GUIDES",
    tool: "/qr-code-generator",
    toolName: "free QR code generator",
    principle: "Event QR codes work best when each code has one obvious purpose and remains useful under real venue conditions.",
    channels: "tickets, badges, posters, wayfinding signs, session slides, booths, wristbands, and feedback cards",
    measurement: "check-ins, registrations, session engagement, resource downloads, and post-event responses",
  },
  "Marketing QR Codes": {
    label: "QR MARKETING GUIDES",
    tool: "/qr-code-generator",
    toolName: "free QR code generator",
    principle: "Marketing QR codes need a clear promise, a relevant landing page, and a measurable next action.",
    channels: "direct mail, outdoor advertising, retail displays, packaging, print advertisements, and campaign collateral",
    measurement: "scan rate, landing-page engagement, conversions, cost per action, and repeat visits",
  },
};

const articleSpecs = [
  ["qr-code-best-practices", "QR Code Best Practices: A Complete Guide", "QR Codes", "reliable QR codes that scan quickly in real conditions", "designers, marketers, and small-business teams", "mixed print and digital campaigns", "prevent scanning failures before publishing", "a product insert that must work on several phone models", "scan success rate"],
  ["how-qr-codes-work", "How QR Codes Work: From Pattern to Phone Action", "QR Codes", "the technical and practical journey from encoded data to an opened destination", "curious business owners and content teams", "everyday customer-facing materials", "choose the right QR type with confidence", "a customer scanning a URL from a counter sign", "successful destination opens"],
  ["static-vs-dynamic-qr-codes", "Static vs Dynamic QR Codes: Which Should You Use?", "QR Codes", "choosing between permanent encoded content and editable redirects", "campaign owners and operations teams", "long-lived print materials and changing campaigns", "avoid printing a code that cannot support future changes", "a seasonal promotion whose landing page changes monthly", "usable lifespan and update cost"],
  ["qr-code-size-guide", "QR Code Size Guide for Print, Signs, and Packaging", "QR Codes", "selecting a practical code size for the expected scanning distance", "print designers and production teams", "business cards, table cards, posters, and large signs", "balance available space with dependable scanning", "a window sign scanned from several meters away", "first-attempt scan rate"],
  ["qr-code-design-mistakes", "15 QR Code Design Mistakes and How to Avoid Them", "QR Codes", "recognizing visual choices that damage readability or trust", "brand designers and campaign reviewers", "branded print and digital artwork", "protect scanner reliability without losing visual consistency", "a code placed over a detailed photograph", "failed scans and abandonment"],
  ["qr-code-testing-checklist", "QR Code Testing Checklist Before You Print", "QR Codes", "building a repeatable quality-assurance process", "marketing coordinators and print buyers", "proofing and production approval", "catch destination and artwork errors before a print run", "a brochure proof tested on iPhone and Android", "issues found before production"],
  ["qr-code-security-guide", "QR Code Security Guide for Businesses and Customers", "QR Codes", "reducing destination, replacement, and trust risks", "business owners, venue managers, and cautious users", "public-facing codes and shared spaces", "publish recognizable and maintainable QR experiences", "a table sticker that could be covered by a malicious code", "reported incidents and verified destinations"],
  ["qr-code-accessibility", "How to Make QR Codes More Accessible", "QR Codes", "supporting people who cannot or prefer not to scan", "designers, venues, educators, and public services", "inclusive communications and service environments", "pair QR access with understandable alternatives", "a museum label with a short URL and accessible transcript", "successful access across formats"],

  ["whatsapp-qr-code-marketing-guide", "WhatsApp QR Code Marketing: The Complete Business Guide", "WhatsApp Marketing", "turning offline interest into relevant WhatsApp conversations", "sales and customer-service teams", "local promotions and customer touchpoints", "create a smooth path from scan to helpful reply", "a store display that opens a product inquiry", "qualified conversation rate"],
  ["whatsapp-lead-generation", "How to Generate Leads with WhatsApp QR Codes", "WhatsApp Marketing", "capturing intent while the prospect is still engaged", "lead-generation and sales teams", "events, retail, services, and local advertising", "qualify inquiries without making the first message difficult", "a property sign with a pre-filled viewing request", "qualified leads per placement"],
  ["whatsapp-qr-customer-support", "Using WhatsApp QR Codes for Customer Support", "WhatsApp Marketing", "making support access faster while setting clear expectations", "support managers and service businesses", "packaging, receipts, help desks, and equipment labels", "route customers to the right support context", "a device label that starts a model-specific help message", "resolution time and repeat contacts"],
  ["whatsapp-qr-retail", "WhatsApp QR Codes for Retail Stores", "WhatsApp Marketing", "connecting shoppers with stock, delivery, and product advice", "retail owners and store teams", "shelves, windows, receipts, and click-and-collect areas", "support purchase decisions without cluttering displays", "a furniture tag that opens a delivery inquiry", "assisted conversions"],
  ["whatsapp-qr-real-estate", "WhatsApp QR Codes for Real Estate Marketing", "WhatsApp Marketing", "moving property interest into organized agent conversations", "agents, brokers, and property marketers", "listing boards, brochures, open houses, and digital ads", "identify the property and request in the opening message", "a listing sign with a property reference pre-filled", "viewing requests"],
  ["whatsapp-qr-restaurants", "WhatsApp QR Codes for Restaurant Bookings and Orders", "WhatsApp Marketing", "supporting reservations, takeaway questions, and catering leads", "restaurant managers and hospitality teams", "menus, tables, windows, receipts, and packaging", "separate booking, order, and event inquiries clearly", "a catering flyer that starts a quote request", "completed reservations and qualified inquiries"],
  ["whatsapp-message-templates", "WhatsApp QR Code Message Templates for Businesses", "WhatsApp Marketing", "writing short pre-filled messages that provide useful context", "marketing, sales, and service teams", "multi-location and multi-campaign deployments", "improve routing without making customers sound robotic", "different messages for sales, support, and booking codes", "correctly routed conversations"],

  ["restaurant-qr-menu-guide", "Restaurant QR Menu Guide: Plan, Design, and Launch", "Restaurant QR Menus", "building an end-to-end digital menu experience", "restaurant owners and operators", "dine-in, takeaway, and hospitality service", "launch a menu that guests can actually use", "a table card linked to a responsive menu page", "menu opens and guest satisfaction"],
  ["qr-menu-design-best-practices", "QR Menu Design Best Practices for Mobile Guests", "Restaurant QR Menus", "organizing categories, prices, dietary labels, and actions", "menu designers and hospitality marketers", "phone-first digital menus", "reduce zooming, confusion, and slow decisions", "a lunch menu organized for one-handed browsing", "time to find an item"],
  ["qr-menu-vs-pdf", "QR Menu Website vs PDF: Which Is Better?", "Restaurant QR Menus", "comparing responsive web menus with hosted menu documents", "restaurant owners choosing a publishing format", "frequently updated food and drink menus", "select a format that balances speed and maintenance", "a seasonal menu updated every week", "load speed and update effort"],
  ["qr-menu-placement", "Where to Place QR Menu Codes in a Restaurant", "Restaurant QR Menus", "matching placement, size, lighting, and guest timing", "restaurant managers and interior designers", "entrances, tables, queues, patios, and takeaway areas", "make menu access obvious without visual clutter", "a patio table card exposed to glare and weather", "first-attempt scans"],
  ["qr-menus-accessibility", "Accessible QR Menus: A Practical Restaurant Checklist", "Restaurant QR Menus", "providing readable digital menus and non-digital alternatives", "hospitality teams and menu designers", "inclusive guest service", "avoid turning a convenient option into a barrier", "a guest who needs large text or a printed menu", "successful menu access"],
  ["qr-menus-multilingual", "How to Create a Multilingual QR Menu", "Restaurant QR Menus", "organizing translations without confusing guests or staff", "restaurants serving multilingual audiences", "tourist areas, hotels, and international venues", "keep language selection clear and menu data consistent", "one QR destination with several maintained languages", "language selection and order accuracy"],
  ["qr-menu-ordering", "QR Menus for Ordering and Payment: What to Plan", "Restaurant QR Menus", "connecting menu browsing to table ordering and payment", "restaurant technology and operations teams", "dine-in ordering workflows", "set expectations and prevent duplicate or incorrect orders", "a guest ordering from a numbered table", "completed orders and support requests"],

  ["google-review-qr-code-guide", "Google Review QR Code Guide for Local Businesses", "Google Reviews", "creating a direct and responsible path to a business review page", "local business owners and location managers", "post-purchase and post-service moments", "increase convenience while preserving honest choice", "a receipt linking to the correct location profile", "authentic review volume"],
  ["how-to-get-google-review-link", "How to Find and Test Your Google Review Link", "Google Reviews", "verifying the exact review destination before printing", "Google Business Profile managers", "single and multi-location businesses", "avoid sending customers to the wrong listing", "a private-browser test of a location-specific link", "correct review-page opens"],
  ["google-review-qr-placement", "Best Places to Display a Google Review QR Code", "Google Reviews", "choosing appropriate moments and physical placements", "retail, hospitality, healthcare, and service teams", "receipts, counters, handouts, and completion cards", "ask after a real experience without creating pressure", "a service completion card handed over at the end", "review-page visits"],
  ["google-review-request-examples", "Google Review Request Examples That Sound Natural", "Google Reviews", "writing neutral invitations for signs, receipts, and staff scripts", "customer-experience and marketing teams", "in-person and printed review requests", "encourage participation without asking for a specific score", "a short 'Share your experience' table message", "response rate and sentiment mix"],
  ["google-review-policy-mistakes", "Google Review QR Code Mistakes Businesses Should Avoid", "Google Reviews", "avoiding review gating, incentives, pressure, and wrong links", "business owners and reputation managers", "ongoing review-generation programs", "build a credible process that respects platform expectations", "a reward incorrectly tied to a five-star rating", "policy issues and customer complaints"],
  ["google-reviews-multiple-locations", "Google Review QR Codes for Multiple Locations", "Google Reviews", "managing distinct links, artwork, and reporting by location", "franchises and multi-site operators", "location-specific customer journeys", "prevent reviews from landing on the wrong profile", "unique table cards for each branch", "reviews by location"],
  ["responding-to-google-reviews", "How to Respond After Customers Use Your Review QR Code", "Google Reviews", "turning feedback into professional responses and service learning", "owners, managers, and support teams", "reputation management after publication", "respond consistently without exposing private details", "a calm response to a specific service complaint", "response coverage and recurring themes"],

  ["business-card-qr-guide", "Business Card QR Codes: The Complete Professional Guide", "Business Cards", "adding a useful digital action to a traditional card", "professionals, founders, and sales teams", "networking, meetings, and events", "help recipients save accurate details immediately", "a vCard code on a minimalist printed card", "contact saves and follow-ups"],
  ["vcard-qr-code-fields", "What to Include in a vCard QR Code", "Business Cards", "choosing contact fields that are useful without oversharing", "professionals and team administrators", "public contact exchange", "balance recognition, convenience, and privacy", "a contact with one phone, one email, role, and website", "complete and accurate contact saves"],
  ["business-card-qr-design", "How to Design a Business Card with a QR Code", "Business Cards", "balancing hierarchy, whitespace, branding, and scanability", "graphic designers and print buyers", "standard-size professional cards", "integrate the code without making it look accidental", "a reverse-side layout with a short instruction", "proof scan success"],
  ["business-card-qr-size", "Best QR Code Size for Business Cards", "Business Cards", "selecting dimensions that survive printing and handling", "designers, printers, and professionals", "small-format print production", "avoid codes that are technically present but practically unusable", "a final proof scanned under office lighting", "first-attempt contact opens"],
  ["digital-business-card-vs-vcard", "Digital Business Card vs vCard QR Code", "Business Cards", "comparing hosted profiles with directly encoded contacts", "professionals choosing a contact-sharing format", "long-term networking materials", "choose between editability, simplicity, and dependence on a service", "a consultant expecting role details to change", "maintenance effort and follow-ups"],
  ["qr-codes-event-badges", "QR Codes on Event Badges for Better Networking", "Business Cards", "using badges to exchange contact details or profiles", "conference organizers and attendees", "professional networking events", "make scanning comfortable without exposing unnecessary data", "a badge code linked to a professional contact card", "meaningful post-event connections"],
  ["business-card-qr-testing", "Business Card QR Code Printing and Testing Checklist", "Business Cards", "reviewing data, artwork, print finish, and phone compatibility", "professionals and production teams", "prepress approval and reorders", "catch expensive errors before cards are distributed", "a print proof tested before ordering 1,000 cards", "errors prevented"],

  ["event-qr-code-guide", "Event QR Codes: A Complete Planning Guide", "Event QR Codes", "mapping QR codes to the attendee journey", "event planners and venue teams", "conferences, festivals, exhibitions, and community events", "give every code one clear purpose", "separate codes for check-in, schedule, maps, and feedback", "completed attendee actions"],
  ["qr-code-event-registration", "How to Use QR Codes for Event Registration", "Event QR Codes", "moving interest from posters and invitations to a registration form", "event marketers and registration teams", "pre-event promotion", "reduce form friction and identify campaign sources", "a poster linked to a short mobile registration page", "completed registrations"],
  ["qr-code-event-check-in", "QR Code Event Check-In: Workflow and Best Practices", "Event QR Codes", "planning fast, resilient arrival and verification", "event operations and front-desk teams", "venue entrances and attendee queues", "avoid bottlenecks and provide a fallback process", "staff scanning ticket codes at multiple lanes", "check-in time"],
  ["qr-codes-conferences", "QR Codes for Conferences: 12 Practical Uses", "Event QR Codes", "supporting schedules, networking, sessions, sponsors, and feedback", "conference organizers", "multi-session professional events", "reduce printed clutter while preserving accessibility", "session slides linked to downloadable resources", "resource engagement"],
  ["qr-codes-weddings", "QR Codes for Weddings: Invitations, Photos, and Guest Information", "Event QR Codes", "sharing RSVPs, directions, schedules, registries, and photo uploads", "couples and wedding planners", "before and during a wedding", "organize guest actions without overwhelming the invitation", "a details card linked to a mobile wedding page", "RSVP completion and guest questions"],
  ["qr-codes-trade-shows", "QR Codes for Trade Shows and Exhibition Booths", "Event QR Codes", "capturing interest and delivering useful booth resources", "exhibitors and field marketing teams", "busy exhibition halls", "give visitors a reason to scan and a clear next step", "a product demo sign linked to a follow-up form", "qualified booth leads"],
  ["event-feedback-qr-codes", "How to Collect Event Feedback with QR Codes", "Event QR Codes", "placing short feedback requests at the right moments", "event organizers and experience teams", "sessions, exits, follow-up emails, and venue displays", "collect actionable responses while memory is fresh", "a session slide linking to a three-question survey", "response rate and useful comments"],

  ["marketing-qr-code-strategy", "QR Code Marketing Strategy: From Scan to Conversion", "Marketing QR Codes", "designing the complete campaign journey rather than only the code", "marketing managers and campaign teams", "integrated offline-to-online campaigns", "align promise, landing page, and measurement", "a print advertisement linked to a dedicated offer page", "conversion rate"],
  ["qr-codes-print-advertising", "How to Use QR Codes in Print Advertising", "Marketing QR Codes", "matching message, placement, size, and landing page", "advertisers, designers, and media buyers", "magazines, newspapers, posters, and flyers", "make scanning feel worthwhile in limited space", "an advertisement offering a useful product comparison", "scans per placement"],
  ["qr-codes-product-packaging", "QR Codes on Product Packaging: Ideas and Best Practices", "Marketing QR Codes", "adding instructions, provenance, support, content, and reordering", "brand, packaging, and product teams", "boxes, bottles, labels, and inserts", "deliver post-purchase value without crowding the pack", "a package linked to setup instructions", "content use and support reduction"],
  ["qr-codes-direct-mail", "QR Codes in Direct Mail Campaigns", "Marketing QR Codes", "connecting mail pieces to personalized or measurable actions", "direct marketing and fundraising teams", "postcards, catalogs, letters, and donation appeals", "reduce typing and preserve campaign context", "a postcard linked to a mobile campaign landing page", "response and conversion rate"],
  ["qr-code-call-to-action", "QR Code Calls to Action: 40 Better Alternatives to 'Scan Me'", "Marketing QR Codes", "writing specific prompts that explain the value of scanning", "copywriters and designers", "campaign artwork and customer touchpoints", "replace vague instructions with a useful promise", "a label reading 'Scan for setup in two minutes'", "scan intent and completion"],
  ["qr-code-landing-pages", "How to Build a Landing Page for QR Code Campaigns", "Marketing QR Codes", "creating fast mobile destinations with one primary action", "digital marketers and web teams", "traffic arriving from physical media", "maintain message continuity after the scan", "a phone-first offer page with a short form", "bounce and conversion rate"],
  ["qr-code-campaign-tracking", "How to Track QR Code Marketing Campaigns", "Marketing QR Codes", "planning URLs, campaign parameters, analytics, and reporting", "performance marketers and analysts", "multi-channel offline campaigns", "compare placements without collecting unnecessary data", "separate links for posters, packaging, and mail", "scans, sessions, and conversions"],
];

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeJson(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function toArticle(spec) {
  const [slug, title, category, focus, audience, setting, goal, example, metric] = spec;
  const detail = categoryDetails[category];
  const description = `${title.replace(/:.*$/, "")}. Practical guidance for ${audience} covering planning, design, testing, measurement, and common mistakes.`;
  return {
    slug,
    title,
    category,
    focus,
    audience,
    setting,
    goal,
    example,
    metric,
    description,
    detail,
    faqs: [
      [`What is the main goal of ${title.replace(/:.*$/, "").toLowerCase()}?`, `The main goal is to ${goal}. The QR code should support a specific user action and make that action easier than the available alternative.`],
      ["How should I test the QR code before publishing?", `Test the final artwork on several current phones, at the expected size and distance, using the same lighting and surface conditions people will encounter in ${setting}.`],
      ["What should the QR code link to?", `Use a secure, mobile-friendly destination that directly fulfills the promise beside the code. For this topic, the destination should support ${focus} without unnecessary navigation.`],
      ["How can I measure whether it works?", `Start with ${metric}, then connect scan activity to the meaningful business or attendee outcome. Avoid judging success from raw scans alone.`],
      ["Do I need to provide an alternative to scanning?", "Yes. A readable URL, printed information, staff assistance, or another accessible route helps people who cannot or prefer not to scan."],
    ],
  };
}

const articles = Object.fromEntries(articleSpecs.map((spec) => {
  const article = toArticle(spec);
  return [article.slug, article];
}));

function sectionData(article) {
  const { detail } = article;
  return [
    {
      id: "strategy",
      heading: `Start with the purpose, not the QR image`,
      paragraphs: [
        `${detail.principle} For ${article.audience}, the useful starting point is ${article.focus}. Write down the action a person should take, what they receive in return, and why scanning is easier than typing, searching, or asking a staff member. This prevents a common mistake: adding a code because it looks modern while leaving the destination and user journey undefined.`,
        `In ${article.setting}, context shapes behavior. A person may be standing, moving, holding another item, using weak mobile data, or deciding quickly whether the code is trustworthy. The nearby headline should explain the value in plain language. The destination should then continue that promise immediately. The strategic objective is to ${article.goal}, not merely to create a pattern that can technically be scanned.`,
        `Use a simple campaign brief before design begins. Record the audience, placement, owner, destination, intended action, publication date, review date, and fallback. A practical example is ${article.example}. That example has a recognizable user, a reason to scan, and an outcome that can be checked. This short planning step makes later design and reporting decisions much easier.`,
      ],
    },
    {
      id: "destination",
      heading: `Build the destination for mobile visitors`,
      paragraphs: [
        `Most QR traffic arrives on a phone, often with limited attention. The destination must load quickly, use readable text, and place the primary action near the top. Remove large introductions, intrusive pop-ups, tiny controls, and navigation that forces the visitor to search for the promised content. If a form is required, ask only for information needed to complete the immediate task.`,
        `Maintain message continuity between the printed prompt and the page. If the code promises contact details, show contact details. If it promises a menu, open the menu rather than the restaurant homepage. If it promises registration, lead with the registration form and essential event facts. Unexpected destinations reduce trust and make even a perfectly rendered QR code feel broken.`,
        `Use HTTPS, test redirects, and choose a URL that your organization controls when possible. Static QR codes preserve the exact encoded address, so changing a file name or removing a page can invalidate printed materials. If the destination is likely to change, plan a stable redirect or use a properly managed dynamic QR code. GetQRly users can begin with the <a href="${detail.tool}">${detail.toolName}</a> and should decide whether a static or dynamic workflow fits the expected lifespan.`,
      ],
    },
    {
      id: "design",
      heading: `Design for scanning and confidence`,
      paragraphs: [
        `Reliable QR design depends on contrast, shape, margin, and size. Use a dark code on a light background and preserve a clear quiet zone around every side. Do not stretch the image, crop its edges, cover the corner finder patterns, or place it over a busy photograph. Brand styling should remain secondary to machine readability.`,
        `Size must reflect scanning distance and print quality. A code on a card is scanned close up, while a poster or display may be scanned from several steps away. Low-quality printing, curved packaging, glossy lamination, folds, scratches, and dim lighting can all reduce performance. Export SVG for professional artwork that may be resized, and use a high-resolution PNG for ordinary documents and digital placements.`,
        `Trust is also visual. Add a short instruction, identify the organization, and describe the destination. People are more comfortable scanning when they know what should happen. Keep the design around the code uncluttered and avoid placing several unlabeled codes together. In ${detail.channels}, a direct call to action is more useful than the generic phrase “Scan me.”`,
      ],
    },
    {
      id: "content",
      heading: `Write a call to action that earns the scan`,
      paragraphs: [
        `A good call to action answers two questions: what will open, and why is it worth opening? Specific prompts such as “Scan to save my contact,” “Scan for today's menu,” or “Scan to request a viewing” set a clear expectation. The wording should match the audience and the moment rather than using exaggerated promises that the destination cannot fulfill.`,
        `Keep supporting copy concise. The QR code is usually encountered within a larger design, so nearby text should provide only the essential context, reassurance, and alternative. If time, eligibility, cost, data use, or app requirements matter, disclose them before the scan. Surprises create abandonment and complaints.`,
        `For ${article.focus}, consider the questions a cautious user will ask. Is the link official? Will anything be sent automatically? Is a login required? Can the action be completed later? Clear wording can answer these concerns. It also helps internal teams use the code consistently because everyone understands the intended response.`,
      ],
    },
    {
      id: "testing",
      heading: `Test the complete experience before launch`,
      paragraphs: [
        `Testing should use the final artwork, not only a large preview on a computer. Print a proof or display the design at its intended dimensions. Scan with different iPhone and Android models, from realistic angles and distances. Test bright and dim conditions, mobile data and WiFi, and any surface or finish that will be used in production.`,
        `Verify more than the first page load. Confirm the encoded information, redirects, contact fields, forms, buttons, downloads, language selection, and confirmation message. Complete the intended action from beginning to end. Ask someone who did not build the campaign to test it; familiarity can hide confusing instructions and assumptions.`,
        `Create a launch checklist and name the person responsible for approval. Include spelling, destination ownership, privacy language, accessibility, analytics configuration, expiry dates, and the fallback path. For ${article.example}, the test should reproduce what the real user will see. Record issues and retest after every correction rather than assuming a design change is harmless.`,
      ],
    },
    {
      id: "placement",
      heading: `Choose placement based on the user journey`,
      paragraphs: [
        `Place the code where the audience has a reason, enough time, and a safe opportunity to scan. Avoid moving vehicles, inaccessible heights, crowded edges, and locations with poor connectivity unless the content can tolerate delay. A code seen before the user needs it may be forgotten; one shown after the moment has passed may feel irrelevant.`,
        `Physical placement also determines maintenance. Public stickers can be damaged or covered. Table displays need cleaning. Outdoor signs fade. Packaging remains in circulation long after a campaign changes. Keep a placement inventory with photographs or location notes so teams can inspect, replace, or remove codes efficiently.`,
        `When several actions are useful, resist putting several competing codes in one small area. Prioritize the action that matters at that moment, then provide secondary links on the destination. This creates a simpler visual hierarchy and a cleaner measurement model across ${detail.channels}.`,
      ],
    },
    {
      id: "measurement",
      heading: `Measure outcomes, not scans alone`,
      paragraphs: [
        `Scan count is an activity signal, not a complete result. A campaign may produce many scans but few useful actions because the promise is unclear or the landing page is weak. Connect scan data to ${article.metric}. Compare the number of people who open the destination with the number who complete the intended next step.`,
        `Use separate destinations or campaign parameters when placements need to be compared. A poster, package, and receipt can each point to a distinct trackable URL while presenting the same content. Keep naming conventions documented so reports remain understandable. Collect only the data needed for legitimate analysis and explain tracking where privacy rules or user expectations require it.`,
        `Review performance on a schedule and combine numbers with qualitative feedback. Questions from staff and users often reveal problems analytics cannot show, such as glare, unclear labels, inaccessible pages, or an outdated destination. Useful reporting for ${detail.measurement} should lead to a decision: keep, revise, relocate, or retire the code.`,
      ],
    },
    {
      id: "mistakes",
      heading: `Avoid common operational mistakes`,
      paragraphs: [
        `The most expensive mistakes are often operational rather than visual: encoding the wrong URL, using a temporary file address, printing before approval, losing access to the destination, or failing to assign an owner. A static code can continue circulating for years, so a short-lived landing page creates a long-lived failure.`,
        `Another mistake is treating the QR code as the entire experience. Slow pages, unclear forms, unmonitored inboxes, outdated menus, and unavailable staff cannot be repaired by a better pattern. The digital and operational teams should review the workflow together. Someone must be responsible for the destination, response process, and periodic testing.`,
        `Finally, avoid excluding people. Provide a visible alternative such as a short URL, telephone number, printed version, or staff-assisted path. Accessibility is not only a compliance task; it protects the campaign when a camera, device, connection, or personal preference makes scanning impractical.`,
      ],
    },
    {
      id: "launch",
      heading: `Use a repeatable launch and maintenance plan`,
      paragraphs: [
        `Before launch, document the final encoded value, artwork version, placements, destination owner, analytics owner, and review date. Store editable source files and approved exports together. If different locations or teams use different codes, give each version a clear name and avoid distributing files through informal channels where old artwork can be reused.`,
        `After launch, inspect early behavior quickly. Low activity may indicate weak visibility or an unconvincing prompt. High scans with low completion may indicate a destination problem. Support questions may show that the workflow needs clearer instructions. Make small, testable improvements and preserve a record of what changed.`,
        `Set a recurring review based on risk and lifespan. Permanent signs deserve scheduled checks; short campaigns need an end date and removal plan. The objective remains to ${article.goal}. A maintained QR experience can remain useful for a long time, while an abandoned one can quietly damage trust every time someone tries to use it.`,
      ],
    },
  ];
}

function renderArticlePage(article) {
  const canonical = `https://getqrly.com/guides/${article.slug}`;
  const sections = sectionData(article);
  const toc = sections.map((section) => `<li><a href="#${section.id}">${escapeHtml(section.heading)}</a></li>`).join("");
  const content = sections.map((section) => `
    <section id="${section.id}">
      <h2>${escapeHtml(section.heading)}</h2>
      ${section.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
    </section>
  `).join("");
  const faqHtml = article.faqs.map(([question, answer]) => `
    <details>
      <summary>${escapeHtml(question)}</summary>
      <p>${escapeHtml(answer)}</p>
    </details>
  `).join("");
  const related = Object.values(articles)
    .filter((candidate) => candidate.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 6)
    .map((candidate) => `<a class="link-card" href="/guides/${candidate.slug}"><strong>${escapeHtml(candidate.title)}</strong><span>${escapeHtml(candidate.category)} &rarr;</span></a>`)
    .join("");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.description,
        mainEntityOfPage: canonical,
        author: { "@type": "Organization", name: "GetQRly", url: "https://getqrly.com/" },
        publisher: { "@type": "Organization", name: "GetQRly", url: "https://getqrly.com/" },
        datePublished: "2026-06-09",
        dateModified: "2026-06-09",
      },
      {
        "@type": "FAQPage",
        mainEntity: article.faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://getqrly.com/" },
          { "@type": "ListItem", position: 2, name: "Guides", item: "https://getqrly.com/guides" },
          { "@type": "ListItem", position: 3, name: article.title, item: canonical },
        ],
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="google-site-verification" content="ndSqi00hmDoUprVJDld01-ogSppqAnS5NWhiFNSz33U">
  <meta name="msvalidate.01" content="5AA28DAF81DF86AA1DFBC006D9BA0266">
  <title>${escapeHtml(article.title)} | GetQRly</title>
  <meta name="description" content="${escapeHtml(article.description)}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escapeHtml(article.title)}">
  <meta property="og:description" content="${escapeHtml(article.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="https://getqrly.com/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#0b0d0c">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/seo.css">
  <script type="application/ld+json">${escapeJson(schema)}</script>
</head>
<body>
  <header class="site-header">
    <a class="brand" href="/">Get<em>QR</em>ly</a>
    <nav class="site-nav" aria-label="Main navigation">
      <a href="/guides">Guides</a>
      <a href="${article.detail.tool}">QR Tools</a>
      <a class="nav-cta" href="/#generator">Create a QR</a>
    </nav>
  </header>
  <main>
    <section class="seo-hero article-hero">
      <div class="crumbs"><a href="/">Home</a> / <a href="/guides">Guides</a> / ${escapeHtml(article.category)}</div>
      <span class="eyebrow">${escapeHtml(article.detail.label)}</span>
      <h1>${escapeHtml(article.title)}</h1>
      <p>A practical, end-to-end guide to ${escapeHtml(article.focus)} for ${escapeHtml(article.audience)}.</p>
      <div class="trust-row"><span>Updated June 9, 2026</span><span>15+ minute read</span><span>${escapeHtml(article.category)}</span></div>
    </section>
    <div class="article-layout">
      <aside class="toc-card">
        <small>ON THIS PAGE</small>
        <nav aria-label="Table of contents"><ol>${toc}</ol></nav>
        <a class="button" href="${article.detail.tool}">Open ${escapeHtml(article.detail.toolName)}</a>
      </aside>
      <article class="article long-form-article">
        <p class="article-lead">${escapeHtml(article.detail.principle)} This guide explains how to plan, design, test, publish, measure, and maintain the experience in ${escapeHtml(article.setting)}.</p>
        ${content}
      </article>
    </div>
    <section class="faq-section">
      <div class="faq-inner">
        <span class="section-label">FAQ</span>
        <h2>Questions about ${escapeHtml(article.title.replace(/:.*$/, "").toLowerCase())}</h2>
        ${faqHtml}
      </div>
    </section>
    <section class="related">
      <div class="related-inner">
        <span class="section-label">KEEP LEARNING</span>
        <h2>Related QR code guides</h2>
        <div class="link-grid">${related}</div>
      </div>
    </section>
    <section class="final-cta">
      <h2>Put the guide into practice</h2>
      <p>Create a clean QR code, test the destination, and download a high-quality PNG or SVG.</p>
      <a class="button" href="${article.detail.tool}">Open ${escapeHtml(article.detail.toolName)} &rarr;</a>
    </section>
  </main>
  <footer>
    <nav class="tool-footer-links" aria-label="QR tools">
      <a href="/qr-code-generator">QR Generator</a>
      <a href="/business-card-qr-code-generator">Business Card QR</a>
      <a href="/restaurant-menu-qr-code-generator">Menu QR</a>
      <a href="/whatsapp-qr-code-generator">WhatsApp QR</a>
      <a href="/google-review-qr-code-generator">Review QR</a>
    </nav>
    <nav class="legal-links" aria-label="Footer navigation">
      <a href="/guides">Guides</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
      <a href="/privacy-policy">Privacy Policy</a>
      <a href="/terms">Terms</a>
    </nav>
    <span>&copy; 2026 GetQRly. QR codes without the nonsense.</span>
  </footer>
</body>
</html>`;
}

function renderArticlesIndex() {
  const groups = Object.keys(categoryDetails).map((category) => {
    const cards = Object.values(articles)
      .filter((article) => article.category === category)
      .map((article) => `<a class="guide-card" href="/guides/${article.slug}"><span>${escapeHtml(article.category)}</span><h2>${escapeHtml(article.title)}</h2><p>${escapeHtml(article.description)}</p><strong>Read guide &rarr;</strong></a>`)
      .join("");
    return `<section class="guide-category"><span class="section-label">${escapeHtml(category)}</span><div class="guide-grid">${cards}</div></section>`;
  }).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>QR Code Marketing Guides and Resources | GetQRly</title>
  <meta name="description" content="Explore 50 practical GetQRly guides covering QR codes, WhatsApp marketing, restaurant menus, Google reviews, business cards, events, and marketing campaigns.">
  <link rel="canonical" href="https://getqrly.com/guides">
  <meta property="og:type" content="website">
  <meta property="og:title" content="QR Code Marketing Guides and Resources | GetQRly">
  <meta property="og:description" content="Practical long-form guides for planning, designing, testing, and measuring QR code experiences.">
  <meta property="og:url" content="https://getqrly.com/guides">
  <meta property="og:image" content="https://getqrly.com/og-image.png">
  <meta name="theme-color" content="#0b0d0c">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/seo.css">
</head>
<body>
  <header class="site-header">
    <a class="brand" href="/">Get<em>QR</em>ly</a>
    <nav class="site-nav" aria-label="Main navigation"><a href="/qr-code-generator">QR Generator</a><a href="/#types">Tools</a><a class="nav-cta" href="/#generator">Create a QR</a></nav>
  </header>
  <main>
    <section class="seo-hero guides-hero">
      <div class="crumbs"><a href="/">Home</a> / Guides</div>
      <span class="eyebrow">GETQRLY GUIDES</span>
      <h1>Practical QR code guides for real campaigns</h1>
      <p>Explore 50 in-depth resources for QR code planning, WhatsApp marketing, restaurant menus, Google reviews, business cards, events, and measurable marketing.</p>
    </section>
    <div class="guides-wrap">${groups}</div>
  </main>
  <footer>
    <nav class="legal-links" aria-label="Footer navigation"><a href="/">Home</a><a href="/qr-code-generator">QR Generator</a><a href="/about">About</a><a href="/contact">Contact</a></nav>
    <span>&copy; 2026 GetQRly. QR codes without the nonsense.</span>
  </footer>
</body>
</html>`;
}

module.exports = {
  articles,
  renderArticlePage,
  renderArticlesIndex,
};
