import type { ContactFormData } from '@/types';

const SUBMIT_URL = 'https://api.web3forms.com/submit';

/** Public Web3Forms key — also set via NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY on deploy */
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? '5332d39a-7f30-4e3f-a1d6-cd4a7285a1cb';

export async function submitContactForm(data: ContactFormData): Promise<boolean> {
  try {
    const res = await fetch(SUBMIT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
        ...(data.company && { company: data.company }),
        ...(data.budget && { budget: data.budget }),
        from_name: 'Nexus Contact Form',
      }),
    });

    if (!res.ok) return false;

    const result = (await res.json()) as { success?: boolean };
    return Boolean(result.success);
  } catch {
    return false;
  }
}
