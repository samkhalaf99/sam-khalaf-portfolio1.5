SAM KHALAF — PORTFOLIO
======================

Upload the contents of this folder to the web root of samkhalaf.org, keeping
the structure as it is:

    index.html        page content
    styles.css        all styling (tokens for color, type, spacing are at the top)
    script.js         menu, image viewer, reading progress, reveal, pointer light,
                      hero background, HMI demo
    404.html          shown by the host when an address does not exist
    robots.txt        tells search engines where the sitemap is
    sitemap.xml       one entry: the page and the date it last changed
    og-image.png      link preview shown by LinkedIn, Slack, iMessage
    assets/           optimized images, logos, certificates, icons
    assets/docs/      the original project documents (PDF and DOCX), unchanged
    assets/fonts/     self-hosted fonts and their licences

It is a static site: no build step and no dependencies. The only outside
requests are the three YouTube players in the fastening-cell project and
their preview pictures.
Double-click index.html to preview it locally. The videos need the published
site: YouTube refuses to play inside a page opened straight from a folder.

BEFORE YOU PUBLISH
- If the site is not served from https://samkhalaf.org/, update that address
  in the <head> of index.html (canonical, og:url, og:image, and the JSON-LD).
- Résumé: assets/docs/sam-khalaf-resume.pdf is your own file. To update it,
  save the new PDF under the same name in the same place.

PAGE ORDER
  Introduction (picture, role, credential badges, four accomplishments)
  Skills by layer  >  Interactive demo  >  Selected work  >  Experience  >
  Credentials  >  Education  >  Endorsements  >  Contact

COMMON EDITS
- Add a job:          copy one <article class="role"> block in Experience (newest
                      first), set its length in the "role-length" chip, and update
                      the count and total in that section's header note.
- Add a project:      copy one <article class="project flagship"> block for a
                      featured project, or one <article class="project minor">
                      for supporting work.
- Move a callout:     each numbered marker on a lead image is a <span class="callout">
                      with left and top in percent; its text is the matching
                      line in the <ol class="legend"> below the image.
- Add a video:        copy one <figure class="shot video"> block and change the
                      YouTube id in data-video and in the two links.
- Add a document:     put the file in assets/docs/ and copy one <li> in that
                      project's "Original documents" list.
- Add a certificate:  copy one <li class="cert-card"> block under its issuer, put
                      the image and its 360px "-thumb" version in assets/, and
                      update the counts (the issuer, the heading, the opening).
                      Each issuer shows four and a "+N more" tile; cards after
                      the fourth carry the class "cert-extra".
- Add an endorsement: copy one <figure class="quote"> block in Endorsements.
- Replace an image:   export it as WebP with the same file name and width
                      (the number in the name), and it drops straight in.
                      Screenshots sent as originals (PNG, full size) will look
                      sharper than the small copies some of these were made from.
- New domain:         change https://samkhalaf.org in index.html (canonical, og:url,
                      og:image, the JSON-LD block), robots.txt, and sitemap.xml.
- After an update:    change the date in sitemap.xml and in the footer line.
- Footer date:        the rights line is the <p class="footer-legal"> at the end of
                      index.html; change the date there when you update the site.
- Overall size:       one number sets the scale of the whole page: font-size on
                      html in section 3 of styles.css (93.75% now; 100% is larger,
                      87.5% is smaller).
- Change colors:      section 2 of styles.css. --accent, --accent-2 and
                      --accent-3 make the cyan-to-violet gradient; the --h-*
                      tokens color the plant display.
- Change the demo:    section 6 of script.js. DISPLAYS holds what each tab shows,
                      SCENARIOS holds the step-by-step fault sequences.
