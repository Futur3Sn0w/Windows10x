# Windows 10X revival design system

This is the shared visual language for the current OOBE, shell, Launcher, Quick Settings, Calculator, and Settings surfaces. It is a working baseline that should evolve as the OS is polished.

## Starting reference

Use the Calculator as the floating utility-window reference for soft backdrop material, titlebar proportions, compact controls, and rounded window shape. Main apps generally use the full-screen workspace; the creator also wants left/right snapping for main app windows. Keep each surface's role clear: OOBE is a setup card, flyouts are compact panels, and the taskbar is a system surface.

## Window modes

- **Floating utility:** centered and layered above the workspace, as Calculator is today.
- **Main app:** fills the workspace, with left/right snap layouts as the intended direction.
- The existing implementation currently has the full-screen Settings workspace and floating Calculator. No general snap behavior was found in the current shell scripts or styles; treat snapping as a future interaction feature, not an existing capability.
- Contemporary hands-on accounts describe 10X split-screen snapping from a window's title area and app suggestions on the opposite side. This is useful historical behavior to consider when implementing the intended snap layout.

## Tokens

`design-system.css` defines the shared spacing, radius, motion, elevation, material, and semantic color tokens. Legacy `--objectRadi` and `--buttonRadi` values resolve through those tokens so the existing component styles can migrate gradually.

| Area | Token family | Intent |
| --- | --- | --- |
| Spacing | `--sys-space-*` | Common 4px rhythm for control gaps and padding |
| Shape | `--sys-radius-*` | Consistent controls, tiles, surfaces, windows, and pills |
| Motion | `--sys-motion-*`, `--sys-ease-*` | Shared interaction and entrance timing |
| Elevation | `--sys-shadow-*` | Window, flyout, and subtle control depth |
| Material | `--sys-material-window` | The soft blur used by translucent OS surfaces |
| Theme | `--sys-color-*` | Aliases to the existing light/dark theme and accent |

## Interaction states

- Native and simulated controls share keyboard focus rings and a restrained pressed treatment.
- Clickable legacy elements receive keyboard activation and button semantics through `Platform/interaction-states.js`.
- Form fields use the system accent for their visible keyboard focus state.
- Reduced-motion preferences suppress lengthy transitions and animations.
- Keep hover, selected, disabled, and pressed styles legible in both light and dark themes.

## Boot and first reveal

The creator's longer-term direction is a cinematic boot-to-experience transition: begin on black, with a soft, fluid gradient shape drifting across the display and revealing the wallpaper through its moving silhouette. During first-run setup, the revealed image is the existing Windows 10X gradient wallpaper; on later starts, it is the user's selected wallpaper. When loading finishes, the shape should bloom outward until the wallpaper fills the screen, then hand off cleanly to OOBE, sign-in, or the desktop.

Keep the motion calm and atmospheric rather than making it read as a loading spinner. The reveal should be smooth at different aspect ratios, honor reduced-motion preferences, and stay independent from OOBE completion persistence so development boots can still enter OOBE while a normal returning session can go to sign-in or the desktop. The current boot screen is a timed CSS overlay (`firstBoot.css`), and OOBE completion currently fades/scales that overlay in `OOBE/flow.js`; replace or coordinate those transitions when this direction is implemented so they do not race.

## Creator concepts and Easter eggs

The creator's Windows concept art is a first-party design influence for the simulator's “what it could have been” direction. In particular, their BSOD concepts could inform a more expressive 10X-style error and recovery experience, with an optional subtle Easter egg where it fits. Treat those concepts as visual references to bring into the project deliberately; don't turn a serious error state into a surprise joke.

## Working rules

- Prefer the shared tokens over introducing new one-off radii, shadows, or timing values.
- Keep component layout and behavior in the owning stylesheet/module; use shared tokens for visual language.
- Extend the system incrementally while preserving the recognizable Windows 10X character and its translucent materials.
- Compare changes in the running simulator before broadening a pattern across the rest of the OS.

## Historical references and user impressions

Use these as inspiration and anecdotal evidence, not as hard requirements. The creator's “what it could have been” direction remains the product guide.

- [OnMSFT's single-screen hands-on](https://onmsft.com/feature/hands-on-with-windows-10x-for-single-screen-pcs-its-like-microsofts-own-version-of-chrome-os/) describes centered taskbar behavior, Fluent surfaces, rounded corners, and titlebar drag-to-side snapping with app suggestions.
- [Windows Central's Quick Settings impressions](https://www.windowscentral.com/windows-10xs-quick-settings-made-me-fall-love-microsofts-new-version-windows) praises moving system controls into a visually coherent flyout that enables quick adjustments without repeated trips into Settings.
- [Pureinfotech's 10X walkthrough](https://pureinfotech.com/windows-10x-closer-look-new-web-centric-os/) notes a rounded OOBE card with stage-specific motion, a compact Action Center, and snap layouts.
- [Windows Central's Surface Neo hands-on review](https://www.windowscentral.com/hardware/surface/surface-neo-review) calls out subtle sounds, smooth animations, and the sense of fluidity as memorable parts of the 10X experience.
