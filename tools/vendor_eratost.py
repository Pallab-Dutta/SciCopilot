"""Vendor Eratost's real landscape components into the scicoagent.com homepage (2026-12-23).

    python3 tools/vendor_eratost.py [--eratost ../path/to/Eratosthenes] [--session path/to/session.json]

Defaults assume the sibling checkouts under Downloads (this repo at OpenCode/Project). tools/ is not deployed.
Writes (all checked in, so the site needs nothing from the Eratost repo at run time):
  js/lkg-background.js     the Living Knowledge Grid (three.js) from Eratost's homepage (web/index.html), unchanged
                           except: the scroll story is pinned at its opening state (progress 0: the landscape with its
                           hills, contour colours, paper dots and hover-raised bumps; no pin, path or story frames),
                           the story ends at the page top (so the 3D view scrolls up with the hero for 0.9 screens,
                           then the flat grid stays behind the page, as on Eratost), a window.LKG_PRE(CFG, PEAKS) hook runs before the grid is built, hover is ignored over .no-land
                           elements (cards, nav, sections), and a tap raises hills on phones too.
  js/knowledge-landscape.js  Eratost's Knowledge Landscape renderer (web/js/landscape.js), unchanged.
  index.html (between the lkg-stubs markers)  the story's hidden elements the script reads.
  assets/sample-landscape.json  one real search's map: the topic map (papers, topics, contours, named gaps) and the
                           papers' public details (title, year, venue, link), from a saved Eratost session.
Re-run after the Eratost homepage or renderer changes, to keep the copies identical.
"""
import argparse
import json
import os
import re

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser()
ap.add_argument("--eratost", default=os.path.join(HERE, "..", "..", "SciCoauthor", "SciCoagent", "Sci-Cosearch", "Eratosthenes"))
ap.add_argument("--session", default=os.path.join(HERE, "..", "..", "session1.json"))
a = ap.parse_args()
web = os.path.join(a.eratost, "web")


def rep(s, old, new, count=1):
    assert s.count(old) == count, (s.count(old), old[:90])
    return s.replace(old, new)


# ---------------------------------------------------------------- the background
page = open(os.path.join(web, "index.html"), encoding="utf-8").read()
i = page.index("<script>\n// ===================== CONFIG")
js = page[i + len("<script>\n"):page.index("</script>", i)]
js = rep(js, "function storyEnd() { return SPACE.offsetTop + SPACE.offsetHeight - innerHeight; }",
         "function storyEnd() { return 0; }   // scicoagent.com: no scroll story; the page starts where Eratost's story ends")
js = rep(js, "function scrollP() { const h = storyEnd(); return h>0 ? clamp01(scrollY/h) : 0; }",
         "function scrollP() { return 0; }   // scicoagent.com: the story stays at its opening state (the interactive landscape)")
js = rep(js, "target.closest('#panel, #toggle, #navwrap, #site')", "target.closest('#panel, #toggle, #navwrap, #site, .no-land')")
js = rep(js, "if (hovering && s < 0.02 && (!isTouch || sAll >= 0.33)) {", "if (hovering && s < 0.02) {   // scicoagent.com: taps raise hills on phones too")
js = rep(js, "initJourney(); applyRamp(); applyColors(); applyText(); buildGrid();",
         "if (window.LKG_PRE) window.LKG_PRE(CFG, PEAKS);   // scicoagent.com: the page may adjust CFG / PEAKS before the grid is built\n"
         "initJourney(); applyRamp(); applyColors(); applyText(); buildGrid();")
js = rep(js, "document.body.appendChild(renderer.domElement);",
         "document.body.appendChild(renderer.domElement); renderer.domElement.id = 'lkg-canvas'; renderer.domElement.setAttribute('aria-hidden', 'true');")
# the story's elements are mounted hidden (lkg-stubs in index.html): every lookup the script makes finds its element
ids = sorted(set(re.findall(r"getElementById\('([\w-]+)'\)", js)))
head = ("/* Eratost's Living Knowledge Grid, vendored by tools/vendor_eratost.py from the Eratost homepage "
        "(web/index.html). Do not edit here: change Eratost and re-run the script.\n"
        "   Needs three.js r128 loaded first and the hidden story elements: " + " ".join(ids) + " */\n")
open(os.path.join(HERE, "js", "lkg-background.js"), "w", encoding="utf-8").write(head + js)

