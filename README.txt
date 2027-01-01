SAM KHALAF — PORTFOLIO (samkhalaf.org), version 18 (Jan 1, 2027)
=================================================

CHANGES IN VERSION 18 (January 1, 2027)
- Eight of the ten Bluebeam University credentials now show the real stamp of
  completion (assets/sam-khalaf-bluebeam-<slug>-certificate.webp, with the PDF
  in assets/docs/certificates/cert-bluebeam-<slug>.pdf and a Verify link to
  verify.skilljar.com). Their old record-card addresses 301 to the new files
  (_redirects, section 3). Document Editing and Manipulation and Processing
  Document Content still show record cards until their PDFs are sent.
- New issuer group "Bosch" (certs-bosch) with two training certificates from
  December 7, 2026: Oracle Primavera P6 PPM Professional Advanced Features and
  Oracle Database XE 11gR2 Jump Start Guide. Square issuer logo:
  assets/logo-bosch-mark.webp. Counts are now 63 credentials / 61 in the PDF
  bundle, whose cover sheet was rebuilt (two columns, Bluebeam and Bosch listed).
- Form Editing and Creation, and the two Bosch certificates, come from
  484 px screenshots upscaled to 1600 px; replace them from PDFs when available
  (same file names).

This folder is flat on purpose: every page is one file at the top level and
assets/ is the only folder. That is what GitHub's web uploader can take in
one go.

HOSTING: Netlify. The GitHub repo samkhalaf99/sam-khalaf-portfolio1.5 (branch
main) is connected to the Netlify site samportfolio00.netlify.app, which serves
samkhalaf.org (DNS at GoDaddy: A 75.2.60.5, www CNAME to the netlify.app
name). A push to main is live in about a minute. The _redirects and _headers
files are Netlify configuration and deploy with the site.

URL CONVENTION — READ THIS BEFORE ADDING OR LINKING A PAGE
Every page is reached WITHOUT the .html extension:
    https://samkhalaf.org/about          not  /about.html
    https://samkhalaf.org/              not  /index.html
    https://samkhalaf.org/credential-ignition-gold
Netlify serves about.html for /about by itself. The file names keep .html; only
the addresses drop it. The whole site agrees on this (Dec 30, 2026):
  - every internal link is root-relative and extensionless: href="/about",
    href="/#projects", href="/credentials#certs-procore"; the home page is "/"
  - every <link rel="canonical">, og:url, JSON-LD "url"/"@id"/"item",
    sitemap.xml <loc>, feed.xml <link>/<guid>, search.json "u" and llms.txt
    address is extensionless
  - _redirects holds one forced 301 per page (/about.html -> /about, and
    /index.html -> /), so the old .html addresses, and anyone who typed or
    bookmarked them, land on the one canonical address. Netlify also sends
    /about/ to /about on its own.
When you add a page (project, article, credential) do all four:
  1. create <slug>.html with canonical/og:url = https://samkhalaf.org/<slug>
  2. link to it everywhere as href="/<slug>" (never "./<slug>.html")
  3. add <url><loc>https://samkhalaf.org/<slug></loc>...</url> to sitemap.xml
  4. add the line   /<slug>.html  /<slug>  301!   to _redirects
Never write "./something.html" in a link again: that address would work, but
it would be a second copy of the page in Google's eyes, which is exactly the
problem this convention fixed.

    index.html                  home
    about.html                  biography (AboutPage + full Person schema)
    resume.html                 résumé as a web page, with the PDF download
    credentials.html            all 63 credentials with certificate records
    projects.html               index of the five case studies
    project-*.html              the five case-study pages
    articles.html               articles index
    article-*.html              the four technical articles
    glossary.html               35 SCADA / BMS / PLC terms
    west-valley-phoenix.html    location page
    404.html                    shown by the host when an address does not exist
    styles.css, script.js       all styling and behavior
    robots.txt, sitemap.xml     for search engines (sitemap has pages, images, videos)
    feed.xml                    RSS feed of the articles
    llms.txt, humans.txt        plain-text site summary / credits
    favicon.ico, og-image.png   search-result icon, link preview
    _headers                    Netlify cache / security headers
    _redirects                  Netlify 301 rules: www -> apex, and every
                                /<page>.html -> /<page> (see URL CONVENTION)
    README.txt, SEO-PLAYBOOK.txt
    assets/                     images, logos, certificates, icons
    assets/docs/                résumé PDF and the project documents
    assets/fonts/               self-hosted fonts and licences

