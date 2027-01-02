// Contact form rules shared by the browser and the server. Kept free of zod so
// the browser bundle stays small; the server re-checks with the zod schema.
export const needs = ['Website', 'Dashboard', 'Website redesign', 'Custom software', 'Mobile app', 'Not sure yet'] as const;

export const limits = { name: [2, 120], email: 200, message: [10, 5000] } as const;

export const messages = {
  need: 'Choose what you need.',
  name: 'Tell us your name.',
  email: 'Enter a valid email address.',
  message: 'A sentence or two helps us reply properly.',
} as const;

type Fields = { need: string; name: string; email: string; message: string };

/** Quick browser-side check. Returns one message per invalid field. */
export function checkEnquiry(f: Fields): Record<string, string> {
  const errors: Record<string, string> = {};
  const name = f.name.trim();
  const message = f.message.trim();
  if (!(needs as readonly string[]).includes(f.need)) errors.need = messages.need;
  if (name.length < limits.name[0] || name.length > limits.name[1]) errors.name = messages.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email) || f.email.length > limits.email) errors.email = messages.email;
  if (message.length < limits.message[0] || message.length > limits.message[1]) errors.message = messages.message;
  return errors;
}
