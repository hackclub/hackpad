# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Teens in Hack Club (the program is a teen YSWS) who have never designed hardware before. Most arrive without having made a PCB, a 3D-printed case or keyboard firmware. They're building their first macropad on their own time, usually on a laptop, with KiCad and a CAD tool open next to the guide. The site has to take them from "what's a macropad?" to a submitted design and then an assembled build, without assuming prior hardware knowledge.

Experienced builders also use the site (custom parts, alternative designs), but the guide and page structure are not written for them.

## Product Purpose

Hackpad is a You Ship, We Ship (YSWS) program run by Hack Club. A teen designs their own macropad (PCB + schematic, a case in .STEP format, and firmware), submits it, and Hack Club ships them a parts kit to build it.

The program is live (v6). Success for the site means teens finishing the guide and submitting a design. Getting their build into the gallery is part of that. The landing-page email signup exists for updates and reminders. It is not a waitlist.

## Positioning

The design is the teen's own. Hackpad is not a kit to assemble from someone else's design: you learn PCB design, CAD and firmware by making a macropad that is yours, then get the real parts to build it. A step-by-step guide written for first-timers and a community in Slack back that up.

## Operating Context

- Flow: landing page → DIY guide (`/guide`) → adding parts, resources, approved parts list → submit (`/submitting`) → receive kit → assembly guide (`/assembly`, intentionally hidden from the sidebar) → demo form → gallery (`/gallery`).
- Tools users work in alongside the site: KiCad (a KiCad care package is provided in the GitHub releases), a 3D CAD tool exporting .STEP, and QMK or other existing keyboard firmware.
- Help happens in the `#hackpad` channel on the Hack Club Slack. Many pages point there.
- Docs content is MDX/Markdown in `src/pages/hackpad/`. Example builds live in `src/pages/submissions/`.

## Capabilities and Constraints

- Required submission: PCB design + schematic, case files in .STEP, firmware (QMK or other existing firmware is allowed).
- Microcontroller must be the XIAO RP2040. Custom microcontrollers belong in other Hack Club hardware programs.
- Cases/plates: 3D printed only. Laser-cut acrylic is not currently supported.
- Parts outside the approved list are allowed but self-funded. The kit isn't tailored per person.
- Kits ship from Hack Club HQ in Burlington, Vermont, USA, unassembled. Customs declaration: HS `8542.31.0075`, package value $15 USD.
- PCB and case costs are covered via an HCB card grant (README states $15; confirm the current amount before stating it on new surfaces).
- Gallery data comes from an API (`/api/gallery`), and email signups post to `/api/signup`. Both are served by the same Express server in production.
- Hackboard (`/keyboard`) is legacy and out of scope for future design priority. Leave it working, but don't invest in it.
- Undecided / not recorded: current program deadline.

## Brand Commitments

- Hack Club program: uses the official Hack Club flag from the branding guidelines (`https://assets.hackclub.com/flag-orpheus-top.svg`), linking to hackclub.com.
- Name is written "HACKPAD" in the wordmark and "hackpad" in running copy.
- Voice: casual, friendly, encouraging, written like a peer ("waow", ":D", "Not to fear though"). Questions route to people in Slack, not to a support desk.

## Evidence on Hand

- Real example macropads: OrpheusPad, CyaoPad, Wang01 (`src/pages/submissions/`). OrpheusPad photo at `public/orpheuspadpic.png`.
- Process imagery: `public/pcb_design_2.png`, `public/cad_design_2.png`, `public/firmware_3.png`.
- Live community gallery of submitted builds (`/gallery`).
- Program history: running since October 2024, now on v6, with named contributors in the repo README.
- No testimonials, participant counts or shipping statistics are recorded. Don't invent them.

## Product Principles

1. **Assume zero hardware experience.** Every step should be doable by a teen who has never opened KiCad.
2. **The path to submitting is the spine.** Every page should make the next step toward a submitted design obvious.
3. **Real builds are the proof.** Show actual teen-made macropads, not idealized renders or invented claims.
4. **People over pages.** When the docs run out, point to `#hackpad`, where real humans help.
5. **Keep the rules honest and findable.** Constraints (XIAO only, 3D-printed cases, approved parts) are stated plainly, up front.
