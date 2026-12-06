import type { Metadata } from 'next';
import { Mail, MessageSquare } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Request a new English grammar or creative writing PDF topic, report an issue, or get in touch with Gateway to English.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-8">
      <div className="sticker-card bg-[#6BB6FF] text-[#1B1B3A] p-8 space-y-2">
        <h1 className="font-display font-black text-4xl">Contact Us</h1>
        <p className="text-sm sm:text-base font-medium">
          Want to suggest a new PDF topic or report a typo? We would love to hear from you.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sticker-card bg-white dark:bg-[#212142] p-6 space-y-3">
          <Mail className="h-7 w-7 text-[#FF5A4E]" />
          <h2 className="font-display font-black text-xl">Email Support</h2>
          <p className="text-sm text-[#52527A] dark:text-[#B8B5D0]">
            Send topic requests, feedback, or copyright inquiries directly to:
          </p>
          <p className="font-bold text-sm text-[#FF5A4E]">
            hello@gatewaytoenglish.com
          </p>
        </div>

        <div className="sticker-card bg-white dark:bg-[#212142] p-6 space-y-3">
          <MessageSquare className="h-7 w-7 text-[#3DDC97]" />
          <h2 className="font-display font-black text-xl">Topic Requests</h2>
          <p className="text-sm text-[#52527A] dark:text-[#B8B5D0]">
            Tell us which grammar rule, essay format, or exam worksheet you need next—we publish new PDFs weekly.
          </p>
        </div>
      </div>
    </div>
  );
}

