SAM KHALAF — PORTFOLIO (samkhalaf.org), version 8
=================================================

Upload the contents of this folder to the web root of samkhalaf.org, keeping
the structure as it is:

    index.html             home: hero, about, experience, projects, demo,
                           skills, credentials, education, recommendations,
                           questions, contact
    about/index.html       biography page (AboutPage + full Person schema)
    projects/<slug>/       five case-study pages (one folder each, index.html)
    resume/index.html      the résumé as a web page, with the PDF download
    credentials/index.html all 61 credentials with an ItemList of
                           EducationalOccupationalCredential records
    projects/index.html    index of the five case studies
    glossary/index.html    35 SCADA / BMS / PLC terms (DefinedTermSet schema)
    west-valley-phoenix/   location page: where Sam is based and the data
                           center controls work in the West Valley
    articles/index.html    the articles index
    articles/<slug>/       four technical articles (TechArticle schema, author
                           Sam Khalaf, table of contents, share links)
    feed.xml               RSS feed of the articles
    SEO-PLAYBOOK.txt       the off-site work, in order, with text to paste
    styles.css             all styling (design tokens are in section 2)
    script.js              header, menu, scroll spy, reveal, image viewer,
                           video players, copy email, counters, live tile,
                           spotlight, HMI demo (section 7)
    404.html               shown by the host when an address does not exist
    robots.txt             tells search engines where the sitemap is
    sitemap.xml            all seven pages with their key images
    favicon.ico            48px icon for Google results (plus assets/favicon-*.png)
    llms.txt               plain-text summary of the site for AI search engines
    humans.txt             who made the site
    .htaccess              Apache only: gzip + cache lifetimes (ignored elsewhere)
    _headers               Netlify / Cloudflare Pages only: cache lifetimes (ignored elsewhere)
    og-image.png           1200x630 link preview (LinkedIn, Slack, iMessage, X)
    assets/                images, logos, certificates, icons
    assets/docs/           résumé PDF and the original project documents
    assets/fonts/          self-hosted fonts (Cormorant for headlines, Inter
                           for text, JetBrains Mono for labels) and licences

Static site: no build step, no dependencies, no third-party requests on load.
The only outside requests are the YouTube previews and players in the oil pan
cell project, created when a video is clicked.

PREVIEWING LOCALLY
Double-clicking index.html shows the home page. The case-study and résumé
pages use clean addresses (/projects/<slug>/), which need a web server:
  python3 -m http.server 8000      then open http://localhost:8000/
