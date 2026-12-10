import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

const link = z.object({
  label: z.string(),
  href: z.string(),
});

// Los campos opcionales del panel pueden llegar como cadena vacía
const optionalUrl = z.preprocess(
  (value) => (value === '' ? undefined : value),
  z.string().url().optional(),
);
const optionalTagColor = z.preprocess(
  (value) => (value === '' ? undefined : value),
  z.enum(['orange', 'red']).optional(),
);

const videos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/videos' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['reels', 'shorts', 'podcast', 'social', 'eventos', 'youtube', 'otros']),
    client: z.string(),
    duration: z.string(),
    image: z.string(),
    description: z.string(),
    featured: z.boolean().default(false),
    url: optionalUrl,
    year: z.string().optional(),
    software: z.string().optional(),
  }),
});

const site = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/site' }),
  schema: z.object({
    brand_name: z.string(),
    brand_accent: z.string(),
    tagline: z.string(),
    footer_tagline: z.string(),
    email: z.string(),
    phone: z.string(),
    phone_digits: z.string(),
    whatsapp_message: z.string(),
    location: z.string(),
    seo_title: z.string(),
    seo_description: z.string(),
    seo_keywords: z.string(),
    socials: z.array(
      z.object({
        label: z.string(),
        href: z.string(),
        icon: z.string(),
      }),
    ),
  }),
});

const hero = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/hero' }),
  schema: z.object({
    badge: z.string(),
    heading_line_1: z.string(),
    heading_line_2: z.string(),
    description: z.string(),
    primary_cta: link,
    secondary_cta: link,
    background_image: z.string(),
  }),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: z.object({
    eyebrow: z.string(),
    title: z.string(),
    description: z.string(),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: z.object({
    eyebrow: z.string(),
    title: z.string(),
    description: z.string(),
  }),
});

const serviceItems = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services/items' }),
  schema: z.object({
    order: z.coerce.number().default(0),
    title: z.string(),
    description: z.string(),
    icon: z.string(),
    tag: z.string(),
    accent: z.enum(['orange', 'red', 'vivid']),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/about' }),
  schema: z.object({
    eyebrow: z.string(),
    title: z.string(),
    image: z.string(),
    image_alt: z.string(),
    name: z.string(),
    role: z.string(),
    quote: z.string(),
    paragraphs: z.array(z.string()),
    highlights: z.array(
      z.object({
        title: z.string(),
        text: z.string(),
        icon: z.string(),
        accent: z.enum(['orange', 'red']),
      }),
    ),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/gallery' }),
  schema: z.object({
    eyebrow: z.string(),
    title: z.string(),
  }),
});

const galleryItems = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gallery/items' }),
  schema: z.object({
    order: z.coerce.number().default(0),
    image: z.string(),
    alt: z.string(),
    title: z.string().optional(),
    subtitle: z.string().optional(),
    tag: z.string().optional(),
    tag_color: optionalTagColor,
    accent: z.enum(['orange', 'red']),
  }),
});

const process = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/process' }),
  schema: z.object({
    eyebrow: z.string(),
    title: z.string(),
    description: z.string(),
  }),
});

const processItems = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/process/items' }),
  schema: z.object({
    order: z.coerce.number().default(0),
    stage: z.string(),
    title: z.string(),
    text: z.string(),
    deliverable: z.string(),
    accent: z.enum(['red', 'orange', 'vivid', 'emerald']),
  }),
});

const contact = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/contact' }),
  schema: z.object({
    eyebrow: z.string(),
    title: z.string(),
    description: z.string(),
    whatsapp_label: z.string(),
    email_label: z.string(),
    location_label: z.string(),
    socials_heading: z.string(),
  }),
});

export const collections = {
  videos,
  site,
  hero,
  portfolio,
  services,
  serviceItems,
  about,
  gallery,
  galleryItems,
  process,
  processItems,
  contact,
};
