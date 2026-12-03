#!/usr/bin/env python3
"""interlink.py: connect a portfolio page to the rest of the web.

Adds outbound links to employers, school, certifiers, vendors and standards bodies:
  1. organisation names (roles, education, credential issuers)
  2. skill and tool pills (Ignition, Studio 5000, TIA Portal, BACnet, OPC UA, ...)
  3. first mention of each vendor in running text
  4. JSON-LD: url on every Organization, sameAs links on knowsAbout
  5. an "Around the web" directory in the footer
Everything else in the page is left untouched.

Usage: python interlink.py index.html [out.html]   (default: index.linked.html)
"""
import html, json, re, sys
from pathlib import Path

TODAY, TODAY_LONG = "2026-12-03", "December 3, 2026"
IGN = "https://inductiveautomation.com/ignition/"
STU = "https://www.rockwellautomation.com/en-us/products/software/factorytalk/designsuite/studio-5000.html"
TIA = "https://www.siemens.com/global/en/products/automation/industry-software/automation-software/tia-portal.html"
BAC, VEC, W = "https://www.bacnet.org/", "https://www.vector.com/", "https://en.wikipedia.org/wiki/"
ROCK, SIEM = "https://www.rockwellautomation.com/", "https://www.siemens.com/"

ORGS = {  # name prefix -> homepage
    "Bosch Building Technologies": "https://www.boschbuildingtechnologies.com/",
    "Robert Bosch": "https://www.bosch.us/",
    "RoviSys": "https://www.rovisys.com/",
    "American Axle": "https://www.aam.com/",
    "Applus": "https://www.applus.com/global/en/about-us/our-brands/applus+-reliable-analysis",
    "University of Michigan": "https://umdearborn.edu/",
    "Inductive Automation": "https://inductiveautomation.com/",
    "Procore": "https://www.procore.com/",
    "Nachi": "https://www.nachirobotics.com/",
    "360training": "https://www.360training.com/",
    "IBM": "https://www.ibm.com/",
    "Google": "https://grow.google/certificates/",
    "Microsoft": "https://www.microsoft.com/",
    "Udemy": "https://www.udemy.com/",
    "LinkedIn Learning": "https://www.linkedin.com/learning/",
    "Starweaver": "https://www.coursera.org/",
}
TECH = {  # lower-case pill text -> url
    "ignition scada/hmi": IGN, "ignition perspective": IGN, "ignition vision": IGN, "ignition gateway": IGN,
    "perspective": IGN, "vision": IGN, "studio 5000": STU, "allen-bradley studio 5000": STU, "rslogix 5000": STU,
    "factorytalk": ROCK, "siemens tia portal": TIA, "tia portal": TIA, "step 7": TIA, "wincc": TIA, "s7-1500": TIA,
    "bacnet/ip": BAC, "bacnet ms/tp": BAC, "modbus tcp": "https://modbus.org/", "opc ua": "https://opcfoundation.org/",
    "mqtt": "https://mqtt.org/", "ethernet/ip": "https://www.odva.org/", "profinet": "https://www.profibus.com/",
    "autocad electrical": "https://www.autodesk.com/products/autocad/overview", "eplan electric p8": "https://www.eplan.com/",
    "matlab/simulink": "https://www.mathworks.com/", "vector canoe": VEC, "canalyzer": VEC, "canape": VEC,
    "etas inca": "https://www.etas.com/", "python": "https://www.python.org/",
}
PROSE = {  # first mention in running text (raw HTML spelling) -> url
    "Inductive Automation": ORGS["Inductive Automation"], "Allen-Bradley": ROCK, "Rockwell": ROCK, "Siemens": SIEM,
    "Cisco Packet Tracer": "https://www.netacad.com/cisco-packet-tracer", "Rohde &amp; Schwarz": "https://www.rohde-schwarz.com/",
    "Texas Instruments": "https://www.ti.com/", "Procore": ORGS["Procore"], "Nachi": ORGS["Nachi"], "RoviSys": ORGS["RoviSys"],
    "AutoCAD Electrical": TECH["autocad electrical"], "EPLAN Electric P8": TECH["eplan electric p8"],
    "MATLAB/Simulink": TECH["matlab/simulink"],
}
KNOW = {  # JSON-LD knowsAbout entries -> sameAs
    "SCADA/HMI development": W + "SCADA", "PLC programming": W + "Programmable_logic_controller",
    "Data center BMS/EMS": W + "Building_management_system", "BMS/EPMS": W + "Building_management_system",
    "BACnet/IP": W + "BACnet", "Modbus TCP": W + "Modbus", "OPC UA": W + "OPC_Unified_Architecture", "MQTT": W + "MQTT",
    "EtherNet/IP": W + "EtherNet/IP", "Profinet": W + "Profinet", "Python": W + "Python_(programming_language)",
    "SQL": W + "SQL", "EMC testing": W + "Electromagnetic_compatibility", "Rockwell Studio 5000": STU,
    "Siemens TIA Portal": TIA, "Ignition Perspective": IGN, "Ignition Vision": IGN,
}
FOOT = {
    "Where I have worked": [("Bosch Building Technologies", ORGS["Bosch Building Technologies"]), ("RoviSys", ORGS["RoviSys"]),
        ("American Axle & Manufacturing", ORGS["American Axle"]), ("Applus+ Reliable Analysis", ORGS["Applus"]), ("Robert Bosch", ORGS["Robert Bosch"])],
    "School and certifiers": [("University of Michigan-Dearborn", ORGS["University of Michigan"]), ("Inductive Automation", ORGS["Inductive Automation"]),
        ("Procore", ORGS["Procore"]), ("Nachi Robotic Systems", ORGS["Nachi"]), ("360training", ORGS["360training"]), ("IBM", ORGS["IBM"]),
        ("Udemy", ORGS["Udemy"]), ("LinkedIn Learning", ORGS["LinkedIn Learning"])],
    "Platforms and standards": [("Ignition", IGN), ("Studio 5000", STU), ("TIA Portal", TIA), ("BACnet", BAC), ("OPC Foundation", TECH["opc ua"]),
        ("MQTT", TECH["mqtt"]), ("Modbus", TECH["modbus tcp"]), ("ODVA (EtherNet/IP)", TECH["ethernet/ip"]), ("PROFINET", TECH["profinet"]),
        ("Cisco Packet Tracer", PROSE["Cisco Packet Tracer"])],
}
CSS = r"""<style>
/* interlink.py: outbound links */
a.ext{text-underline-offset:.18em}
a.ext::after{content:"\2197";font-size:.72em;margin-inline-start:.2em;opacity:.7}
a.tl{color:inherit;text-decoration:none}
a.tl:hover,a.tl:focus-visible{text-decoration:underline;text-underline-offset:.18em}
.footer-web{grid-column:1/-1;padding-block:1.25rem}
.footer-web h2{font-size:1rem;margin:0 0 .9rem}
.footer-web h3{font-size:.95rem;margin:0 0 .4rem}
.footer-web-grid{display:grid;gap:1.25rem 2rem;grid-template-columns:repeat(auto-fit,minmax(15rem,1fr))}
.footer-web ul{list-style:none;margin:0;padding:0;display:grid;gap:.3rem}
</style>
"""
PROTECT = re.compile(r'(<!--.*?-->|<head\b.*?</head>|<script\b.*?</script>|<style\b.*?</style>|<svg\b.*?</svg>|<a\b.*?</a>|'
                     r'<h[1-6]\b.*?</h[1-6]>|<summary\b.*?</summary>|<button\b.*?</button>|<dialog\b.*?</dialog>|'
                     r'<noscript\b.*?</noscript>|<div class="marquee".*?</div>|<[^>]+>)', re.S | re.I)
