import { Metadata } from 'next'
import ContactClient from './contact-client'

export const metadata: Metadata = {
  title: 'Contact Us - The Yoga Institute',
  description: 'Get in touch with The Yoga Institute. Fill out the contact form or reach us via email or phone.',
}

export default function ContactPage() {
  return <ContactClient />
}
