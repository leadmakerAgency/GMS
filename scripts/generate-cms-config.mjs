import fs from "node:fs";
import path from "node:path";

// Regenerates admin/config.yml. Keep this string in sync with that file —
// running `npm run cms:config` must reproduce it byte-for-byte.
const config = `# yaml-language-server: $schema=https://unpkg.com/@sveltia/cms/schema/sveltia-cms.json
#
# Sveltia CMS configuration for GMS blog.
#
# LOGIN (production): open /admin, click "Sign In Using Access Token", and paste
# a GitHub Personal Access Token (fine-grained; Contents: Read and write on the
# leadmakerAgency/GMS repo). No OAuth app or Cloudflare worker required.
# See docs/CMS-SETUP.md for full instructions.
#
# LOCAL EDITING: run \`npm run dev\`, open http://localhost:8080/admin/ in Chrome
# or Edge, and click "Work with Local Repository" — Sveltia uses the browser
# File System Access API to write directly to content/blog/ on your machine.

backend:
  name: github
  repo: leadmakerAgency/GMS
  branch: main

media_folder: assets/blog
public_folder: /assets/blog

collections:
  - name: blog
    label: Blog Posts
    label_singular: Blog Post
    identifier_field: title
    summary: "{{title}}  ·  {{date}}"
    folder: content/blog
    create: true
    delete: true
    slug: "{{slug}}"
    extension: md
    format: frontmatter
    fields:
      - { label: Title, name: title, widget: string }
      - {
          label: Date,
          name: date,
          widget: datetime,
          format: "YYYY-MM-DD",
          time_format: false,
          hint: "Publication date.",
        }
      - {
          label: Excerpt,
          name: excerpt,
          widget: text,
          hint: "Shown on the blog listing card. Keep it to 1–2 sentences.",
        }
      - {
          label: Category,
          name: category,
          widget: select,
          options:
            [
              General,
              Pensions,
              Wealth,
              Investing,
              "Health Insurance",
              "Life Insurance",
              "Income Protection",
              "Tax & Currency",
            ],
          required: false,
        }
      - {
          label: Location,
          name: location,
          widget: select,
          options:
            [
              All,
              Cambodia,
              China,
              India,
              Indonesia,
              Laos,
              Malaysia,
              Myanmar,
              Philippines,
              Thailand,
              Vietnam,
            ],
          default: All,
          required: false,
        }
      - {
          label: Author,
          name: author,
          widget: string,
          default: "Paul Beale",
          required: false,
        }
      - {
          label: Featured image,
          name: image,
          widget: image,
          required: false,
          hint: "Uploaded to assets/blog/. Shown as a hero image on the post page and as a card thumbnail on the listing.",
        }
      - {
          label: Featured,
          name: featured,
          widget: boolean,
          default: false,
          required: false,
          hint: "Pin to the top of the blog listing.",
        }
      - { label: Body, name: body, widget: markdown }
`;

const outputPath = path.join(process.cwd(), "admin/config.yml");
fs.writeFileSync(outputPath, config);
console.log(`Wrote ${outputPath}`);
