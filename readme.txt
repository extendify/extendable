=== Extendable ===
Contributors: extendify, richtabor, colorful-tones
Requires at least: 6.6
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 2.2.3
License: GPLv2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html

== Description ==

Extendable is a distinct, dynamic block theme designed as a canvas for your next online venture. Sporting multiple style variations, Extendable is the most expressive block theme yet. Go fresh, bold, bohemian or minimal — with a single click.

== Changelog ==

= 2.2.3 - 2026-12-03 =
- Added: Dark overlay style for photo covers
- Updated: Default palette and card colours
- Fixed: Grids losing a column on desktop in WordPress 7.2
- Fixed: Masteriyo's open curriculum section number hard to read on some palettes
- Fixed: Dark overlay style painting over a cover's own overlay settings
- Fixed: Unreadable links on a light photo cover with a dark palette
- Fixed: Social icon colours set in the block not showing
- Fixed: Sticky headers sliding under the admin bar on small tablets
- Fixed: Header phone number hard to read with light brand colours

= 2.2.2 - 2026-11-24 =
- Fixed: With animations on, shop products stayed blank after moving to another page of results, and so did posts in a blog list set to change pages without reloading; anything that never gets its animation now shows after 3 seconds
- Fixed: On dark palettes, hovering a closed section in Masteriyo's course content list hid its title, and the Courses page title could run under the view switch between phone and desktop widths
- Fixed: With Masteriyo active, every page without course content wrote a notice to the debug log

= 2.2.1 - 2026-11-19 =
- Added: Masteriyo course pages follow the site's design — its colours, fonts and spacing — and any colour the site owner picked in Masteriyo still wins
- Added: An `ext-inverse` class that shows a section or card in the page's opposite colours, with default inverse colours so it draws on every palette and colourway
- Added: Atlas Beacon, Catalina Skyline and Ceadar Peak open WordPress 7.0's own mobile menu — the phone, button or social extra now shows inside it instead of disappearing between 600 and 782px
- Changed: Catalina Skyline no longer ships default social icons in its bar; add them under Header Extras in the Site Editor
- Changed: The WordPress emoji script is off, so a visitor's browser no longer fetches emoji images from wordpress.org; on Windows, flag emoji show as two letters
- Changed: Form fields and the keyboard focus ring keep 3:1 contrast on every palette, and filled shapes keep an edge in high-contrast mode
- Fixed: A full-screen hero's text could start behind an overlay header on a short screen or when the menu wrapped onto more rows
- Fixed: WooCommerce's login, register and lost-password fields stayed white on dark palettes, and the variation dropdown drew a black arrow on a dark field
- Fixed: The top divider of two footers and the bottom line of the sticky header were not drawn
- Fixed: The floating glass header read warmer than the page behind it on wide-gamut displays, and stayed shrunk to 80% under the zoom-in animation
- Fixed: A button whose hover changes both colours flashed the wrong text colour while it eased
- Fixed: The navigation script could stay on an old cached copy after an update

= 2.2.0 - 2026-11-09 =
- Added: WooCommerce store pages rebuilt on WooCommerce's current blocks — the shop with a product card and a filter sidebar, the product page with its gallery, buy box and details, the cart and mini-cart, checkout, order confirmation, and every My account page
- Added: Three alternative product page layouts as patterns — thumbnails under the photo, stacked photos with a sticky buy box, and thumbnails beside the photo
- Added: A designed default look for core blocks — lists, separators, quotes, pullquotes, tables, details, files, video, code, galleries, embeds, footnotes and the playlist — and for the blog and comment blocks
- Added: Three spacing sizes (8, 24 and 72px); the spacing slider keeps eight choices and every existing size keeps its value
- Changed: Type sizes, buttons and form fields now follow one set of design tokens — headings come from one type scale and are larger on phones, h5 and h6 are no longer uppercase, body text eases to 16px on phones, and buttons and fields share one set of heights with a visible keyboard focus ring
- Changed: Older design token names keep working through aliases, so saved content and styles render as before
- Fixed: Secondary buttons, sunken sections and raised surfaces were unreadable on the dark palettes — Brisbane, Cairo, Coral, Gdansk, Gold, Lime, Limepop, Onyx, Piraeus, Royal and Sunset; on an existing site, choose the palette again to apply the fix
- Fixed: Text areas, multi-row selects and code blocks turned into capsules when a design uses fully rounded fields
- Fixed: The mobile menu's close button was cut off at the top of the screen for logged-out visitors
- Fixed: The dark-header logo filter turned uploaded logos into a blank white block