(or VS Code's Live Server). The videos only play on the published site.

WHAT IS IN PLACE FOR SEARCH
- Seventeen indexable pages, each with its own title, description, canonical
  address, Open Graph/Twitter card, breadcrumb and structured data. "Sam
  Khalaf" is in every title, in the home page H1, the About heading, the
  questions heading, the footer and the image alt text; the case-study pages
  carry "by Sam Khalaf" in their titles and headings.
- sitemap.xml now carries video entries for the three YouTube videos on the
  oil pan cell page (thumbnail, title, description, player, uploader), which
  is what video rich results are built from.
- The off-site work is in SEO-PLAYBOOK.txt. It is the part that decides the
  name query; read it before anything else in this file.
- Articles are the strongest lever left on the site itself: each one is a page with your name
  as author on a topic employers search for. The four shipped ones are
  grounded in your projects. Add one every month or two (see "Add an
  article" below); each new one is another indexed page and a fresh
  lastmod date.
- Entity links: the Person record's knowsAbout, worksFor, alumniOf and
  homeLocation now carry Wikipedia URLs (SCADA, PLC, BACnet, Modbus, OPC UA,
  MQTT, Robert Bosch GmbH, University of Michigan-Dearborn, Litchfield Park,
  Phoenix metro). That is how search engines connect "Sam Khalaf" to the
  right topics and places instead of guessing.
- Your YouTube channel (youtube.com/@samkhalaf7607, which hosts the oil pan
  cell videos) is now in every Person sameAs list, in rel="me" links, on the
  contact card, in the footer and on the About page. Put samkhalaf.org in the
  channel's "About" links too; profile links in both directions are what
  Google uses to connect a person to a site.
- JSON-LD on the home page: WebSite, ProfilePage, Person (sameAs to LinkedIn,
  YouTube and Instagram, home location Litchfield Park / West Valley with
  coordinates, a disambiguatingDescription separating you from other people
  named Sam Khalaf), every credential group, the five projects, the videos and
  a six-question FAQ including "Where is Sam Khalaf based?".
- Case-study pages: TechArticle + BreadcrumbList + Person. Résumé page:
  WebPage + Person. All of them reference the same Person @id, so Google sees
  one entity across the site.
- geo.region / geo.placename meta tags (US-AZ, Litchfield Park, West Valley).
- Favicon set (SVG + 48/96/192 PNG + favicon.ico + Apple touch icon): Google
  shows a site's favicon next to results on mobile, so the "SK" mark stands out.
- Case-study pages carry key-number highlights, a flow diagram (Ignition and
  the oil pan cell), an author box with published/updated dates, and the oil
  pan page carries VideoObject data for its three videos.
- The footer links every page from every page (Pages / Sections / Contact),
  so each case study is two clicks from anywhere.
- Performance: fonts self-hosted and preloaded, portrait preloaded, every
  image has width/height (no layout shift), lazy loading below the fold, no
  render-blocking third-party requests.

LIGHTHOUSE (desktop, measured before packaging)
  Home, About, Credentials, case studies and résumé: 100 / 100 / 100 / 100 (the only console errors in
  the test came from YouTube thumbnails being blocked in the test sandbox).
  The two remaining opportunities are server settings, not page settings:
  text compression and long cache lifetimes. .htaccess and _headers set them
  on Apache and Netlify/Cloudflare; GitHub Pages applies both automatically.

AFTER YOU PUBLISH — DO THESE, IN ORDER
1. Google Search Console (search.google.com/search-console): add the property
   "samkhalaf.org" (Domain type), verify with the DNS TXT record, then submit
   https://samkhalaf.org/sitemap.xml and run "URL inspection" > "Request
   indexing" for https://samkhalaf.org/ and https://samkhalaf.org/resume/.
2. Bing Webmaster Tools (bing.com/webmasters): "Import from Google Search
   Console", then submit the sitemap.
3. Put https://samkhalaf.org in the LinkedIn "Website" field (Contact info),
   in the Instagram bio, and on any other profile you hold (GitHub, YouTube
   channel "About", Credly). Links from those profiles are the strongest
   signal that this is the official Sam Khalaf page. If you add profiles,
   send me the addresses and I will add them to the sameAs list.
4. Test https://samkhalaf.org/ in Google's Rich Results Test
   (search.google.com/test/rich-results) and in validator.schema.org; both
   should show Person, ProfilePage, FAQPage and no errors. Test one case-study
   page too (TechArticle + BreadcrumbList).
5. Paste the address into LinkedIn's post box once to refresh its preview, and
   post it: a public LinkedIn post linking to samkhalaf.org is a backlink.
6. Keep the site changing: each new project page or updated date in
   sitemap.xml tells Google the site is maintained.

COMMON EDITS
- Add a job:            copy one <article class="role"> block in index.html,
                        Experience (newest first). The "Current" chip is
                        <span class="role-now">. Mirror it in resume/index.html.
- Add a project:        copy one <article class="project"> block in index.html
                        and one projects/<slug>/index.html folder (copy the
                        nearest one and change the title, text, images and
                        the canonical/og:url addresses in its <head>). Add the
                        new address to sitemap.xml and a card to the
                        "project-index" nav.
- Add a video:          copy one <div class="video"> block and change the
                        YouTube id in data-video and the two links.
- Add a certificate:    put the image and its 360px "-thumb" version in
                        assets/, copy one <a class="cert"> under its issuer in
                        index.html, and update the counts (the issuer line,
                        the "All 61" summary, the "61" in the facts strip).
                        Certificates without an image use <div class="cert
                        no-img"> (the Bluebeam group shows how).
- Add an article:       copy one articles/<slug>/ folder, rename it, change
                        the title, description, dates, body and canonical/
                        og:url in <head>; add a card to the home Articles
                        section and the articles index, an <item> to
                        feed.xml and a <url> to sitemap.xml. Keep the
                        author box; it is what ties the article to you.
- Add a recommendation: copy one <figure class="quote"> block.
- Replace an image:     export it as WebP with the same file name and width.
- Portrait:             assets/sam-khalaf-headshot-400.webp and -800.webp
                        (square). og-image.png carries the same photo.
- Résumé:               replace assets/docs/Sam_Khalaf_resume.pdf, change the
                        ?v=20261228 version tag wherever the PDF is linked,
                        and update resume/index.html to match.
- Location or title:    search all index.html files for "West Valley",
                        "Litchfield Park" and "Project Specialist II"; they
                        appear in the visible page, the meta tags and the
                        JSON-LD blocks.
- After an update:      change the date in sitemap.xml, the footer line, and
                        "dateModified" in the JSON-LD blocks.
- Colors and type:      section 2 of styles.css. The palette is ivory
                        (--bg), charcoal (--ink) and champagne gold
                        (--accent for rules and dots, --accent-ink for gold
                        text and links, --gold on dark backgrounds).
                        --serif is Cormorant; weights 500 to 600 are used.
- Paper grain:          the faint texture over the whole page is body::after
                        in section 21 of styles.css; delete that rule to
                        remove it.
- About page:           about/index.html. The biography includes the United
                        Way webmaster line from your LinkedIn; cut it if you
                        would rather keep the site strictly professional.
- Timeline:             <div class="tl"> at the top of Experience. Each bar is
                        an <a> with --s (start) and --e (end) column numbers:
                        column 1 = Sep 2019, 12 columns per year, 88 in all.
                        A new job starting Mar 2027 would be --s:91.
- Projects on home:     projects 1 and 2 are full articles; 3 to 5 are
                        compact cards (<article class="pcard">). Swap which
                        ones are flagship by moving the markup.
- Credential filter:    the chips above the certificate groups filter by
                        issuer; each chip's data-filter is a group id.
- Signal path:          the schematic in Skills is plain HTML in index.html
                        (<div class="signal">); its moving dot is CSS.
- Highlights / flows:   the three key numbers under each project and the flow
                        diagrams on the case-study pages are ordinary HTML
                        (<ul class="highlights">, <div class="flow">).
- Pull quote:           <section class="pullquote"> between Experience and
                        Projects; swap the text and the attribution.
- Hero live tile:       section 6b of script.js (the "live" plant tile drifts
                        around 44.0 °F and PUE 1.18; it is simulated).
- The demo:             section 7 of script.js. DISPLAYS holds what each tab
                        shows; SCENARIOS holds the step-by-step fault sequences.
