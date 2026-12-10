# PublicationFlow website

This repository publishes publicationflow.com through GitHub Pages from main.

Every HTML page, including new pages, must contain the Google Analytics tag for
G-ZS4E43QH65 exactly once in its head. After creating any page, run:

    node scripts/analytics.mjs --write
    node scripts/analytics.mjs

The first command adds the shared tag to new untagged pages. The second checks
all pages for missing, incorrect, or duplicate tags. Keep this check passing
before committing or publishing. Do not add another analytics loader or send a
second manual page_view event: Google's config command already sends pageviews.

Marketing updates: keep the primary website focused on PublicationFlow Online. Keep all Q&A content and FAQPage structured data on /qa/ only. The original desktop edition has a dedicated detailed article and videos at /blog/desktop-edition/, linked from About, Blog and Q&A; /tutorials/ redirects to the videos. Do not add a desktop or tutorials main navigation item.
Use a discreet Free Trial navigation link to /contact/. Preserve the form
confirmation at /contact/thanks/ with its immediate-access button to /demo/.
Present the online option as the online demo, with professional, factual copy. Avoid
unverified feature claims and unfinished/development wording. Keep the ACP Associate Member badge
in the marketing-page footer; membership was confirmed for November 2026 through
October 2027. Reconfirm membership before extending that claim beyond that period.

Tidio live chat: every marketing HTML page, including new pages, must include exactly
one async loader before </body> for
https://code.tidio.co/iyvdeiw59ir0j541zpgtjv8q6jgwgnir.js.
The /demo/ page only forwards to the existing app and does not load the marketing widget.
Keep the widget installation separate from the trial form endpoint and analytics.

Online positioning: /blog/ combines the online feature overview and blog articles; /online/ redirects there for older links. The current Q&A provides additional details. Redirect pages keep analytics but do not need the marketing chat widget.
Lead with online bookings, customers, flatplans, invoices, collections and reports.
Production InDesign generation and specialized desktop tools use the desktop workflow.
Do not claim feature-for-feature parity. The owner and current demo confirm AI-assisted bookings are available; verify specific capabilities before describing them.
The owner confirmed a regular online subscription price of $99/month and a limited-time promotional price of $89.99/month. Keep the offer consistent across visible copy and structured data. Do not invent an expiration date or renewal terms. Do not publish legacy desktop plan prices.
Keep public copy and FAQ structured data consistent.
