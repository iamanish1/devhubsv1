'use server'

import { revalidatePath } from 'next/cache'

export async function submitApplication(prevState: any, formData: FormData) {
    const name = formData.get('name')
    const email = formData.get('email')
    const level = formData.get('level')
    const reason = formData.get('reason')
    const time = formData.get('time')

    // Validate fields (basic validation)
    if (!name || !email || !level || !reason || !time) {
        return { message: 'Please fill in all fields.', success: false }
    }

    // ---------------------------------------------------------------------------
    // SEND DATA TO WEBHOOK (Connected to Google Sheets via Zapier/Make)
    // ---------------------------------------------------------------------------

    // Fallback URL for demo purposes or local development (no-op)
    const WEBHOOK_URL = process.env.FORM_SUBMISSION_URL;

    if (WEBHOOK_URL) {
        try {
            const response = await fetch(WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    email,
                    level,
                    reason,
                    time,
                    submittedAt: new Date().toISOString(),
                    source: 'devhubs-website'
                }),
            });

            if (!response.ok) {
                console.error('Webhook submission error:', response.statusText);
            }
        } catch (error) {
            console.error('Webhook connection error:', error);
        }
    } else {
        console.log('--- FORM SUBMISSION (No Webhook URL Configured) ---')
        console.log({ name, email, level, reason, time })
        console.log('--- Set FORM_SUBMISSION_URL in .env to connect to Google Sheets ---')
    }

    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return { message: 'Application received!', success: true }
}
