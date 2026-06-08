import type { ContactFormData } from '@/types';

const SUBMIT_URL = 'https://api.web3forms.com/submit';

export async function submitContactForm(data: ContactFormData): Promise<boolean> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  if (!accessKey) return false;

  const formData = new FormData();
  formData.append('access_key', accessKey);
  formData.append('name', data.name);
  formData.append('email', data.email);
  formData.append('subject', data.subject);
  formData.append('message', data.message);
  if (data.company) formData.append('company', data.company);
  if (data.budget) formData.append('budget', data.budget);
  formData.append('from_name', 'Nexus Contact Form');

  const res = await fetch(SUBMIT_URL, { method: 'POST', body: formData });
  const result = await res.json();
  return Boolean(result.success);
}