LD = re.compile(r'(<script type="application/ld\+json">)(.*?)(</script>)', re.S)
PILLS = re.compile(r'(<ul class="(?:tags|svc-tools)"[^>]*>)(.*?)(</ul>)', re.S)


def a(url, text, cls="ext"):
    return (f'<a class="{cls}" href="{url}" target="_blank" rel="noopener">{text}'
            f'<span class="visually-hidden"> (opens in a new tab)</span></a>')


def org_url(name):
    n = html.unescape(name).strip()
    return next((u for k, u in ORGS.items() if n.startswith(k)), None)


def link_orgs(h):
    wrap = lambda t: a(org_url(t), t) if org_url(t) else t
    for pat in (r'(<p class="role-org">)([^<,]+)', r'(<p class="cred-issuer">)([^<]+)', r'(<h5 class="issuer-name">)([^<]+)'):
        h = re.sub(pat, lambda m: m.group(1) + wrap(m.group(2)), h)
    return h.replace("<h3>University of Michigan-Dearborn</h3>",
                     "<h3>" + a(ORGS["University of Michigan"], "University of Michigan-Dearborn") + "</h3>")


def link_pills(h):
    def li(m):
        u = TECH.get(html.unescape(m.group(1)).strip().lower())
        return f"<li>{a(u, m.group(1), 'tl')}</li>" if u else m.group(0)
    return PILLS.sub(lambda m: m.group(1) + re.sub(r"<li>([^<]+)</li>", li, m.group(2)) + m.group(3), h)