= 2.1.9 - 2026-08-27 =
- Added: Four color palettes with matching style variations — Heath, Signal, Marzipan and Butterscotch
- Changed: Every color palette now sets its own card tints and the text color that reads on them, instead of deriving both from the page background
- Fixed: Cards on the dark palettes — Brisbane, Cairo, Coral, Gdansk, Gold, Lime, Limepop, Onyx, Piraeus, Royal and Sunset — showed near-white text on a light card, leaving it unreadable
- Fixed: With the zoom animation on, the whole page stayed shrunk after it finished, instead of returning to full size
- Fixed: Header logos in the Atlas Beacon, Catalina Skyline and Cedar Peak headers were pinned to a fixed width, which squashed tall or square logos

= 2.1.8 - 2026-08-12 =
- Added: Design-token layer in theme.json — background tint ladder, text and icon roles — the stable names vibes and color palettes target now that they are served as data

= 2.1.7 - 2026-06-15 =
- Fixed: Single product template block validation error
- Fixed: Glass header dropdown menu being clipped
- Fixed: Contrast on the glass dark style variation
- Fixed: Animation performance by batching reads/writes to avoid layout thrash

= 2.1.6 - 2026-05-27 =
- Fixed: no-title-sticky-header template conflict with Overlay headers

= 2.1.5 - 2026-05-25 =
- Added: Four new headers
- Fixed: Font typo
- Fixed: Custom mobile navigation styles

= 2.1.4 - 2026-04-09 =
- Added: Header with Center Nav and Phone 
- Fixed: Gotu font family typo

= 2.1.3 - 2026-03-6 =
- Fixed: Accordion block disappearing after animation

= 2.1.2 - 2026-02-27 =
- Fixed: Dynamic animation type switching

= 2.1.1 - 2026-02-25 =
- Fixed: Natrual vibe card background issue

= 2.1.0 - 2026-02-25 =
- Added: Block animations
- Added: New three vibes

= 2.0.33 - 2026-02-04 =
- Change: Remove `word-break: keep-all` rule for `ja` and `zh` languages

= 2.0.31 - 2025-12-09 =
- Add: Block style variations
- Add: New spacing unit and spacing label tweaks
- Change: Update Woo templates

= 2.0.30 - 2025-10-09 =
- Add: Body font to all typography presets
- Change: Make WPForms inherit theme styles only when base style is selected

= 2.0.29 - 2025-09-09 =
- Fix: WPForms compatibility with updated CSS variable system to properly inherit theme styling

= 2.0.28 - 2025-08-16 =
- Fix: Default page template now properly persists when publishing pages

= 2.0.27 - 2025-08-06 =
- Fix: Issues related to color presets
- Change: Improved default word-break wrapping
- New: Added two new footers - footer-with-nav and footer-with-center-logo-social-nav

= 2.0.26 - 2025-07-04 =
- Change: Method of setting default template for new pages

= 2.0.25 - 2025-07-01 =
- Fix update issue

= 2.0.24 - 2025-07-01 =
- New: Added new style variations
- New: Introduced a new page template: page-with-title
- Change: Set page-with-title as the default page template
- Change: Improved mobile menu design for better usability
- Change: Updated the method of applying duotone to the Extendify demo site logo

= 2.0.23 - 2025-05-24 =
- Update: Removed a pattern and made some tweaks to others.

= 2.0.22 - 2025-04-26 =
- Update: add new CSS rule for custom default logo

= 2.0.21 - 2025-04-15 =
- Update: Twitter icon and link to X  
- Tweak: Hide WooCommerce templates when plugin is inactive

= 2.0.20 - 2025-03-26 =
- Remove: Remove deprecated CSS file

= 2.0.19 - 2025-03-26 =
- Remove: duplicates noto-serif-display-radio-canada typography style variation file

= 2.0.18 - 2025-03-25 =
- Fix: Incorrect path for Koulen font
- Fix: Duotone filter color and header logo alignment
- Fix: Hide WooCommerce templates when WooCommerce is inactive

= 2.0.17 - 2025-01-28 =
- New: Add Palette and Typography presets
- Change: Improve the search page header
- Add: background-tertiary duotone filter

= 2.0.16 - 2025-01-02 =
- Fixed: Input overflow issues in WPCF7 forms on mobile.

= 2.0.15 - 2024-12-19 =
- Updated: Set wide aspect ratio for featured images to fix size issues.

= 2.0.14 - 2024-11-07 =
- New: Added style compatibility for The Events Calendar plugin.
- Change: Wrapped the Navigation Block in a Group block to align the WooCommerce icon in a header.
- Updated: Updated the theme screenshot.

= 2.0.13 - 2024-09-12 =
-  Add: scroll margin for sticky header page content

