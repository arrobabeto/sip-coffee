import { z } from "zod"
import { orbiSchema } from "~/lib/section-schema-base"

const text = z.union([
  z.string(),
  z.object({ en: z.string() }).catchall(z.string().optional()),
])
const link = z.object({ label: text, href: z.string().min(1) })
const image = z.object({ src: z.string().min(1), alt: text })
const section = <T extends z.ZodType>(content: T) =>
  z.object({ content, _orbi: orbiSchema })

export const sipHeroSchema = section(
  z.object({
    brand: text,
    navLinks: z.array(link),
    login: link,
    kicker: text,
    titleTop: text,
    titleBottom: text,
    description: text,
    actions: z.array(link),
    trust: text,
    image,
  }),
)

export const sipOrderSchema = section(
  z.object({
    eyebrow: text,
    title: text,
    description: text,
    actions: z.array(link),
    note: text,
  }),
)

export const sipValuesSchema = section(
  z.object({
    eyebrow: text,
    title: text,
    description: text,
    panels: z.array(
      z.object({ number: text, title: text, description: text, image }),
    ),
    cta: link,
  }),
)

export const sipBranchesSchema = section(
  z.object({
    title: text,
    description: text,
    branches: z.array(
      z.object({
        name: text,
        addressLabel: text,
        address: text,
        hoursLabel: text,
        hours: text,
        cta: link,
        image,
      }),
    ),
  }),
)

export const sipCoffeeSchema = section(
  z.object({
    eyebrow: text,
    title: text,
    description: text,
    cardTitle: text,
    badge: text,
    facts: z.array(
      z.object({ label: text, status: text.optional(), value: text }),
    ),
    ctaTitle: text,
    ctaText: text,
    image,
  }),
)

export const sipMenuSchema = section(
  z.object({
    eyebrow: text,
    title: text,
    items: z.array(z.object({ title: text, description: text, image })),
    actions: z.array(link),
  }),
)

export const sipSafeSpaceSchema = section(
  z.object({
    title: text,
    description: text,
    quote: text,
    cta: link,
    image,
  }),
)

export const sipCommunitySchema = section(
  z.object({
    eyebrow: text,
    title: text,
    items: z.array(z.object({ eyebrow: text, title: text, description: text })),
    actions: z.array(link),
  }),
)

export const sipLocationsSchema = section(
  z.object({
    title: text,
    locations: z.array(
      z.object({ name: text, address: text, hours: text, cta: link, image }),
    ),
  }),
)

export const sipFaqSchema = section(
  z.object({ title: text, questions: z.array(text) }),
)

export const sipClosingSchema = section(
  z.object({ eyebrow: text, title: text, actions: z.array(link) }),
)

export const sipFooterSchema = section(
  z.object({
    brand: text,
    eyebrow: text,
    description: text,
    columns: z.array(
      z.object({ title: text, lines: z.array(text), links: z.array(link) }),
    ),
    legal: text,
    legalLinks: z.array(link),
  }),
)

export type SipHeroContent = z.infer<typeof sipHeroSchema>["content"]
export type SipOrderContent = z.infer<typeof sipOrderSchema>["content"]
export type SipValuesContent = z.infer<typeof sipValuesSchema>["content"]
export type SipBranchesContent = z.infer<typeof sipBranchesSchema>["content"]
export type SipCoffeeContent = z.infer<typeof sipCoffeeSchema>["content"]
export type SipMenuContent = z.infer<typeof sipMenuSchema>["content"]
export type SipSafeSpaceContent = z.infer<typeof sipSafeSpaceSchema>["content"]
export type SipCommunityContent = z.infer<typeof sipCommunitySchema>["content"]
export type SipLocationsContent = z.infer<typeof sipLocationsSchema>["content"]
export type SipFaqContent = z.infer<typeof sipFaqSchema>["content"]
export type SipClosingContent = z.infer<typeof sipClosingSchema>["content"]
export type SipFooterContent = z.infer<typeof sipFooterSchema>["content"]
