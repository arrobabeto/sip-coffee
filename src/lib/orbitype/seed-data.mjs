/** Mock CMS rows used for local development and validation. */
import { sipHomepageSections } from "./sip-homepage-sections.mjs"

const now = () => new Date().toISOString()

export function buildSeedPages(_options = {}) {
  return [
    {
      id: "seed-home",
      slug: "home",
      title: { en: "SIP Coffee Studio" },
      lead: { en: "Cafetería de especialidad en San Luis Potosí." },
      img: "",
      keywords: ["café", "especialidad", "San Luis Potosí"],
      head: {},
      created_at: now(),
      updated_at: now(),
      sections: sipHomepageSections,
    },
  ]
}

export function buildSeedPosts() {
  return [
    {
      id: "seed-post-1",
      title: {
        en: "Getting started with sections",
        de: "Erste Schritte mit Abschnitten",
      },
      lead: {
        en: "<p>How CMS JSON becomes rendered HTML.</p>",
        de: "<p>Wie CMS-JSON zu gerendertem HTML wird.</p>",
      },
      img: "",
      status: {
        options: ["draft", "review", "published"],
        value: "published",
      },
      keywords: ["sections", "orbitype"],
      created_at: now(),
      updated_at: now(),
      sections: [
        {
          title: {
            en: "One file per section",
            de: "Erste Schritte mit Abschnitten",
          },
          content: {
            en: "<p>Create <code>SectionName.astro</code> in <code>src/components/sections/</code>. The filename must match <code>_orbi.component</code> exactly.</p>",
            de: "<p>Erstellen Sie <code>SectionName.astro</code>. Der Dateiname muss genau <code>_orbi.component</code> entsprechen.</p>",
          },
          _orbi: { component: "SectionProse" },
        },
      ],
    },
  ]
}