= 2.0.12 - 2024-09-11 =
- Add: no-title-sticky-header.html template
- Add: Smooth scrolling

= 2.0.11 - 2024-08-22 =
- New: Added style compatibility support for Contact Form 7 and WPForms.
- Change: Updated theme requirements and compatibility information.

= 2.0.10 - 2024-06-24 =
- Updated: Made fonts responsive for small screens
- Change: Improved responsive spacing
- Change: Applied word break for wp-block-heading elements for certain languages

= 2.0.9 - 2024-05-23 =
- Fixed: Fix the font not available issue for Lagoon and Graphite style variations

= 2.0.8 - 2024-04-20 =
- Updated: Updated WooCommerce support for WooCommerce blocks.
- Fixed: Removed custom CSS for WooCommerce classic templates to fix style conflicts.

= 2.0.7 - 2024-02-28 =
- Updated: Enhance Font Support with Latin-Extended Glyphs for Nordic Languages

= 2.0.6 - 2024-01-29 =
- Updated: Oswald font added for enhanced design and wider Latin script support in Tokyo style headings.

= 2.0.5 - 2023-11-28 =
- Fixed: internationalize hardcoded strings in templates

= 2.0.4 - 2023-11-10 =
- Fixed: Hamburger menu responsive bug

= 2.0.3 - 2023-10-31 =
- Change: Update placeholder text with site title in some footers 

= 2.0.2 - 2023-09-21 =
- Fixed: Overlay menu color
- Updated: Footer(Footer with Address, Dark, Three Columns) layout

= 2.0.1 - 2023-08-21 =
- Fixed: Footer text visibility in the dark mode footer

= 2.0.0 - 2023-08-10 =
- **Important:** Updating to this version might alter your current typography and colors due to major improvements for accessibility standards. It is recommended to backup your website and test the update in a staging environment before applying it to a live site.
- Updated: Improved color and typography across all style variations to meet accessibility (a11y) standards.
- New: Users can now choose custom fonts directly in the Site Editor.
- New: Introduced 4 new styles - Bloom, Graphite, Lagoon, Onyx.
- New: Added duotone filters that adjust based on the Primary and Foreground colors.
- Fixed: Resolved an issue affecting the width of blocks within the Site Editor.
- Fixed: Addressed an issue with input field placeholder text colors not displaying correctly.
- Fixed: Layout width issue within the Site Editor for the “No title” template.
- Change: Replaced Page List Block with Custom Nav Items and refactored spacing in the footer.

= 1.5.1 - 2023-04-21 =
- Fix: Image border-radius issue

= 1.5.0 - 2023-04-14 =
- New: Added FusionSky style variation for modern corporate websites
- New: Expanded button styles and interactivity in all style variations
- Change: Optimized headers with center logo, removing site title
- Change: Enhanced WooCommerce input consistency
- Change: Deprecated custom button style for WooCommerce buttons (v7.0.1 compatibility)
- Change: Refined search block style for better UI alignment
- Change: Improved logo resizing: Logo height adapts to 42px without distortion by default.

= 1.4.0 - 2023-02-14 =
- New: Add orange style variation
- Change: Customize Page-List Block Parameters for the Headers

= 1.3.0 - 2023-01-24 =
- New: Add 4 Headers
- New: Add 4 Footers
- New: Add style to standardize inputs and button style
- Change: Improves Woocoommerce style

= 1.2.0 - 2022-11-18 =
- New: Add step spacing support
- New: Add site padding support
- New: Add two new patterns
- Change: Deprecate custom spacing
- Change: Minor spacing tweaks
- Change: Fix patterns layout

= 1.1.0 - 2022-09-21 =
- Change: Remove post title block from default page template
- Change: Improve blocks style
  - Block post title: Remove text underline decoration and add hover, focus, and active state indicator.
  - Block post terms: Remove text underline decoration and add hover, focus, and active state indicator.
  - Block post date: Remove text underline decoration.
  - Block query pagination numbers: Add spacing around numbers.
  - Use normal font size beside medium for the search block button.
- Change: Use medium font-weight for heading in Grayscale style variation.
- Change: Adjust layout horizontal spacing
- Change: Reduce outer spacing

= 1.0.8 - 2022-07-29 =
- New: Add new footer part
- Change: Improve style variations
- Change: Remove extraneous WooCommerce templates

= 1.0.7 - 2022-07-19 =
- New: Add three new footer parts
- Change: Improve style variations

= 1.0.6 - 2022-06-27 =
- New: Add template parts as parts, not patterns
- New: WooCommerce support
  - WooCommerce FSE templates added
  - WooCommerce stylesheet to keep style variations looking good