# the story markup the script reads (hidden), straight from the Eratost page
s0 = page.index('<div id="tag"></div>'); s1 = page.index('<div id="storyhold"></div>') + len('<div id="storyhold"></div>')
stubs = page[s0:s1]
stubs = re.sub(r'<span class="hero__mark" id="heroMark"[^>]*></span>', '', stubs)   # no Eratost logo animation here
# elements the script looks up that live outside that block on Eratost (its nav, hint, logo, shadow): stand-ins
have = set(re.findall(r'id="([\w-]+)"', stubs))
stubs += "\n" + "".join(f'<div id="{i}"></div>' for i in ids if i not in have)
idx_path = os.path.join(HERE, "index.html")
idx = open(idx_path, encoding="utf-8").read()
a0, a1 = "<!-- lkg-stubs:start -->", "<!-- lkg-stubs:end -->"
idx = idx[:idx.index(a0) + len(a0)] + "\n" + stubs + "\n" + idx[idx.index(a1):]
open(idx_path, "w", encoding="utf-8").write(idx)

# ---------------------------------------------------------------- the renderer
src = open(os.path.join(web, "js", "landscape.js"), encoding="utf-8").read()
open(os.path.join(HERE, "js", "knowledge-landscape.js"), "w", encoding="utf-8").write(
    "/* Eratost's Knowledge Landscape renderer, vendored unchanged by tools/vendor_eratost.py from web/js/landscape.js. */\n" + src)

# ---------------------------------------------------------------- the sample map
d = json.load(open(a.session, encoding="utf-8"))
tm = d["topic_map"]
norm = lambda t: re.sub(r"[^a-z0-9]+", " ", (t or "").lower()).strip()
pubs = {norm(p.get("title")): p for p in (d.get("publications") or {}).get("papers", [])}
papers = {}
for p in tm["points"]:
    q = pubs.get(norm(p.get("title")))
    if q:
        papers[norm(p["title"])] = {"title": q.get("title"), "year": q.get("year"), "link": q.get("link") or q.get("url"),
                                    "publisher": q.get("publisher") or q.get("venue"),
                                    "authors": q.get("authors") if isinstance(q.get("authors"), str) else ", ".join(q.get("authors") or [])}
keep = {k: tm[k] for k in ("points", "clusters", "gaps", "grid", "peaks", "method", "n_points", "projection") if k in tm}
# author pins as Eratost's backend places them (pipeline.author_pins): the relevance-weighted mean of the author's
# own papers on this map. The saved session has no author IDs, so papers are matched by the full name (accents and
# punctuation folded) in each paper's author list. Top 6 by fit, so the small map stays readable.
import unicodedata
fold = lambda t: " ".join(re.sub(r"[^a-z ]+", " ", unicodedata.normalize("NFKD", t or "").encode("ascii", "ignore").decode().lower()).split())
pos = {norm(p.get("title")): (i, p) for i, p in enumerate(tm["points"])}
pins = []
for rank, au in enumerate(sorted(d.get("authors") or [], key=lambda x: -(x.get("fit") or 0)), 1):
    n, anchors, mine = fold(au.get("name")), [], []
    for q in (d.get("publications") or {}).get("papers", []):
        hit = pos.get(norm(q.get("title")))
        if hit and any(fold(x) == n for x in str(q.get("authors") or "").split(",")):
            anchors.append((max(q.get("ai_score") or 0.5, 0.05), hit[1]["x"], hit[1]["y"])); mine.append(hit[0])
    if not anchors:
        continue
    W = sum(w for w, _, _ in anchors)
    pins.append({"name": au.get("name"), "rank": rank, "fit": au.get("fit"), "institution": au.get("institution") or "",
                 "h_index": au.get("h_index"), "citations": au.get("citations"), "points": mine, "n": len(mine),
                 "x": round(sum(w * x for w, x, _ in anchors) / W, 4), "y": round(sum(w * y for w, _, y in anchors) / W, 4)})
    if len(pins) >= 6:
        break
out = {"query": d.get("base_query"), "topic_map": keep, "papers": papers, "author_pins": pins,
       "source": "A saved Eratost search (public OpenAlex / arXiv records only)."}
open(os.path.join(HERE, "assets", "sample-landscape.json"), "w", encoding="utf-8").write(json.dumps(out, ensure_ascii=False, separators=(",", ":")))
print("vendored:", len(js), "bytes of background,", len(src), "bytes of renderer;", len(tm["points"]), "papers,",
      len(tm.get("gaps", [])), "gaps,", len(papers), "with details;", len(pins), "author pins; stubs for", len(ids), "elements")
