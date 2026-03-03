import React from 'react';
import { useParams, Link } from 'react-router';
import { Button } from '../components/ui/button';

const TOPIC_CONTENT: Record<string, { title: string; body: string }> = {
  faq: {
    title: 'Frequently Asked Questions',
    body: 'Here are answers to common questions about booking, payments, cancellations, and more. If you need further help, contact support@swiftride.com.',
  },
  terms: {
    title: 'Terms & Conditions',
    body: 'These are the terms and conditions for using SwiftRide. By using the service you agree to these terms.',
  },
  privacy: {
    title: 'Privacy Policy',
    body: 'We respect your privacy. This page describes how we collect and use your data.',
  },
  refund: {
    title: 'Refund Policy',
    body: 'Refunds are handled according to our policy. Cancellations within allowed timeframes may be eligible for a refund.',
  },
  about: {
    title: 'About Us',
    body: 'SwiftRide connects travelers with reliable bus operators for comfortable and affordable journeys. Our mission is to make travel easy for everyone.',
  },
};

export const SupportPage = () => {
  const { topic } = useParams<{ topic?: string }>();
  const key = topic || 'faq';
  const content = TOPIC_CONTENT[key] || { title: 'Support', body: 'Select a topic to view details.' };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Support</h1>
          <p className="text-gray-600">Select a topic to view details or reach out to our support team.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-1 bg-white rounded-xl p-4 shadow-sm">
            <nav className="space-y-2">
              {Object.keys(TOPIC_CONTENT).map((t) => (
                <Link key={t} to={`/support/${t}`} className={`block p-2 rounded-lg hover:bg-blue-50 ${key === t ? 'bg-blue-100 font-semibold' : 'text-gray-700'}`}>
                  {TOPIC_CONTENT[t].title}
                </Link>
              ))}
            </nav>
          </div>

          <div className="md:col-span-3 bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{content.title}</h2>
            <p className="text-gray-600 mb-6">{content.body}</p>
            <Button asChild>
              <a href="mailto:support@swiftride.com">Contact Support</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