- Change: Streamlined all style variation's *.json to rely on parent theme.json
  - See: [Extendify-SDK PR #825](https://github.com/extendify/extendify-sdk/pull/825)
  - See: [Extendable PR #75](https://github.com/extendify/extendable/pull/75)
- Change: Adjust styles for improved/more consistent design
- Change: Improve type for more consistency across styles
- Fix: Add missing style variation title entry for Kampala

= 1.0.5 - 2022-06-10 =
- Add no-title.html template
- Resolve single.html template footer issue

= 1.0.4 - 2022-06-03 =
- New: Kampala style variation

== Copyright ==

Extendable WordPress Theme, 2021-2025 Extendify Inc.
Extendable is distributed under the terms of the GNU GPL.

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 2 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU General Public License for more details.

This theme bundles the following third-party resources:

*Fonts*

Arsenal Font
Copyright: 2012 The Arsenal Project Authors (andrij.design@gmail.com)
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/google/fonts/tree/main/ofl/arsenal

Geom Font
Copyright: Thanos Poulakidas <thanospoulakidas@gmail.com>
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/ThanosPoulakidas/Geom

Heebo Font
Copyright: Oded Ezer,
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/odedezer/heebo

Hind Font
Copyright: 2022 Indian Type Foundry
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/itfoundry/hind

Inconsolatas Font
Copyright: 2006 The Inconsolata Project Authors (https://github.com/cyrealtype/Inconsolata)
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/googlefonts/inconsolata

Inter Font
Copyright: 2016-2020 The Inter Project Authors
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/rsms/inter

Karla Font
Copyright: Jonathan Pinhorn <jonpinhorn.typedesign@gmail.com>
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/googlefonts/karla

Koulen Font
Copyright: Danh Hong <danhhong@gmail.com>
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/danhhong/Koulen

Montserrat Font
Copyright: Julieta Ulanovsky <julieta.ulanovsky@gmail.com>
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/JulietaUla/Montserrat

Noto Serif Display Font
Copyright: 2016 Google Inc. All Rights Reserved.
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://fonts.google.com/noto/specimen/Noto+Serif+Display?query=noto+serif+display

Radio Canada Font
Copyright: 2019 The Radio-Canada Project Authors (https://github.com/cbcrc/radiocanadafonts)
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/cbcrc/radiocanadafonts

Roboto Flex Font
Copyright: 2011 The Roboto Flex Project Authors (https://github.com/googlefonts/roboto-flex)
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/googlefonts/roboto-flex

Rubik Font
Copyright: 2015 The Rubik Project Authors (https://github.com/googlefonts/rubik)
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/googlefonts/Rubik

Source Serif 4 Font
Copyright: 2014-2021 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source'. All Rights Reserved. Source is a trademark of Adobe in the United States and/or other countries.
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/adobe-fonts/source-serif

Space Mono Font
Copyright: 2016 Google Inc. All Rights Reserved.
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/googlefonts/spacemono

Jost Font
Copyright: 2016 Google Inc. All Rights Reserved.
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/google/fonts/tree/main/ofl/jost

Mulish Font
Copyright: 2016 Google Inc. All Rights Reserved.
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/googlefonts/mulish

Archivo Font
Copyright: 2016 Google Inc. All Rights Reserved.
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/google/fonts/tree/main/ofl/archivo

Baloo Tamma 2 Font
Copyright: 2016 Google Inc. All Rights Reserved.
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/google/fonts/tree/main/ofl/balootamma2

Gotu Font
Copyright: 2016 Google Inc. All Rights Reserved.
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/google/fonts/tree/main/ofl/gotu

IBM Plex Sans Font
Copyright: 2016 Google Inc. All Rights Reserved.
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/google/fonts/tree/main/ofl/ibmplexsans

Manrope Font
Copyright: 2016 Google Inc. All Rights Reserved.
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/google/fonts/tree/main/ofl/manrope

Marcellus Font
Copyright: 2016 Google Inc. All Rights Reserved.
License: SIL Open Font License, 1.1, https://opensource.org/licenses/OFL-1.1
Source: https://github.com/google/fonts/tree/main/ofl/marcellus

*Images:*

WordPress screenshot.png contains the following images:

Chuck Grimmett: "McDonald Creek in black and white, Glacier National Park", CC0
https://wordpress.org/photos/photo/4906200918/

Rich Tabor: "Abstract architecture, black and white", CC0
https://wordpress.org/photos/photo/6261d87ca7/

Rich Tabor: "Architecture, Atlanta, Abstract, Black and White", CC0
https://wordpress.org/photos/photo/43261db65c/