UPLOADING TO GITHUB (samkhalaf99/sam-khalaf-portfolio1.5)
1. In the repository, click "Add file" > "Upload files".
2. In your unzipped folder, select ALL the files at the top level (Ctrl+A /
   Cmd+A) and drag them onto the upload box. These replace the old copies
   with the same names (index.html, styles.css, script.js, sitemap.xml ...).
3. Then drag the assets FOLDER itself onto the same upload box (do not open
   it and select the files inside; drag the folder). GitHub keeps the
   folder structure, adds the new files (fonts, favicons, headshots, WebP
   logos) and keeps everything already there, so the certificates are safe.
4. Commit.
5. One-time cleanup, in the repository (click a file > trash icon > commit),
   delete these leftovers from the earlier upload; they are duplicates with
   broken links and would be indexed as junk pages:
      index (1).html through index (15).html
      download, download (16)
      Sam_Khalaf_resume.pdf at the top level (the résumé lives in assets/docs/)
6. The site is served by Netlify (see HOSTING above), not GitHub Pages; the
   custom domain is set in the Netlify dashboard (Domain management). Every
   address on the site (canonical links, sitemap, structured data) is written
   as https://samkhalaf.org/..., so that domain must stay the primary one.

Static site: no build step, no dependencies, no third-party requests on load.
The only outside requests are the YouTube previews and players in the oil pan
cell project, created when a video is clicked.

PREVIEWING LOCALLY
Links are extensionless (/about), so a double-clicked file cannot follow them.
Serve the folder with something that maps /about to about.html the way
Netlify does: in a terminal, in this folder, run   npx serve .   (clean URLs
are its default) or   netlify dev   if the Netlify CLI is installed, then open
the address it prints. The videos only play on the published site.

WHAT IS IN PLACE FOR SEARCH
- Seventeen indexable pages, each with its own title, description, canonical
  address, Open Graph/Twitter card, breadcrumb and structured data. "Sam
  Khalaf" is in every title, in the home page H1, the About heading, the
  questions heading, the footer and the image alt text; the case-study pages
  carry "by Sam Khalaf" in their titles and headings.
- Image search: all 63 credentials have an image under the name
  (assets/sam-khalaf-<slug>-certificate.webp, 1600 px wide; 3 digital-only
  credentials have a record card, ...-credential.webp). Every grid thumbnail
  and page image has alt text that starts with "Sam Khalaf's", the lightbox
  captions and figure captions name him too, and sitemap.xml lists the image
  of each credential page plus all 63 on credentials.html. See "GOOGLE
  IMAGES" in SEO-PLAYBOOK.txt for the Search Console steps.
- One address per page: _redirects sends www to the apex (301) and every
  /<page>.html to /<page> (301), and the canonical tags, sitemap, feeds and
  structured data all use the extensionless address. Before Dec 30, 2026 the
  canonical tags and sitemap said .html while the links said /about, so Google
  saw two addresses for every page; keep them agreeing (URL CONVENTION above).
