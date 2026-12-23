# Nutritional Neuropharmacology Lab website

The six pages are Home, Research, Current Projects, People, Publications, and Contact / Join Us. The homepage links to the two approaches on Research. Projects appear in a vertical list on their own page.

## Run the site

1. Install Node.js 24 LTS with npm. In Terminal, open this folder.
2. Run `npm ci` once to install the versions in the lockfile.
3. Run `npm run dev` and open the local address it prints. Changes appear when you save. Press Control-C to stop.
4. Run `npm test` to build the site and check the links, profiles, projects, and publications. Run `npm run preview` to check the build locally. You can also open `dist/index.html` directly. Keep its sibling files and folders together.

## Make an edit

Use the pencil in GitHub or a plain text editor. All content files live under `src/data/`. Never edit the generated files in `dist/`. In a JSON list, copy an entry including its braces and separate entries with commas. Do not put a comma after the last entry. Preserve quotation marks. A draft stays out of the website but remains readable in the public repository. Keep private drafts and unapproved images off GitHub.

- **Lab and homepage** — Change addresses, phone numbers, the introductory sentence, captions, and the two research approaches in `lab.json`. Edit the PI email in `people.json` to update email links throughout the site.
- **People** — Copy an entry in `people.json`. Pick a unique lowercase `id`, use a group from `lab.json`, and set `status` to `active`. Lower `order` numbers come first. Leave optional strings empty and use an empty object for links if needed. Put a short confirmation note in `pending` or clear it when confirmed. Change `status` to `alumni` and update the role and bio when someone leaves. Use `draft` to hide a profile.
- **Photos** — Put approved JPG or WebP files in `public/images/`. Use short filenames without spaces. Set the member's `photo` to the filename, for example `alex.webp`. Replace a file with a new one using the same name, or edit the reference. For the homepage and research page, update `src`, `alt` and `caption` in the relevant image entry in `lab.json`. Set `placeholder` to false for an approved replacement. Credit the source in the caption.
- **Current projects** — In `projects.json`, copy an entry, assign a unique ID, and enter the title, question and summary. The list follows file order. Use `current` to display a project and `draft` or `completed` to hide it. Add member IDs to `researchers` and DOI strings to `publications` for cross-links. Both categories can be used together. Each image takes the form `{"src":"figure.webp","alt":"What the figure shows","caption":"Caption and credit"}` inside the images list.
- **Publications** — Add one entry to `publications.json`. Check the complete author list and details against the DOI or PubMed record. Use the DOI without its URL prefix and the date in YYYY-MM or YYYY-MM-DD form. Choose `lab`, `collaboration`, `earlier` or `draft` for the group. Replace a preprint when the final article appears. Years and ordering update automatically. The initial author lists came from Crossref records for the seven supplied DOIs.
- **Joining the lab** — Edit the shared introduction in `recruitment.json` for prospective students and collaborators. The site adds the PI’s name and email from `people.json` after the word “contact”. Confirm openings with the lab before posting them.

## Review and hosting

The neuron mark and the three generated scientific illustrations are placeholders. They depict no experimental data. Confirm the roster, photos, project credits and figures, publication groupings, and recruitment instructions. Remove the review notices from the People and Publications templates after confirmation. The logo and preview-only noindex tag are in `src/components/Site.astro`. Replace the temporary mark, remove its label, and remove noindex when cleared for public indexing.

Commit reviewed edits on a branch in GitHub, open a pull request, and review the build before merging. There is no automatic deployment. The PSU domain and deployment method have not been selected. For a static host, build the approved revision with `npm ci` and `npm test`, then place the contents of `dist/` at the approved web root. If PSU uses GitHub Actions, configure the approved workflow to build the same revision and publish that directory. No hosting credentials belong in the repository.

The site uses Astro, Tailwind CSS and local Source Serif 4 and Source Sans 3 fonts. Font license files are included under `public/fonts/`.
