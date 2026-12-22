# Toolkit — User Manual

Toolkit (**https://rzsy.github.io/Toolkit/**) is a small, free collection of browser-based tools. Nothing requires an account, nothing is uploaded to a server, and there are no ads or subscriptions — every tool runs entirely client-side in your browser tab. Because nothing is auto-saved remotely, **your work only exists in that browser tab until you export it** (or, for ERD Studio, save a JSON file) — closing or refreshing the page loses unsaved progress.

> 📷 *Screenshot: Toolkit homepage, showing the four tool icons (Chartsmith, Entity Family / ERD Studio, Flowchart Studio, Timeline Builder)*
> `![Toolkit homepage](screenshots/00-homepage.png)`

### What's on offer
| Tool | What it makes | Main export formats |
|---|---|---|
| [Chartsmith](#1-chartsmith) | Bar, line, pie, doughnut, radar, polar, scatter, bubble, and Gantt-style timeline charts | PNG, JPEG, WEBP, PDF |
| [ERD Studio](#2-erd-studio-entity-family) | Entity-relationship (database table) diagrams | JSON (editable), SVG, PNG |
| [Flowchart Studio](#3-flowchart-studio) | Flowcharts / process diagrams | SVG, PNG |
| [Timeline Builder](#4-timeline-builder) | Visual, printable timelines | PNG, JPEG, WEBP, PDF |

### Site-wide navigation
At the top of every page you'll find:
- The **Toolkit logo/home link** — takes you back to the homepage.
- **About** — background on the project and why it was made.
- **Comments** — a page for leaving feedback.
- **Manual** — a link intended to open a manual PDF (at the time of writing this link 404s, which is part of why this document exists).
- **Dark mode** — a toggle that switches the whole site's color scheme; it's independent from any dark-mode/theme options *inside* individual tools (like ERD Studio's own **☾** button or Timeline Builder's "Ink" palette).

---

## 1. Chartsmith
**https://rzsy.github.io/Toolkit/chartsmith.html**

Chartsmith is the most feature-dense tool on the site: a full chart builder that lets you type in your own data, style every visual element, and export a publication-ready image or PDF. The page is laid out as a **left-hand settings panel divided into seven numbered steps**, with a **live chart preview** on the right and an **export bar** pinned to the top.

> 📷 *Screenshot: Full Chartsmith interface — settings panel on the left, live preview on the right, export controls at top*
> `![Chartsmith overview](screenshots/01-chartsmith-overview.png)`

Work through the panel top to bottom; the preview updates live as you change any setting, so you can treat this as a WYSIWYG editor.

### Step 01 — Chart type
Pick the shape of chart you want to build. Chartsmith supports:
- **Bar** — compare discrete categories side by side
- **Line** — show a trend across a continuous sequence (e.g. time)
- **Pie** — show parts of a whole as slices of a circle
- **Doughnut** — the same as pie, but with a hollow center (handy if you want to place a label/logo in the middle)
- **Radar** — compare multiple variables across categories on a spoke-style chart
- **Polar area** — a hybrid of pie and radar; wedges of equal angle but different radius
- **Scatter** — plot individual X/Y data points, useful for showing correlation
- **Bubble** — like scatter, but each point also has a size (a third data dimension)
- **Gantt-style timeline** — horizontal bars representing durations, typically used for project schedules

> 📷 *Screenshot: Chart type selector showing all available chart icons*
> `![Chart type picker](screenshots/02-chartsmith-type.png)`

**Tip:** switching chart type after you've entered data usually keeps your data intact where the shapes are compatible (e.g. bar ↔ line), but chart-specific option panels (step 05) will change to match the new type.

### Step 02 — Data
This is where your actual numbers go, in a spreadsheet-like grid:
- **+ Row** adds a new row — typically a category or X-axis label (e.g. a month, a product name, a milestone).
- **+ Dataset** adds a new column/series of values — use this when you want to compare multiple series on the same chart (e.g. "2024 Sales" vs "2025 Sales" as two datasets sharing the same row labels).
- **Sample data** instantly fills the grid with placeholder numbers, which is the fastest way to preview how a chart type and styling will look before you commit to typing your real numbers. Clear or overwrite the sample cells with your own values when you're ready.

> 📷 *Screenshot: Data grid with a few rows and two datasets filled in*
> `![Data entry grid](screenshots/03-chartsmith-data.png)`

**Tip:** for Gantt/timeline charts, rows typically represent tasks and you'll enter start/end values instead of a single number — fill in Sample Data first to see the expected format for whichever chart type you've selected.

### Step 03 — Title & labels
Adds context text around the chart itself:
- **Chart title** — the main heading shown above the chart
- **Subtitle** — smaller supporting text under the title
- **Title size** — font size of the chart title, in px
- **Title color** — pick a color for the title text
- **X-axis label** — caption describing what the horizontal axis represents
- **Y-axis label** — caption describing what the vertical axis represents

> 📷 *Screenshot: Title & labels panel with title, subtitle, and axis labels filled in*
> `![Title and labels](screenshots/04-chartsmith-titles.png)`

### Step 04 — Legend & grid
Controls the supporting visual elements around your data:
- **Show legend** — toggles the key that maps colors to dataset names on/off
- **Legend position** — Top, Bottom, Left, or Right (only relevant if the legend is shown)
- **Show gridlines (X)** — toggles vertical reference lines
- **Show gridlines (Y)** — toggles horizontal reference lines
- **Show value labels** — prints the actual numeric value on/near each bar, point, or slice
- **Show tooltips** — enables hover pop-ups showing exact values (useful mainly if you're sharing an interactive/on-screen version rather than a flat export, since exported images are static)

> 📷 *Screenshot: Legend & grid options, showing legend position choices*
> `![Legend and grid settings](screenshots/05-chartsmith-legend.png)`

### Step 05 — Type options
This panel is **dynamic** — its contents depend entirely on which chart type you picked in Step 01. Examples of what you might see here:
- For **bar charts**: bar thickness/spacing, horizontal vs vertical orientation, stacked vs grouped bars
- For **line charts**: line curve smoothing (straight vs curved segments), point markers on/off, fill-under-line
- For **pie/doughnut**: start angle, doughnut hole size
- For **scatter/bubble**: point size, point shape
- For **Gantt/timeline**: bar height, date/time formatting

Revisit this panel any time you change chart type, since it resets to that type's relevant controls.

> 📷 *Screenshot: Type-specific options panel (example shown for a bar chart)*
> `![Type-specific options](screenshots/06-chartsmith-typeoptions.png)`

### Step 06 — Dataset styling
Lets you set the visual identity of each individual dataset/series — colors, fill opacity, line thickness, point styles, etc. If you added multiple datasets in Step 02, each one gets its own set of styling controls here, so you can, for example, make "2024 Sales" blue and "2025 Sales" orange.

> 📷 *Screenshot: Dataset styling panel with color pickers per dataset*
> `![Dataset styling](screenshots/07-chartsmith-datasets.png)`

### Step 07 — Canvas
Controls the physical size and background of the exported image, independent of the data/styling above:
- **Width (px)** / **Height (px)** — exact pixel dimensions of the output canvas
- **Background color** — solid fill behind the chart
- **Transparent** — check this to skip the background fill entirely (useful for placing the chart over another design, e.g. in a slide deck or website)
- **Padding** — empty margin (in px, default 16) between the chart and the edge of the canvas

> 📷 *Screenshot: Canvas settings with width/height and transparent background toggle*
> `![Canvas settings](screenshots/08-chartsmith-canvas.png)`

### Global text controls
At the top of the panel, **Font** and **Size** set the base typeface and text size used across chart text (separate from the specific Title size in Step 03).

### Exporting your chart
The export bar sits at the very top of the page:
1. Pick a **format**: PNG (best for general use/transparency), JPEG (smaller file, no transparency), WEBP (modern, small file size, supports transparency), or PDF (best for print or documents).
2. Pick a **Scale**: 1×, 2× (default), 3×, or 4×. This multiplies your Canvas width/height from Step 07 — e.g. a 800×600 canvas at 2× exports as 1600×1200. Use a higher scale for print or high-DPI displays.
3. Click **↓ Export** to trigger the download.

> 📷 *Screenshot: Export bar with format buttons and scale selector highlighted*
> `![Export controls](screenshots/09-chartsmith-export.png)`

**Troubleshooting:** if your exported chart looks cut off or has too much empty space, revisit Step 07's Width/Height and Padding — the export always matches the Canvas settings, not just what's visible in the preview pane.

---

## 2. ERD Studio ("Entity Family")
**https://rzsy.github.io/Toolkit/entity-family.html**

> Note: this tool is labeled **"Entity Family"** on the Toolkit homepage icon, but its own page identifies itself as **ERD Studio**. Same tool, two names.

ERD Studio is a visual editor for **entity-relationship diagrams (ERDs)** — the boxes-and-lines diagrams used to plan database schemas: tables, their fields, and how tables relate to one another. It's a freeform canvas rather than a step-by-step form, so most of the "how to use it" is about the toolbar and canvas controls.

> 📷 *Screenshot: ERD Studio full interface — toolbar at top, canvas with a couple of connected tables*
> `![ERD Studio overview](screenshots/10-erd-overview.png)`

### Building your diagram

**Adding tables**
Click **+ Table** to place a new table box on the canvas. Each table box represents one database table — click into it to name it and add fields (columns), which is how you'd typically record field names and types (e.g. `id`, `name`, `created_at`).

> 📷 *Screenshot: A new empty table box just after clicking "+ Table"*
> `![Adding a table](screenshots/11-erd-addtable.png)`

**Connecting tables**
1. Click **🔗 Connect** to enter connection mode.
2. Click your first table, then click the second table you want to link it to. A relationship line is drawn between them.
3. Press **Esc** at any point to back out of connection mode without creating a line.

> 📷 *Screenshot: Two tables mid-connection, with the connect tool active*
> `![Connecting tables](screenshots/12-erd-connect.png)`

**Choosing a line style**
Pick how relationship lines are drawn:
- **Curved lines** — smooth bezier-style curves
- **Straight lines** — direct point-to-point lines
- **Orthogonal lines** — right-angled, "circuit board" style routing

This is a global setting that affects all connections at once, so pick whichever best matches the diagram style you're going for (orthogonal tends to look cleanest for diagrams with many overlapping relationships).

> 📷 *Screenshot: Comparison of the three line styles applied to the same diagram*
> `![Line style options](screenshots/13-erd-linestyles.png)`

**Choosing a background**
Pick a canvas backdrop: **Grid background**, **Dot background**, or **Plain background**. This is purely visual/for alignment reference — it doesn't affect the exported diagram's data, only how the canvas looks while you work (and whether it appears in PNG/SVG exports, depending on your export choice).

**Dark mode**
The **☾** button toggles a dark theme for the ERD Studio canvas specifically (separate from the site-wide Dark mode toggle in the top nav).

### Navigating the canvas
ERD Studio has a full set of pan/zoom controls, useful once your diagram grows beyond one screen:

| Action | How |
|---|---|
| Pan around the canvas | Scroll, hold **Space** + drag, or middle-click + drag |
| Zoom in/out (smooth) | **Ctrl** (Windows/Linux) or **⌘** (Mac) + scroll, or pinch on a trackpad |
| Zoom in / out (stepped) | **+** / **−** keys, or the **+ / −** buttons on screen |
| Reset zoom to 100% | Press **0** |
| Fit entire diagram to screen | Press **Shift+F**, or click the **Fit** button |
| Delete the selected table/connection | Press **Delete** |
| Cancel an in-progress connection | Press **Esc** |

The current zoom level is displayed as a percentage next to the +/− buttons (e.g. "100%"). Click the **?** button at any time to bring up this same shortcut reference inside the app.

> 📷 *Screenshot: Zoom/pan control cluster in the corner of the canvas, with the ? shortcut panel open*
> `![Navigation controls](screenshots/14-erd-navigation.png)`

### Selecting and editing
Click a table or connection line to select it (selected items are typically highlighted); once selected you can reposition it by dragging, or remove it with the **Delete** key.

### Managing your file
- **New** clears the current canvas to start a fresh diagram. Since there's no auto-save, make sure you've exported (see below) before using this if you want to keep your current work.
- **Import** loads a diagram back in from a previously exported **JSON** file, restoring it exactly as it was so you can keep editing.

### Exporting
Three export options, each suited to a different purpose:
- **Export JSON** — saves your diagram's underlying data in an editable format. This is the one to use if you want to **come back and keep editing later** (via Import) — the other two formats are flat/final and can't be re-imported.
- **Export SVG** — a scalable vector image; ideal if you'll resize the diagram later or want crisp output at any size (e.g. for print or embedding in a document).
- **Export PNG** — a flat raster image; the simplest option for sharing or pasting into a slide deck, chat, or wiki page.

> 📷 *Screenshot: Export menu showing JSON, SVG, and PNG buttons*
> `![Export options](screenshots/15-erd-export.png)`

**Tip:** if you plan to revisit or hand off a diagram to someone else who might need to edit it, export JSON *in addition to* whatever image format you need — image exports are one-way.

---

## 3. Flowchart Studio
**https://rzsy.github.io/Toolkit/flowchart-studio.html**

Flowchart Studio is the simplest, most focused tool on the site: a freeform canvas for building flowcharts out of shapes and connectors, with quick SVG/PNG export. There's no multi-step settings panel here — everything happens directly on the canvas and a small top toolbar.

> 📷 *Screenshot: Flowchart Studio interface — toolbar at top, a small flowchart with shapes and arrows on the canvas*
> `![Flowchart Studio overview](screenshots/16-flowchart-overview.png)`

### Building a flowchart

**Adding shapes**
Click **Add shape** to drop a new shape onto the canvas. Repeat for every step/decision/terminator you need in your flowchart.

> 📷 *Screenshot: A new shape just added to an empty canvas*
> `![Adding a shape](screenshots/17-flowchart-addshape.png)`

**Naming/labeling a shape**
**Double-click any shape** to edit its text directly — type your label (e.g. "Start", "Is user logged in?", "Send email") and click elsewhere or press Enter to confirm.

> 📷 *Screenshot: A shape in edit mode, mid-rename, with a text cursor visible*
> `![Renaming a shape](screenshots/18-flowchart-rename.png)`

**Positioning shapes**
Drag a shape directly to reposition it anywhere on the canvas.

**Connecting shapes**
1. Click the **Connect** button to switch it **On**.
2. Click a starting shape, then click the shape you want it to point to — an arrow is drawn between them.
3. Keep clicking pairs of shapes to add more connectors while Connect stays on.
4. Click **Connect** again to switch it back **Off** once you're done, so you don't accidentally start new connections while trying to reposition shapes.

> 📷 *Screenshot: Connect mode active (On), with an arrow being drawn between two shapes*
> `![Connecting shapes](screenshots/19-flowchart-connect.png)`

### Navigating the canvas
- **Drag empty space** (anywhere that isn't a shape) to pan the whole canvas.
- **Scroll** to zoom in and out.
- **View** and **Fit**: use **Fit** to snap the view back so your entire flowchart is framed on screen — handy after you've panned/zoomed around a large diagram and want to reorient.

> 📷 *Screenshot: Zoomed-out view after clicking Fit, showing the whole flowchart framed*
> `![Fit to screen](screenshots/20-flowchart-fit.png)`

### Exporting
Once your flowchart is ready, use the buttons at the top:
- **SVG** — scalable vector export, best if the flowchart might be resized, printed, or edited further in a vector tool (e.g. Illustrator, Inkscape).
- **PNG** — flat image export, best for quick sharing or pasting into documents/chat.

> 📷 *Screenshot: SVG and PNG export buttons in the top toolbar*
> `![Export buttons](screenshots/21-flowchart-export.png)`

**Tip:** since there's no manual save, export early and often if you're building a long flowchart — especially before closing the tab.

---

## 4. Timeline Builder
**https://rzsy.github.io/Toolkit/timeline-generator.html**

Timeline Builder turns a list of dated events into a clean, styled, printable timeline graphic. Like Chartsmith, it's a **numbered step-by-step settings panel** on the left with a **live preview** on the right — the preview is described on the page itself as "exactly what gets exported," so you can trust it as a true WYSIWYG view.

> 📷 *Screenshot: Full Timeline Builder interface — numbered settings panel on the left, live "TIMELINE" preview on the right*
> `![Timeline Builder overview](screenshots/22-timeline-overview.png)`

### Step 1 — Title
- **Main heading** — the big title at the top of the timeline (shown as "TIMELINE" by default in the preview).
- **Subheading** — smaller supporting text underneath the main heading.

> 📷 *Screenshot: Title fields filled in, reflected in the preview heading*
> `![Title settings](screenshots/23-timeline-title.png)`

### Step 2 — Layout style
Pick how events are visually arranged:
- **Alternating** — events alternate left and right of a central spine. Scales to any number of events; suits **portrait** orientation.
- **Left list** — all events stack in a single vertical column. Also scales to any number of events; suits **portrait**.
- **Horizontal** — events run left to right along a horizontal line.
- **Card grid** — events shown as a grid of individual cards rather than a connected line.
- **Chevron ribbon** — events shown as a ribbon of arrow/chevron shapes; built specifically for wide, **landscape** canvases.
- **Axis ruler** — events plotted along a ruler-style axis; also built for wide, **landscape** canvases.

> 📷 *Screenshot: Layout style options, with thumbnails or icons for each style*
> `![Layout style picker](screenshots/24-timeline-layout.png)`

Then set the **Canvas orientation** to match your layout choice:
- **Landscape (wide)** — default; pairs well with Chevron ribbon or Axis ruler
- **Square**
- **Portrait (tall)** — pairs well with Alternating or Left list

**Tip:** if your exported timeline looks cramped or oddly cropped, it's usually a layout/orientation mismatch — e.g. Chevron ribbon on a Portrait canvas. Switch back to Landscape for the ribbon/axis styles, or switch to Alternating/Left list if you need a tall, scrolling-friendly layout.

### Step 3 — Color palette
- **Background**: White (default light look), Warm paper (soft cream tone), Ink (a dark-mode background), or Pale teal (a light color accent).
- **Card corner style**: Rounded, Soft square (default — a subtle radius), or Sharp square (no radius, hard corners).

> 📷 *Screenshot: Color palette panel with each background swatch and corner style shown*
> `![Color palette settings](screenshots/25-timeline-palette.png)`

### Step 4 — Typography
- **Font family**: choose from Times New Roman, Arial (default), Georgia, Courier New, Verdana, Trebuchet MS, or Palatino.
- **Heading size (px)** and **Body size (px)** — set exact pixel sizes for the main heading text vs. the body/event text.
- **Event title weight**: Medium, Bold (default), or Extra bold — controls how heavy each individual event's title text renders.

> 📷 *Screenshot: Typography panel with font dropdown and size fields*
> `![Typography settings](screenshots/26-timeline-typography.png)`

### Step 5 — Events
Click **+ Add event** to add a new entry to your timeline. Each new event becomes an editable item, typically with its own title, date, and short description — fill these in directly (usually inline, in the panel or the preview, depending on how the editor renders it). Repeat **+ Add event** for every point on your timeline; add as many as you need, since layouts like Alternating and Left list are built to scale.

> 📷 *Screenshot: Events panel with several events added and one being edited*
> `![Adding events](screenshots/27-timeline-events.png)`

**Tip:** build out all your events first using **Sample-style short placeholder text**, get the layout and styling right, then go back and refine the wording — it's easier to judge spacing and readability once every event slot is filled rather than styling around one or two entries.

### Step 6 — Export
- **File name** — sets the name of the downloaded file.
- **Export resolution**: Standard (1×), High (2×, default), or Ultra (3×) — higher resolution means a larger, sharper image, at the cost of file size.
- Click one of the four export buttons: **Export PNG**, **Export JPEG**, **Export WEBP**, or **Export PDF**.
  - Use **PNG** or **WEBP** if you might need transparency or want the best quality for on-screen sharing.
  - Use **JPEG** for the smallest file size when transparency isn't needed.
  - Use **PDF** if you're printing the timeline or including it in a formal document.

> 📷 *Screenshot: Export panel with file name field, resolution selector, and the four format buttons*
> `![Export settings](screenshots/28-timeline-export.png)`

### Live preview
The right-hand panel is a real-time, pixel-accurate preview labeled "TIMELINE" — everything you change on the left updates it instantly, and it's explicitly described as showing exactly what will be exported (no surprises between preview and download).
- Use the **−** / **+** zoom controls under the preview (percentage shown, default 80%) to zoom in and check fine details like text wrapping or spacing.
- This zoom is **for your inspection only** — it does not change the actual exported size, which is controlled by Canvas orientation (Step 2) and Export resolution (Step 6).

> 📷 *Screenshot: Live preview panel with zoom controls, showing the current zoom percentage*
> `![Live preview and zoom](screenshots/29-timeline-preview.png)`

---

## General tips that apply across the whole site
- **Nothing is saved automatically.** Get in the habit of exporting (or, in ERD Studio, exporting JSON) before you close a tab, switch tools, or click any "New"/reset button.
- **Preview panels are accurate**, especially in Chartsmith and Timeline Builder — treat what you see on screen as a reliable preview of your final export, not just a rough approximation.
- **Only ERD Studio supports round-tripping** (Export JSON → Import later to keep editing). Chartsmith, Flowchart Studio, and Timeline Builder exports are final, flattened files — if you want to keep editing later, keep the browser tab open, or note down your settings/data separately.
- **Choose your export format based on end use**: SVG/PDF/vector-ish formats for anything you might resize, print, or edit further; PNG/WEBP for general digital sharing with optional transparency; JPEG for the smallest file size when transparency doesn't matter.
- **Dark mode exists at two levels** in places (site-wide nav toggle vs. a tool's own theme option, like ERD Studio's ☾ or Timeline Builder's "Ink" background) — they're independent, so toggling one won't affect the other.

---

*This manual was assembled by inspecting each tool's on-page interface directly. Screenshot placeholders are marked throughout — drop your images into a `screenshots/` folder alongside this file, matching the numbered filenames, and they'll slot into place if you're using a markdown renderer that resolves relative image paths.*
