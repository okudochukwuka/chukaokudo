export const metadata = { title: "Privacy | Chuka Okudo" };

const sections = [
  {
    title: "Who I am",
    body: "This website is run by Chuka Okudo. If you have any question about this policy, email okudochukwuka@gmail.com.",
  },
  {
    title: "What information I collect",
    body: "Analytics data: I use Google Analytics to see how visitors use the site, such as pages viewed, device type, browser and approximate location. This data is collected through cookies and is not used to identify you personally. Purchases: the guide is sold on Selar. Payment is handled entirely by Selar, so I never see your card details. I may receive your name and email from Selar so I can deliver the product and support you. Messages: if you email me or book a consultation, I receive your email address and whatever you choose to tell me.",
  },
  {
    title: "How I use it",
    body: "To improve the website and its content, to deliver and support purchases, and to reply to your messages. I do not sell your personal information.",
  },
  {
    title: "Who else handles your data",
    body: "Google (analytics), Selar (checkout and delivery), Vercel (website hosting), Sanity (blog content management) and WhatsApp (if you join the community group, your use of WhatsApp is governed by its own policy). Each has its own privacy policy.",
  },
  {
    title: "Cookies",
    body: "Google Analytics sets cookies in your browser. You can block or delete cookies in your browser settings, or use Google's opt out browser add on, and the site will still work.",
  },
  {
    title: "How long I keep data",
    body: "Emails and purchase details are kept only as long as needed to support you and meet legal or accounting obligations. Analytics data follows Google's retention settings.",
  },
  {
    title: "Your rights",
    body: "You can ask to see, correct or delete the personal information I hold about you, in line with the Nigeria Data Protection Act 2023 and any other law that applies to you. Email me and I will respond within a reasonable time.",
  },
  {
    title: "Children",
    body: "This site is not directed at children under 13, and I do not knowingly collect their information.",
  },
  {
    title: "Changes to this policy",
    body: "I may update this policy from time to time. The date below shows when it last changed.",
  },
];

export default function Privacy() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-[720px] px-7">
        <h1 className="mb-2 font-serif text-3xl font-bold uppercase">
          Privacy Policy
        </h1>
        <p className="mb-10 text-sm text-inkSoft">
          Last updated: 28 November 2026
        </p>
        {sections.map((s) => (
          <div key={s.title} className="mb-8">
            <h2 className="mb-2 font-serif text-xl font-bold">{s.title}</h2>
            <p className="text-inkSoft">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
