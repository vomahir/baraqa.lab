# Content to confirm or replace

Everything below is placeholder, inferred or lightly written by us from your brief. Nothing here was supplied as final copy. No numbers, client names or testimonials have been added anywhere.

## Site-wide ([lib/site.ts](lib/site.ts), [app/layout.tsx](app/layout.tsx))
- **Site description** (`SITE_DESCRIPTION`): "two-person web design and development studio in Bangladesh, building websites for businesses and organisations in the UAE, UK and USA." Used for the default meta description, Open Graph, Twitter and JSON-LD. Confirm wording.
- **Tagline** (`TAGLINE`): "Websites for businesses of every kind." Used on the share image. Our wording.
- **SITE_URL**: falls back to `https://baraqa-lab.vercel.app`, a **guess**. Set `NEXT_PUBLIC_SITE_URL` or replace it with the real URL (affects canonical links, sitemap, robots, Open Graph, JSON-LD).
- **CAL_LINK**: empty. Fill in to switch /book from the "coming soon" panel to the live calendar.
- **Footer**: "A two-person web design and development studio in Bangladesh, working with clients in the UAE, UK and USA." Confirm. No copyright year/entity yet.
- **Organization JSON-LD** (home page): uses the email, WhatsApp number as `telephone`, and `areaServed` AE/GB/US. Add a real business name, address or social profiles if you want them in search results.

## Home ([app/page.tsx](app/page.tsx))
- **Hero headline**: "Websites for businesses of every kind." Our wording.
- **Hero paragraph**: "We're two people who design and build websites for businesses and organisations, mainly in the UAE, UK and USA. Shops, makers, charities, services…" Our wording; the examples of business types are illustrative.
- **What we do**, three rows (Design / Build / Set up and support): all written by us from the services list. Confirm they match how you describe your work.
- **Recent work** captions: see Work below.
- **Consultation call to action**: "A short, relaxed call to talk about your business and what a website could do for it. No pressure, no obligation." Confirm you are happy to promise "no obligation".

## Work ([lib/projects.ts](lib/projects.ts), [app/work/page.tsx](app/work/page.tsx))
- **Intro**: "A shop, a manufacturer and an NGO: different businesses, different needs." Our wording.
- **Version Originale**: category "Fashion · E-commerce"; one-liner "Built the Shopify store for a Bangladeshi urban-wear brand." Taken from your brief; confirm.
- **Mercer & Loom**: category "Manufacturing · Wholesale"; one-liner "Designed and built the website for a wholesale garment manufacturer in Dhaka." Based on your brief. "Designed and built" is an assumption about your role. Confirm.
- **PLDS**: category "NGO · Non-profit"; one-liner "Built the website for a rural-development NGO, including a donation appeal." Based on your brief; confirm your role and the donation wording.
- **Screenshot alt text**: written from the file names (e.g. "Mercer & Loom catalogue page"). Check they describe the images accurately.
- **Browser-frame address bar** shows the project name, not a domain. Replace if you want a real or neutral address.

## Services ([lib/packages.ts](lib/packages.ts), [app/services/page.tsx](app/services/page.tsx))
- **Page intro**: "Start from the closest fit, then add whatever else your business needs. We'll talk through the details on a free call." Our wording.
- **Tier blurbs** (Essential, Growth, Complete, Custom): taken from your brief, lightly reworded.
- **Which add-ons each tier pre-ticks** (Growth: SEO, Meta Pixel, Analytics, WhatsApp, Google Business Profile; Complete: those plus online ordering/bookings/payments, Instagram/Facebook Shop, email marketing, ongoing support): our reading of your tier descriptions. Confirm.
- **Summary panel microcopy**: "Your selection travels with you to the booking page." Our wording.

## About ([app/about/page.tsx](app/about/page.tsx))
- **Heading**: "Two friends who like making websites." Our wording.
- **Body (three paragraphs)**: lightly polished from your supplied meaning. Confirm "good reach and a real presence" and "we work with businesses and organisations of all kinds".
- **Version Originale mention**: "a clothing brand we built from Bangladesh." As briefed. Confirm.
- No individual names are used, as requested.

## Book ([app/book/page.tsx](app/book/page.tsx), [components/BookingSection.tsx](components/BookingSection.tsx))
- **Intro**: "It's free. On the call we'll hear about your business, talk through what you need, and suggest a sensible next step." Our description of the call. Confirm it matches what actually happens, and add the call length once the Cal event is set up.
- **"Coming soon" panel**: "Our online calendar isn't live yet. Message us and we'll find a time that suits you." Remove or leave once `CAL_LINK` is set.
- **Pre-filled WhatsApp/email text**: "Hi baraqa.lab, I'd like to book a free consultation." plus the selection; email asks for name, business and website. Confirm the tone.

## 404 ([app/not-found.tsx](app/not-found.tsx))
- "This page isn't here." / "The link may be old, or the address mistyped…" Our wording.

## Metadata ([lib/metadata.ts](lib/metadata.ts) and each page)
- Page titles and descriptions for Work, Services, About and Book are our wording and deliberately general (no prices, no single industry). Confirm.
- **Share image / app icon**: generated from the logo mark and the tagline above. The wordmark uses Space Grotesk fetched at build time, and falls back to a default sans-serif if the build is offline.
