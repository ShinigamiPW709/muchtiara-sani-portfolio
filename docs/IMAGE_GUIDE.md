# Image Replacement Guide

This portfolio website is designed so that every placeholder photo, mockup, or document asset can be easily replaced **without modifying any TypeScript or CSS code**.

To replace an image, export your file with the exact filename below, optimize it (recommended format: **WebP** or optimized JPEG, under 250 KB), and drop it into the `public/images/` directory.

---

## 1. Slot Directory & Specifications

| Slot Name | File Path in `public/images/` | Aspect Ratio | Dimensions (px) | Recommended Format | Notes & Visual Guidance |
|---|---|---|---|---|---|
| **Hero Background** | `hero-bg.jpg` | 16:9 | 2400 x 1350 | WebP / JPEG (< 300 KB) | Black-and-white motion blur photo (e.g. night train streak, city transit, long exposure lights). Keep contrast high and overall exposure dark. |
| **Hero Cut-out Portrait** | `hero-cutout.png` | 5:7 | 1000 x 1400 | Transparent PNG / WebP | Studio portrait cut-out with **transparent background**. Sits overlapping the giant outlined "PORTFOLIO" title. |
| **About Portrait** | `about-portrait.jpg` | 4:5 | 1200 x 1500 | WebP / JPEG (< 200 KB) | Grayscale or warm-toned professional headshot. Tilted slightly with paper tape accents. |
| **Basoeki Abdullah - Cover** | `project-basoeki-cover.jpg` | 16:10 | 1600 x 1000 | WebP / JPEG (< 250 KB) | High-fidelity overview of digital signage wayfinding screens or IA layout. |
| **Basoeki Abdullah - Detail** | `project-basoeki-detail.jpg` | 16:10 | 1600 x 1000 | WebP / JPEG (< 250 KB) | Detail view: Figma prototype screen showing interactive floorplan or auditorium interface. |
| **STOODAY - Cover** | `project-stooday-cover.jpg` | 16:10 | 1600 x 1000 | WebP / JPEG (< 250 KB) | Mobile wireframes and productivity app interface screens. |
| **STOODAY - Detail** | `project-stooday-detail.jpg` | 16:10 | 1600 x 1000 | WebP / JPEG (< 250 KB) | Brand identity showcase: logo geometry, mascot illustrations, design components. |
| **Parenthink - Cover** | `project-parenthink-cover.jpg` | 16:10 | 1600 x 1000 | WebP / JPEG (< 250 KB) | Proposal document cover or feature planning workflow diagram. |
| **Parenthink - Detail** | `project-parenthink-detail.jpg` | 16:10 | 1600 x 1000 | WebP / JPEG (< 250 KB) | Excel spreadsheet capture showing structured IDR 7,000,000 budget and allocation model. |
| **Indosat MXC - Cover** | `project-indosat-cover.jpg` | 16:10 | 1600 x 1000 | WebP / JPEG (< 250 KB) | Marvelous Xperience Center study overview or tech product showcase. |
| **Indosat MXC - Detail** | `project-indosat-detail.jpg` | 16:10 | 1600 x 1000 | WebP / JPEG (< 250 KB) | Analytical evaluation framework document: ADDIE & SWOT matrix. |
| **Pulo Jahe Administration** | `org-pulo-jahe.jpg` | 4:3 | 1200 x 900 | WebP / JPEG (< 200 KB) | Karang Taruna meeting photo, documentation binder, or Excel demographic records. |
| **Abdimas 2025 Outreach** | `org-abdimas.jpg` | 4:3 | 1200 x 900 | WebP / JPEG (< 200 KB) | Community service team photo or health education presentation. |
| **Independence Day Committee** | `org-hut-ri.jpg` | 4:3 | 1200 x 900 | WebP / JPEG (< 200 KB) | Event rundown clipboard or community celebration activities. |
| **Excel Bootcamp Certificate** | `cert-excel.jpg` | 4:3 | 1200 x 900 | WebP / JPEG (< 200 KB) | KarirNex by Ebizmark certificate credential. Displayed with paper photo corners. |
| **UI/UX Short Class Certificate** | `cert-uiux.jpg` | 4:3 | 1200 x 900 | WebP / JPEG (< 200 KB) | MySkill certificate credential. Displayed with paper photo corners. |
| **Social / Open Graph Card** | `og-image.jpg` | 1.91:1 | 1200 x 630 | JPEG / PNG (< 300 KB) | Social preview banner card for social sharing and message previews. |

---

## 2. Optimization Tips

1. **Format:** WebP offers superior compression and fidelity. If you have JPGs or PNGs, convert them via tools like Squoosh (squoosh.app) or Sharp.
2. **Color Profile:** Use sRGB color profile to prevent color shifts across Safari, Chrome, and Firefox.
3. **Target File Size:** Aim for **under 200 KB** per image.
4. **Duotone Effect:** The website CSS automatically applies an editorial duotone / grayscale treatment with soft contrast shadows to maintain print magazine cohesion.
