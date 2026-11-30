# Windows 10X OOBE illustration drafts

This folder contains isolated review material. No SVG is referenced by the live OOBE, and no source PNG was changed.

## Revival direction

The project began as an easy way to experience Windows 10X after its discontinuation, and has grown into a creator-led look at what it could have become. Windows 11's continuation and development of several 10X shell ideas is useful context, but it does not constrain this revival to a strict historical replica. For these illustrations, the redraws stay close to the specific source compositions as requested; the restrained entrance motion is the expressive, polished layer that supports the broader revival vision.

## Review

Open [`review.html`](review.html) in a browser. It compares each source image with its hand-built SVG at a shared display size and plays the entrance motion. Reload the page to replay. [`previews/source-comparison-sheet.png`](previews/source-comparison-sheet.png) pairs every source with its current static draft; [`previews/contact-sheet.png`](previews/contact-sheet.png) gives a quick view of all six drafts. Individual 2× PNG previews and matching source renders are in `previews/`.

## Draft set

| Draft | Source | Focal entrance | Surrounding art |
| --- | --- | --- | --- |
| `drafts/02-desk.svg` | `2.png` | Desk paper and clipboard | Notebook, pen, cup, envelope |
| `drafts/03-student.svg` | `3.png` | Student | Learning, food, game, and media icons |
| `drafts/04-security.svg` | `4.png` | Shield | Lamp and monitor |
| `drafts/05-account.svg` | `5.png` | Person | Calendar, messages, photo, dice, controller, and other icons |
| `drafts/06-keyboard.svg` | `6.png` | Keyboard | Notes, cup, pencil, clips, and glasses |
| `drafts/07-voices.svg` | `7.png` | Speaking person | Speech bubbles and second person |

The SVGs use separate semantic groups for the focal subject and surrounding items. They animate with a restrained opacity, slight scale, and very small rotational settle, staggered by about 150 ms. The focal subject enters first. Each file includes a `prefers-reduced-motion` rule that shows the complete illustration without animation.

## Drawing and trace comparison

The drafts are hand-built paths and geometric shapes, composed against the actual source PNGs. This keeps the art editable and makes it possible to sequence people and icons independently.

I also made a non-production comparison, `hero-01-upscale-trace.svg`, using a 4× Lanczos upscale, median cleanup, a reduced palette, small mask morphology, and Potrace. Its edges are smoother than the first experiment, but small speckles and lost local detail remain, especially in the envelope and face. The hand redraw has cleaner surfaces and keeps the motion groups editable; it still simplifies some shapes. Compare it with `hero-01-preview.png` and the source before choosing a final direction. The upscale-trace SVG is a workflow study, not production art.

The latest fidelity pass compared every draft beside its source at the source aspect ratio. It corrected the desk notebook and lower pad proportions, the account portrait's hair silhouette and shoulder width, and the keyboard scene's object placement and spacing. Earlier refinements adjusted key rows, monitor dimensions, icon positions, rounded corners, and representative source colors. Subtle gradients add the soft paper, shirt, shield, and speech-bubble transitions visible in the originals. These are careful redraws of very small, soft-edged references, so some facial and object details remain interpretive; the matching source renders in `previews/` make those limits visible.

## Source search and provenance

The repository contains no top-level `LICENSE` or artwork credit. Its public [GitHub project page](https://github.com/Futur3Sn0w/Windows10x) describes the Windows 10X web recreation but does not provide a license in the repository view. A web search for the distinctive OOBE scenes and account illustration did not surface a separate higher-resolution copy or a named source artist. That search is not exhaustive, and it does not establish who made the images or grant redistribution rights.

The user reports that many source scenes were sampled from OS screenshots. The available evidence is consistent with low-resolution screenshot captures, but I have not independently confirmed the capture process. Treat the PNGs and close redraws as provenance-uncertain Windows/Microsoft-related artwork. Keep these drafts private for review until their use and distribution are cleared.

## Files

- `draw_oobe.py` writes the six SVG drafts.
- `render_previews.py` generates gradient-aware static previews and a contact sheet.
- `trace_upscale_compare.py` produces the separate non-production tracing study.
- `review.html` provides the side-by-side preview.
- `drafts/` contains SVG files only.
- `previews/` contains rendered comparisons and inspection images.
- `hero-01-experiment.svg`, `hero-01-preview.png`, and `trace_hero.py` remain the superseded, non-production experiment.
