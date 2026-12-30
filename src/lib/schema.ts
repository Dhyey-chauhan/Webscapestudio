import { z } from 'zod';
import { limits, messages, needs } from './enquiry';

const image = z.object({
  src: z.string().startsWith('/'),
  alt: z.string().min(8),
});

export const screenSchema = image.extend({
  shape: z.enum(['tall', 'wide']), // 4:5 or 8:5
});

export const conceptSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  index: z.string(),
  name: z.string(),
  summary: z.string(),
  tags: z.array(z.string()).min(1),
  card: image,
  screens: z.array(screenSchema).min(1),
  tone: z.enum(['white', 'night', 'accent']),
});

export const personSchema = z.object({
  name: z.string(),
  role: z.string(),
  bio: z.string(),
  skills: z.array(z.string()),
  photo: image,
});

export type Screen = z.infer<typeof screenSchema>;
export type Concept = z.infer<typeof conceptSchema>;
export type Person = z.infer<typeof personSchema>;

/* Contact form: the server's check. The browser uses checkEnquiry from ./enquiry. */
export const enquirySchema = z.object({
  need: z.enum(needs, { error: messages.need }),
  name: z.string().trim().min(limits.name[0], messages.name).max(limits.name[1], messages.name),
  email: z.email(messages.email).max(limits.email, messages.email),
  message: z.string().trim().min(limits.message[0], messages.message).max(limits.message[1], messages.message),
});

export type Enquiry = z.infer<typeof enquirySchema>;
