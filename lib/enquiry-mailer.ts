type EnquiryEmail = {
  reference: string
  name: string
  email: string
  phone: string
  courseName: string
  learnerLevel: string
  message: string
  source: string
}

function formspreeEndpoint(): string | null {
  const value = process.env.FORMSPREE_FORM_ID?.trim()
  if (!value) return null
  return /^https?:\/\//i.test(value) ? value : `https://formspree.io/f/${value}`
}

export async function sendEnquiryEmail(enquiry: EnquiryEmail): Promise<void> {
  const endpoint = formspreeEndpoint()
  if (!endpoint) {
    console.warn('[v0] FORMSPREE_FORM_ID is not set — the enquiry was saved but no email was sent.')
    return
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      _subject: `New enquiry — ${enquiry.courseName || 'General enquiry'} — ${enquiry.name}`,
      reference: enquiry.reference,
      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone || 'Not provided',
      course: enquiry.courseName || 'General enquiry',
      learner_level: enquiry.learnerLevel || 'Not provided',
      message: enquiry.message || 'Not provided',
      source: enquiry.source,
    }),
    signal: AbortSignal.timeout(8000),
  })

  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(
      `Formspree responded with ${response.status}${detail ? `: ${detail.slice(0, 200)}` : ''}`
    )
  }
}
