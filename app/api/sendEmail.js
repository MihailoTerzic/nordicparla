import  { NextApiRequest, NextApiResponse } from 'next';
import { Resend } from '@resend/node';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, email, phone, service, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Name, email, and message are required' });
  }

  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL, // Your verified sender email
      to: 'info@nordicparla.com', // Your company email
      subject: `Kontaktformulär: ${service || 'Allmänt meddelande'}`,
      text: `
        Namn: ${name}
        E-post: ${email}
        Telefon: ${phone || 'Ingen'}
        Tjänst: ${service || 'Ingen'}
        Meddelande: ${message}
      `,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Email send error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}
