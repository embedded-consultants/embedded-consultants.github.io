# Embedded Consultants

The public site for embedded-consultants.com. Guides are not date-gated. Blog posts are: a note stays out of the build until its `date` has passed.

## Guide frontmatter

Files live in `src/content/guides/<slug>.md` and are published at `/guides/<slug>/`.

```yaml
---
title: "Short name of the guide"
description: "The direct answer, shown at the top of the guide."
metaDescription: "SERP description, about 145-155 characters."
metaTitle: "Title tag, 55-60 characters, including Embedded Consultants"
date: 2026-12-15T08:00:00+01:00
updated: 2026-12-15T08:00:00+01:00
definition: "One-sentence definition, shown in the definition box and as DefinedTerm schema."
takeaways:
  - "Three to five short points."
  - "Each one stands on its own."
  - "No invented numbers."
faq:
  - q: "Question, matching the visible FAQ."
    a: "Answer, matching the visible FAQ word for word."
tags:
  - hardware
ogImage: "/blog/og/example.png" # optional
related: # optional links to services and notes
  - href: /services/pcb-design/
    label: Hardware and PCB design
---
```

The markdown body follows the frontmatter. Put a comparison table there when the guide compares options. The page also renders the description, definition, takeaways, FAQ, last-updated date, and related links.

Do not add a founder, a personal name, a city, a testimonial, a guarantee, or a number that is not already published on the site.