- IndexNow: the file 64bb84f9eed84e8bd36e1db7686f3cb6.txt at the site root is the IndexNow key
  (Bing, DuckDuckGo, Yandex, Naver read it). Keep it. To tell those engines
  about a changed page immediately, open in a browser:
  https://api.indexnow.org/indexnow?url=https://samkhalaf.org/PAGE&key=64bb84f9eed84e8bd36e1db7686f3cb6
  (PAGE without .html, e.g. .../indexnow?url=https://samkhalaf.org/about&key=...)
  Google does not use IndexNow; it needs Search Console.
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
- Your YouTube channel (youtube.com/@samkhalaf99, which hosts the oil pan
  cell videos) is now in every Person sameAs list, in rel="me" links, on the
  contact card, in the footer and on the About page. Put samkhalaf.org in the
  channel's "About" links too; profile links in both directions are what
  Google uses to connect a person to a site.
- JSON-LD on the home page: WebSite, ProfilePage, Person (sameAs to LinkedIn,
  Wikipedia, YouTube, Instagram and GitHub, home location Litchfield Park / West Valley with
  coordinates, a disambiguatingDescription separating you from other people
  named Sam Khalaf), every credential group, the five projects, the videos and
  a six-question FAQ including "Where is Sam Khalaf based?".
- Case-study pages: TechArticle + BreadcrumbList + Person. Résumé page:
  WebPage + Person. All of them reference the same Person @id, so Google sees
  one entity across the site.
- geo.region / geo.placename meta tags (US-AZ, Litchfield Park, West Valley).
- Site mark: a serif "S" in ivory with a gold dot on a charcoal rounded
  square. assets/mark.svg (with the gold hairline frame) is the logo in the
  header, the footer and the share cards; assets/favicon.svg (no frame, it
  smears at tab size) is the browser-tab icon, with favicon.ico (16/32/48),
  favicon-96/192/512.png, apple-touch-icon.png and site.webmanifest for
  Android. The S fills the tile (cap height 72% of the square) so the
  framed icon reads as large as the tab icon. favicon-maskable-192/512.png
  are the Android home-screen icons: charcoal to the edges with the mark
  inside the launcher's safe zone, so the phone cuts its own circle or
  squircle out of the charcoal instead of floating the small tile on an
  ivory square; the manifest's background_color is charcoal for the same
  reason. The source is tools/icon.py in the build kit; to swap the mark,
  replace those files with the same names and sizes.
- Photos: the portrait is served from sam-khalaf-headshot-400/800/864.webp
  with srcset, so each screen gets the size it needs (864 is the full
  resolution of the photo). Header avatar 96/160, author boxes and the
  résumé card 160/400. Replace all of them together when the photo changes.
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
  text compression and long cache lifetimes. Netlify compresses by itself and
  _headers sets the cache lifetimes.

AFTER YOU PUBLISH — DO THESE, IN ORDER
1. Google Search Console (search.google.com/search-console): add the property
   "samkhalaf.org" (Domain type), verify with the DNS TXT record, then submit
   https://samkhalaf.org/sitemap.xml and run "URL inspection" > "Request
   indexing" for https://samkhalaf.org/ and https://samkhalaf.org/resume.
   (Done Dec 30, 2026. After the switch to clean URLs, resubmit the sitemap
   and request indexing again for the extensionless addresses; the old .html
   ones will show as "Page with redirect", which is correct.)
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
                        <span class="role-now">. Mirror it in resume.html.
- Add a project:        copy one <article class="project"> block in index.html
                        and one project-<slug>.html file (copy the nearest
                        one and change the title, text, images and the
                        canonical/og:url addresses in its <head>, written
                        without .html). Add the new address to sitemap.xml,
                        a 301 line to _redirects (URL CONVENTION), a card to
                        projects.html and one to the "project-index" nav;
                        link to it as href="/project-<slug>".
- Add a video:          copy one <div class="video"> block and change the
                        YouTube id in data-video and the two links.
- Add a certificate:    export the certificate as WebP, 1600 px wide, named
                        assets/sam-khalaf-<slug>-certificate.webp, plus a
                        360 px copy named ...-certificate-thumb.webp (the
                        "sam-khalaf" in the file name is deliberate: Google
                        Images reads file names). Put a PDF of it in
                        assets/docs/certificates/cert-<slug>.pdf, copy one
                        <div class="cert"> under its issuer in index.html and
                        credentials.html, write the alt text in the same
                        form as its neighbours ("Sam Khalaf's <name>
                        certificate (<issuer>, <Mon YYYY>)"), and update the
                        counts (the issuer line, the "All 63" summary, the
                        "63" in the facts strip, "All 61 certificates" on the
                        download block). A credential that was issued
                        digitally with no certificate picture gets a record
                        card instead (assets/sam-khalaf-<slug>-credential.webp,
                        drawn in the site's style with the issuer, date and
                        certificate number; the two remaining Bluebeam record
                        cards show how), so
                        that every credential page has an image to index. To
                        refresh the bundle assets/docs/Sam-Khalaf-
                        certifications.pdf, merge the single PDFs in the
                        order of the page (any PDF tool). The earlier
                        assets/cert-*.webp files are not used by any page any
                        more and can be deleted.
- Certificate wall:     the twelve cards in <div class="cert-wall"> on
                        index.html are hand-picked; swap a file name and
                        caption to feature a different certificate.
- Social cards:         every page has its own 1200x630 share image in
                        assets/og/ (the home page uses og-image.png). When a
                        page's title or picture changes, replace its card
                        with a new 1200x630 JPEG of the same name; the
                        <meta property="og:image"> in the page's <head>
                        points at it.
- Contact card:         assets/docs/Sam-Khalaf.vcf is the "Save contact"
                        file (name, title, phone, email, site, photo). Edit
                        it in any text editor; keep the PHOTO line intact.
- Find boxes:           the credentials filter and the glossary have a
                        search box (input[data-find]); nothing to maintain.
- Recommendations:      each <figure class="quote"> shows its first
                        paragraph and keeps the rest inside <details
                        class="quote-more">. The first card is featured
                        (wider, larger type); put the strongest quote first.
- Credential pages:     every one of the 63 credentials has its own page,
                        credential-<name>.html (63 files), with the
                        certificate image (or record card), its PDF, issuer,
                        date, what it covers and links to the work that uses
                        it. Each page's image is its primaryImageOfPage, with
                        an ImageObject record (name, caption, size, thumbnail,
                        creator) that names Sam Khalaf, and the image file
                        itself carries IPTC/XMP credit metadata (creator,
                        credit line, copyright, web statement = the page). A
                        new certificate added to the credentials page (see
                        "Add a certificate") needs a page too: copy the
                        nearest credential-*.html, change the texts, image and
                        PDF names and the canonical/og:url (no .html), add it
                        to sitemap.xml with an <image:image> entry, and add
                        its 301 line to _redirects (URL CONVENTION).
- Site search:          Ctrl/Cmd+K or "/" opens a search over every page,
                        home section, project, article, glossary term and
                        certificate. The index is search.json, rebuilt by the
                        build kit from the pages themselves; after a manual
                        edit to a page the search still works, it just won't
                        know the new text until the next build.
- Arabic summary:       the About page ends with a short Arabic section
                        (lang="ar", dir="rtl") and the Person schema carries
                        the Arabic name; edit the text in about.html directly.
- Recruiter panel:      <section class="quick"> on index.html, under the facts
                        strip: role, base, credentials, stack, and the four
                        buttons (résumé, certificates, vCard, email). Keep it
                        to four rows; it is meant to be read in a minute.
- Page titles:          keep every <title> under about 64 characters so Google
                        shows it whole; the role is written "SCADA & Controls
                        Engineer" everywhere (site, LinkedIn, vCard).
- Career chart:         <div class="tl"> on index.html. Rows are listed top
                        (newest) to bottom (degree). Each bar has --s and --e
                        grid columns (column 1 = Sep 2019, 12 per year, 88 in
                        all); the dashed step in a row runs from that bar's
                        end (--s) to the start of the bar above (--e). A new
                        role goes in as a new top row with class tl-l6 and
                        tl-now; demote the old top row to tl-l5 and remove
                        tl-now from it.
- Add an article:       copy one article-<slug>.html file, rename it, change
                        the title, description, dates, body and canonical/
                        og:url in <head> (no .html); add a card to the home
                        Articles section and articles.html, an <item> to
                        feed.xml, a <url> to sitemap.xml and a 301 line to
                        _redirects (URL CONVENTION). Keep the author box; it
                        is what ties the article to you.
- Add a recommendation: copy one <figure class="quote"> block.
- Replace an image:     export it as WebP with the same file name and width.
- Portrait:             assets/sam-khalaf-headshot-96/160/400/800.webp
                        (square). The hero and the About page show it in an
                        arch (4:5 crop, styles.css .portrait-frame and
                        .about-side .card img); og-image.png carries the same
                        photo. Nothing overlays the photo; the caption sits
                        under it (figcaption.portrait-cap).
- Résumé:               replace assets/docs/Sam_Khalaf_resume.pdf, change the
                        ?v=20261228 version tag wherever the PDF is linked,
                        and update resume.html to match.
- Location or title:    search all .html files for "West Valley",
                        "Litchfield Park" and "Project Specialist II"; they
                        appear in the visible page, the meta tags and the
                        JSON-LD blocks.
- After an update:      change the date in sitemap.xml, the footer line, and
                        "dateModified" in the JSON-LD blocks. If you change
                        styles.css or script.js by hand, also change the
                        ?v= tag where each page links them (any new value):
                        _headers tells browsers to keep them for a week, so a
                        browser can otherwise show a new page with the old
                        stylesheet.
                        A hard refresh (Ctrl/Cmd + Shift + R) fixes a stale
                        view on your own machine.
- Colors and type:      section 2 of styles.css. The palette is ivory
                        (--bg), charcoal (--ink) and champagne gold
                        (--accent for rules and dots, --accent-ink for gold
                        text and links, --gold on dark backgrounds).
                        --serif is Cormorant; weights 500 to 600 are used.
- Paper grain:          the faint texture over the whole page is body::after
                        in section 21 of styles.css; delete that rule to
                        remove it.
- About page:           about.html (served at /about). The biography includes the United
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
