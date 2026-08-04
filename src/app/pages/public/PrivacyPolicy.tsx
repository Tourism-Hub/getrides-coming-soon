import React from 'react';
import { Link } from 'react-router';

interface Section {
  id: string;
  title: string;
  content?: string;
  bullets?: string[];
}

const SECTIONS: Section[] = [
  {
    id: '1',
    title: 'Information We Collect',
    content:
      'When you register and use GET RIDES, we collect the following categories of personal information:',
    bullets: [
      'Account information: full name, email address, phone number, and password (stored as a bcrypt hash).',
      'Profile information: profile photo, vehicle details (for drivers), and preferred payment methods.',
      'Booking data: pickup and drop-off locations, dates, rental type, and trip history.',
      'Payment information: payment method type and last four digits of card. Full card numbers are processed directly by Stripe or PayHere and are never stored on our servers.',
      'Communications: messages sent through the platform between clients and drivers.',
      'Device and usage data: IP address, browser type, operating system, and pages visited.',
    ],
  },
  {
    id: '2',
    title: 'How We Use Your Information',
    content: 'We use your personal information for the following purposes:',
    bullets: [
      'To create and manage your account and provide our booking and ride-matching services.',
      'To process payments and issue refunds through our payment partners (Stripe and PayHere).',
      'To match clients with suitable drivers based on location, vehicle type, and availability.',
      'To send booking confirmations, trip updates, and service notifications via email and SMS.',
      'To enforce our contact privacy model — driver and client contact details are only revealed to the counterparty after a confirmed payment.',
      'To detect fraud, prevent abuse, and maintain platform security.',
      'To comply with applicable Sri Lankan and international laws and regulations.',
    ],
  },
  {
    id: '3',
    title: 'Contact Privacy Model',
    content:
      'GET RIDES operates a strict contact privacy model that is central to our service. Before a booking payment is confirmed:',
    bullets: [
      'Clients cannot see a driver\'s phone number, email address, or last name.',
      'Drivers cannot see a client\'s phone number, email address, or last name.',
      'Only the driver\'s first name, vehicle details, rating, and bid price are visible to clients during the bidding process.',
    ],
  },
  {
    id: '4',
    title: 'Information Sharing',
    content:
      'We do not sell, rent, or trade your personal information to third parties. We share data only in the following circumstances:',
    bullets: [
      'With payment processors (Stripe, PayHere) solely to complete transactions — they receive only the data required by their APIs.',
      'With SMS and email service providers (Twilio, SendGrid) to deliver notifications — they receive only the recipient address/number and message content.',
      'With cloud infrastructure providers (Amazon Web Services) for hosting — data is stored in the Asia Pacific (Singapore) region.',
      'With law enforcement or regulatory authorities when required by law or to protect the safety of users.',
      'In the event of a merger, acquisition, or sale of GET RIDES, in which case users will be notified.',
    ],
  },
  {
    id: '5',
    title: 'Data Security',
    content:
      'We implement industry-standard security measures to protect your personal data:',
    bullets: [
      'All data in transit is encrypted using TLS 1.2 or higher.',
      'Phone numbers and email addresses are encrypted at rest using AES-256.',
      'Passwords are hashed using bcrypt with a cost factor of 12 — we cannot recover your password.',
      'Payment data is never stored on our servers — it is handled exclusively by PCI-compliant payment processors.',
      'Access tokens expire after 15 minutes; refresh tokens are stored in HttpOnly cookies.',
      'Every contact reveal event is logged with the booking ID, viewer identity, role, and timestamp.',
    ],
  },
  {
    id: '6',
    title: 'Data Retention',
    content:
      'We retain your personal information for as long as your account is active and as required by law. Specifically:',
    bullets: [
      'Account data is retained for the duration of your account and for 2 years after deletion.',
      'Booking and payment records are retained for 7 years to comply with financial regulations.',
      'Contact reveal audit logs are retained permanently.',
      'You may request deletion of your account and associated data by contacting us at support@getrides.lk.',
    ],
  },
  {
    id: '7',
    title: 'Cookies and Tracking',
    content:
      'GET RIDES uses the following types of cookies and local storage:',
    bullets: [
      'Session cookies: required for authentication and to keep you logged in.',
      'Preference cookies: to remember your language and display preferences.',
      'We do not use third-party advertising cookies or cross-site tracking.',
    ],
  },
  {
    id: '8',
    title: 'Your Rights',
    content:
      'Depending on your location, you may have the following rights regarding your personal data:',
    bullets: [
      'Access: request a copy of the personal data we hold about you.',
      'Correction: request correction of inaccurate or incomplete data.',
      'Deletion: request deletion of your personal data, subject to legal retention obligations.',
      'Portability: request your data in a machine-readable format.',
      'Objection: object to processing of your data for marketing purposes.',
      'To exercise any of these rights, contact us at support@getrides.lk.',
    ],
  },
  {
    id: '9',
    title: 'Third-Party Services',
    content:
      'Our platform integrates with third-party services that have their own privacy policies. We encourage you to review:',
    bullets: [
      'Stripe Privacy Policy (payment processing for cards)',
      'PayHere Privacy Policy (payment processing for local Sri Lankan payments)',
      'Twilio Privacy Policy (SMS and WhatsApp notifications)',
      'SendGrid Privacy Policy (email notifications)',
      'Google Maps Privacy Policy (location and mapping services)',
    ],
  },
  {
    id: '10',
    title: 'Changes to This Policy',
    content:
      'We may update this Privacy Policy from time to time. When we do, we will revise the "Last Updated" date at the top of this page and, where the changes are significant, notify you by email or in-app notification. Continued use of GET RIDES after changes are posted constitutes your acceptance of the updated policy.',
  },
  {
    id: '11',
    title: 'Contact Us',
    content:
      'If you have any questions, concerns, or requests regarding this Privacy Policy or the handling of your personal data, please contact us:',
    bullets: [
      'Email: support@getrides.lk',
      'Website: https://www.getrides.lk',
      'Address: GET RIDES, Sri Lanka',
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="pt-20 min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#2361DD]/10 text-[#2361DD] text-xs font-bold uppercase tracking-widest mb-5">
            Legal
          </span>
          <h1 className="text-4xl lg:text-5xl font-black text-[#0B1F3A] leading-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-slate-400 text-sm">Last Updated: June 2025</p>
          <p className="text-slate-500 leading-relaxed mt-4 max-w-2xl">
            This Privacy Policy explains how GET RIDES collects, uses, stores, and protects your
            personal information when you use our platform. By using GET RIDES, you agree to the
            practices described in this policy.
          </p>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 py-10">
        <div className="bg-[#F4F7FF] rounded-2xl p-6 lg:p-8">
          <h2 className="text-xs font-black text-[#2361DD] uppercase tracking-widest mb-4">
            Contents
          </h2>
          <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#section-${s.id}`}
                  className="text-sm text-slate-600 hover:text-[#2361DD] transition-colors"
                >
                  {s.id}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sections */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 pb-20 flex flex-col gap-10">
        {SECTIONS.map((s) => (
          <div
            key={s.id}
            id={`section-${s.id}`}
            className="border-t border-slate-100 pt-8 scroll-mt-24"
          >
            <h2 className="text-lg font-black text-[#0B1F3A] mb-4">
              {s.id}. {s.title}
            </h2>
            {s.content && <p className="text-slate-600 leading-relaxed mb-4">{s.content}</p>}
            {s.bullets && (
              <ul className="flex flex-col gap-2">
                {s.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2361DD] shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

        {/* Related links */}
        <div className="border-t border-slate-100 pt-8">
          <p className="text-sm text-slate-500">
            See also:{' '}
            <Link to="/terms" className="text-[#2361DD] hover:underline">
              Terms &amp; Conditions
            </Link>{' '}
            and{' '}
            <Link to="/refund-policy" className="text-[#2361DD] hover:underline">
              Refund &amp; Cancellation Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
