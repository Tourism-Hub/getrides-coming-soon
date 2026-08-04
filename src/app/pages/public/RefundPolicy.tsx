import React from 'react';
import { Link } from 'react-router';

interface Section {
  id: string;
  title: string;
  content?: string;
  bullets?: string[];
  note?: string;
}

const SECTIONS: Section[] = [
  {
    id: '1',
    title: 'Overview',
    content:
      'GET RIDES is a bid-based ride marketplace. When a client selects a driver\'s bid and completes payment, a binding service agreement is formed. This policy explains the cancellation and refund rules that apply to all bookings made through the GET RIDES platform.',
  },
  {
    id: '2',
    title: 'Platform Fee',
    content:
      'GET RIDES charges a platform service fee on each completed booking. This fee covers payment processing, contact privacy protection, notifications, customer support, and platform maintenance.',
    bullets: [
      'The platform fee is deducted from the total booking amount before the driver\'s net earnings are calculated.',
      'The platform fee percentage is displayed on the payment confirmation screen before you complete payment.',
      'In the event of an approved refund, the platform fee is refunded in full unless the cancellation occurs after the driver has commenced the trip.',
    ],
  },
  {
    id: '3',
    title: 'Cancellation by Client — Before Payment',
    content:
      'A booking may be cancelled by the client at any time before payment is made without any charge.',
    bullets: [
      'No fee is charged for cancellations before the payment step is completed.',
      'Accepted bids can be declined and the booking returned to BIDS_OPEN status without penalty.',
    ],
  },
  {
    id: '4',
    title: 'Cancellation by Client — After Payment',
    content:
      'Once payment is confirmed, the booking becomes active and the driver is notified. Cancellations after payment are subject to the following rules:',
    bullets: [
      'Cancellation within 1 hour of payment confirmation: Full refund of the booking amount minus the payment processing fee charged by Stripe or PayHere (typically 2–3%).',
      'Cancellation between 1 and 24 hours of payment confirmation: 50% refund of the booking amount.',
      'Cancellation less than 24 hours before the scheduled pickup time, or after the driver has confirmed departure: No refund.',
      'For multi-day tours: if the client cancels after Day 1 has commenced, no refund is issued for completed days.',
    ],
    note: 'Refunds are processed to the original payment method within 5–10 business days depending on your bank or payment provider.',
  },
  {
    id: '5',
    title: 'Cancellation by Driver',
    content:
      'Drivers are expected to honour confirmed bookings. If a driver cancels after payment:',
    bullets: [
      'The client receives a full refund of the booking amount including the platform fee.',
      'The driver\'s cancellation is recorded and may affect their platform standing and access to priority booking pools.',
      'GET RIDES will attempt to assist the client in finding an alternative driver where possible.',
    ],
  },
  {
    id: '6',
    title: 'No-Show Policy',
    content: 'The following no-show rules apply:',
    bullets: [
      'If the driver does not arrive within 30 minutes of the agreed pickup time and cannot be contacted, the client may cancel and receive a full refund.',
      'If the client does not appear within 30 minutes of the agreed pickup time, the driver may mark the booking as a client no-show. No refund is issued in this case.',
      'Both parties are advised to use the in-app messaging to communicate delays before the no-show window expires.',
    ],
  },
  {
    id: '7',
    title: 'Disputed or Failed Payments',
    content:
      'If your payment is charged but the booking confirmation is not received within 10 minutes:',
    bullets: [
      'Contact support immediately at support@getrides.lk with your booking reference.',
      'Do not attempt a second payment — duplicate charges are automatically detected and the second charge will be reversed.',
      'Our team will verify the payment status and either confirm your booking or issue a full refund within 24 hours.',
    ],
  },
  {
    id: '8',
    title: 'How to Request a Refund',
    content: 'To request a refund, follow these steps:',
    bullets: [
      'Log in to your GET RIDES account and go to My Bookings.',
      'Select the booking and tap "Cancel Booking" or "Request Refund".',
      'If the cancellation option is not available (e.g. trip is already in progress), contact our support team at support@getrides.lk.',
      'Include your booking ID, the reason for the cancellation, and any relevant evidence.',
      'Refund eligibility is determined based on the rules in this policy. Our support team will confirm the outcome within 2 business days.',
    ],
  },
  {
    id: '9',
    title: 'Non-Refundable Items',
    content: 'The following are not eligible for refund under any circumstances:',
    bullets: [
      'Platform fees for completed trips.',
      'Booking amounts for trips where the client was a confirmed no-show.',
      'Cancellations made less than 24 hours before pickup where the driver has already departed.',
      'Extra charges agreed between the client and driver outside the platform (GET RIDES is not responsible for off-platform agreements).',
    ],
  },
  {
    id: '10',
    title: 'Currency and Processing',
    content:
      'All refunds are issued in the original currency and to the original payment method used at checkout (credit/debit card via Stripe, or PayHere). GET RIDES does not issue refunds in cash or to a different payment method than the one used for the original purchase. Processing times are subject to your bank or payment provider and are typically 5–10 business days.',
  },
  {
    id: '11',
    title: 'Contact Us',
    content:
      'For cancellation and refund inquiries, please contact our support team:',
    bullets: [
      'Email: support@getrides.lk',
      'Response time: within 2 business days',
      'For urgent issues (e.g. driver no-show, payment error), include "URGENT" in your email subject line.',
    ],
  },
];

export default function RefundPolicy() {
  return (
    <main className="pt-20 min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#2361DD]/10 text-[#2361DD] text-xs font-bold uppercase tracking-widest mb-5">
            Legal
          </span>
          <h1 className="text-4xl lg:text-5xl font-black text-[#0B1F3A] leading-tight mb-4">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="text-slate-400 text-sm">Last Updated: June 2025</p>
          <p className="text-slate-500 leading-relaxed mt-4 max-w-2xl">
            This policy covers cancellations, refunds, and no-show rules for bookings made on the
            GET RIDES platform. Please read this carefully before completing a payment.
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
              <ul className="flex flex-col gap-2 mb-4">
                {s.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2361DD] shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            )}
            {s.note && (
              <div className="bg-[#F4F7FF] rounded-xl px-5 py-4 text-sm text-[#2361DD]">
                <strong>Note:</strong> {s.note}
              </div>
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
            <Link to="/privacy" className="text-[#2361DD] hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
