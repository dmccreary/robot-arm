"""MkDocs hook that writes each page's link-preview (Open Graph and Twitter/X)
meta tags.

Behavior:
    - Image: if the page has `image:` in its frontmatter, og:image and
      twitter:image are set to site_url + image (absolute URL), and an
      existing og:image:type is corrected to match the image's extension.
      A page with no `image:` gets no image tags from this hook.
    - Text: every page gets og:title, og:description, og:url, og:type,
      og:site_name, twitter:card, twitter:title and twitter:description,
      from the page's `title:` and `description:` frontmatter, falling back
      to the page title and the site-wide site_name and site_description.
      twitter:card is summary_large_image when the page has an image and
      summary otherwise. X shows no card at all without twitter:card.
    - Text tags are only ADDED when missing. If the mkdocs-material social
      plugin is ever enabled, its tags are kept as they are.

The cover image (img/cover.png) is therefore used ONLY for pages that
declare it explicitly -- typically docs/index.md. There is no site-wide
default image. When the mkdocs-material[imaging] social plugin is enabled,
its auto-generated /assets/images/social/<page>.png card is what crawlers
see for every page that does NOT declare `image:`. A page that DOES declare
`image:` always wins over the generated card.

Loaded via the `hooks:` entry in mkdocs.yml, not as a plugin -- this
avoids collisions with other projects that also install a package
called `social_override` or a top-level module called `plugins`.
"""

import html as html_lib
import re


def _has_meta(doc, key):
    """True if the page already has a <meta property|name="key"> tag."""
    return re.search(r'<meta\s+(?:property|name)="' + re.escape(key) + r'"',
                     doc) is not None


def _add_meta(doc, attr, key, value):
    """Insert <meta attr="key" content="value"> before </head> if missing."""
    if not value or _has_meta(doc, key):
        return doc
    tag = f'<meta {attr}="{key}" content="{html_lib.escape(value, quote=True)}">'
    return doc.replace("</head>", f"  {tag}\n</head>", 1)


def _set_image(html, image_url):
    og_tag = f'<meta property="og:image" content="{image_url}">'
    og_pattern = re.compile(
        r'<meta\s+property="og:image"\s+content="[^"]*"[^>]*>'
    )
    if og_pattern.search(html):
        html = og_pattern.sub(og_tag, html, count=1)
    else:
        html = html.replace("</head>", f"  {og_tag}\n</head>", 1)

    tw_tag = f'<meta name="twitter:image" content="{image_url}">'
    tw_pattern = re.compile(
        r'<meta\s+(?:property|name)="twitter:image"\s+content="[^"]*"[^>]*>'
    )
    if tw_pattern.search(html):
        html = tw_pattern.sub(tw_tag, html, count=1)
    else:
        html = html.replace("</head>", f"  {tw_tag}\n</head>", 1)

    # The social plugin's generated cards are PNGs, so it always emits
    # og:image:type image/png. Make the type match this page's image
    # instead -- a .jpg cover would otherwise be announced as a PNG.
    # (Only an existing tag is changed; none is added.)
    image_types = {".png": "image/png", ".jpg": "image/jpeg",
                   ".jpeg": "image/jpeg", ".gif": "image/gif",
                   ".webp": "image/webp"}
    extension = "." + image_url.split("?", 1)[0].rsplit(".", 1)[-1].lower()
    if extension in image_types:
        html = re.sub(r'<meta\s+property="og:image:type"[^>]*>',
                      f'<meta property="og:image:type" '
                      f'content="{image_types[extension]}">', html)
    return html


def on_post_page(html, page, config, **kwargs):
    meta = page.meta or {}
    site_url = config.get("site_url") or ""
    site_name = config.get("site_name") or ""

    image = meta.get("image")
    if image and site_url:
        if image.startswith(("http://", "https://")):
            image_url = image
        else:
            image_url = site_url.rstrip("/") + "/" + image.lstrip("/")
        html = _set_image(html, image_url)

    title = (meta.get("title")
             or (site_name if page.is_homepage else page.title)
             or site_name)
    description = meta.get("description") or config.get("site_description") or ""
    url = page.canonical_url if site_url else ""
    card = "summary_large_image" if _has_meta(html, "og:image") else "summary"

    html = _add_meta(html, "property", "og:type",
                     "website" if page.is_homepage else "article")
    html = _add_meta(html, "property", "og:site_name", site_name)
    html = _add_meta(html, "property", "og:title", title)
    html = _add_meta(html, "property", "og:description", description)
    html = _add_meta(html, "property", "og:url", url)
    html = _add_meta(html, "name", "twitter:card", card)
    html = _add_meta(html, "name", "twitter:title", title)
    html = _add_meta(html, "name", "twitter:description", description)
    return html
