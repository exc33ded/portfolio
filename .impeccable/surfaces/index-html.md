---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface: home (index.html)

Mode: Experience. Single-page portfolio for research labs and ML hiring teams equally. Action: open a paper, the code, the CV, or send a message.

## Direction contract

THESIS: The portfolio is Fig. 1 — an embedding plot where papers, systems and skills are points placed by topic, and research and engineering overlap in one cluster. Refuses the name-hero + CTA pair + equal project cards.

OWN-WORLD: White figure ground (#fbfbf9), ink #14131a, hairline axes, tick marks and gridlines as the page grid. Viridis is the only colour and it is law: purple #440154 = research, teal #21918c = overlap, yellow-green #b5de2b = engineering. Schibsted Grotesk for UI/body (replaced Geist after the detector flagged it as overused), STIX Two Text for paper titles (journal voice), Fragment Mono only for ticks, coordinates, dates, venues, tech stacks. Every caption "Fig. n —" in the sans with a bold label. Subfigure labels (a)(b)(c) select screenshots.

STORY: Visitor sees one plot of everything he has made, learns that research and building are the same practice, opens a paper or a repo, then writes to him.

FIRST VIEWPORT (revised at the user's request: "before there was my photo and name, the big picture"): Name as figure title top-left (~clamp 2.75–7.25rem, wraps to two lines), statement beneath it, the portrait as "Fig. 0 — The author" in a hairline frame top-right (beside the statement on mobile); the plot begins below with a dense illustrative point cloud; full-width plot fills the remaining viewport with labelled axes; 8 large work points + ~30 small skill points; caption bar below plot shows focused point's title, venue/type and a link (the primary action), default caption explains the figure. Nav top-right inline. CV link in nav.

FORM: Candidate 6 of 7 (embedding scatter). seed:b6151a4b6b54593c. Raises: one glowing point as state (akari); fixed 65ch measure (zine); real counts in tabular positions (nixie); colour as law (CRT).

SIGNATURE (revised after the user said the opening lacked a hook): on load ~1500 cloud particles pour out of the letters of the name and stream down into the plot's clusters (2.8s, in-out), while the 36 marks settle from noise like t-SNE (iter counter in mono). The cursor is a lens that bends the cloud. Until touched, an idle tour lights one work every 3.8s; selecting a work lights its own cluster. Hover/focus/tap lights a point, draws dashed edges to its nearest other work plus its 2 nearest tools (a tool: its 3 nearest points), dims the rest, writes the caption. Reduced motion: final layout, no settle, caption still updates.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
