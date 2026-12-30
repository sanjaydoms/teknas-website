import React, { useEffect } from 'react';

const SECTIONS = [
  {
    title: 'What we collect',
    body: [
      'When you send an enquiry, we collect what you type into the form: your name or business name, your email address or phone number, the products and quantities you are interested in, and any message you add.',
      'We do not take payments on this website and do not ask for card or bank details.',
    ],
  },
  {
    title: 'How we use it',
    body: [
      'We use your details to reply to your enquiry and to arrange supply if you decide to go ahead. We do not sell your details.',
    ],
  },
  {
    title: 'Where it is kept',
    body: [
      'Enquiries are saved in the private customer database of TEKNAS PAINTS, which is hosted by Supabase in South Korea. Only people we have given access to can open it. We keep an enquiry for as long as we need it to deal with your request and to meet any legal record-keeping duties.',
    ],
  },
  {
    title: 'What is stored in your browser',
    body: [
      'The products in your cart are saved in your own browser so they are still there when you return. They are sent to us only if you submit an enquiry. This website does not use advertising or analytics cookies.',
    ],
  },
  {
    title: 'Other services this website uses',
    body: [
      'The website is hosted by Vercel, its fonts are loaded from Google Fonts, and some photographs are loaded from Unsplash. Like any web server, these services receive technical information such as your IP address when your browser loads the page.',
    ],
  },
  {
    title: 'Your choices',
    body: [
      'You can ask us to show you, correct or delete the details you have sent us. Send us a message through the enquiry form and include the email address or phone number you used so we can find your enquiry.',
    ],
  },
];

export default function PrivacyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="w-full teknas-paper-bg text-[#050505] pt-32 sm:pt-40 pb-20 sm:pb-28 px-6 sm:px-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-tight leading-[0.95]">
          PRIVACY <span className="text-[#E50916]">POLICY.</span>
        </h1>
        <p className="mt-5 text-base text-[#1F1F1F] leading-relaxed">
          This policy covers teknaspaints.com and ecoturp.com, both run by TEKNAS PAINTS. Last
          updated 29 December 2026.
        </p>

        {SECTIONS.map((section) => (
          <section key={section.title} className="mt-10 space-y-3">
            <h2 className="font-heading text-xl font-bold">{section.title}</h2>
            {section.body.map((text) => (
              <p key={text} className="text-base text-[#1F1F1F] leading-relaxed">
                {text}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