def link_prose(h):
    seen, rx = set(), re.compile("|".join(re.escape(k) for k in sorted(PROSE, key=len, reverse=True)))
    def sub(m):
        k = m.group(0)
        if k in seen:
            return k
        seen.add(k)
        return a(PROSE[k], k)
    parts = PROTECT.split(h)
    for i in range(0, len(parts), 2):  # even indexes are plain text between tags and protected blocks
        if parts[i].strip():
            parts[i] = rx.sub(sub, parts[i])
    return "".join(parts)


def enrich_jsonld(m):
    data = json.loads(m.group(2))
    def walk(o):
        if isinstance(o, dict):
            if o.get("@type") in ("Organization", "CollegeOrUniversity") and "url" not in o and org_url(str(o.get("name", ""))):
                o["url"] = org_url(o["name"])
            if o.get("@type") == "Person" and "knowsAbout" in o:
                o["knowsAbout"] = [{"@type": "Thing", "name": k, "sameAs": KNOW[k]} if k in KNOW else k for k in o["knowsAbout"]]
            if "dateModified" in o:
                o["dateModified"] = TODAY
            for v in o.values():
                walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
    walk(data)
    return m.group(1) + "\n" + json.dumps(data, indent=2, ensure_ascii=False) + "\n  " + m.group(3)


def footer_block():
    cols = "".join(f'<div><h3>{g}</h3><ul role="list">' + "".join(f"<li>{a(u, html.escape(t))}</li>" for t, u in items) + "</ul></div>"
                   for g, items in FOOT.items())
    return ('<nav class="footer-web" aria-labelledby="footer-web-title"><h2 id="footer-web-title">Around the web</h2>'
            f'<div class="footer-web-grid">{cols}</div></nav>\n      ')


def tally(s):
    return {t: len(re.findall(rf"<{t}\b", s)) - len(re.findall(rf"</{t}>", s)) for t in ("a", "li", "ul", "p", "div", "section", "article", "span")}


def main():
    src = Path(sys.argv[1])
    out = Path(sys.argv[2]) if len(sys.argv) > 2 else src.with_suffix(".linked.html")
    before = src.read_text(encoding="utf-8")
    h = link_prose(link_pills(link_orgs(before)))
    h = LD.sub(enrich_jsonld, h)
    steps = [
        ('<meta name="author" content="Sam Khalaf">', '<meta name="author" content="Sam Khalaf">\n  <meta name="referrer" content="strict-origin-when-cross-origin">'),
        ('<link rel="stylesheet" href="./styles.css">', '<link rel="stylesheet" href="./styles.css">\n  ' + CSS),
        ('<p class="footer-legal">', footer_block() + '<p class="footer-legal">'),
        ('<time datetime="2026-11-30">November 30, 2026</time>', f'<time datetime="{TODAY}">{TODAY_LONG}</time>'),
    ]
    for old, new in steps:
        if old in h:
            h = h.replace(old, new, 1)
        else:
            print(f"warning: anchor not found, skipped: {old[:50]}")
    out.write_text(h, encoding="utf-8")
    b, c = tally(before), tally(h)
    n0, n1 = len(re.findall(r"<a\b", before)), len(re.findall(r"<a\b", h))
    print(f"wrote {out}\nlinks: {n0} -> {n1} (+{n1 - n0})")
    print("tag balance unchanged" if b == c else f"CHECK TAG BALANCE: before {b} after {c}")
    if any(b.values()):
        print(f"note: your original already has unbalanced tags: { {k: v for k, v in b.items() if v} }")


if __name__ == "__main__":
    main()
