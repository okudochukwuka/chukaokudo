export const metadata = { title: "Terms | Chuka Okudo" };

const sections = [
  {
    title: "Using this website",
    body: "By using chukaokudo.com you agree to these terms. If you do not agree, please do not use the site.",
  },
  {
    title: "The guide and other digital products",
    body: "Purchases are completed on Selar, and Selar's own terms apply to the transaction. When you buy a guide you receive a personal, non transferable licence to read and use it for yourself. You may not copy, resell, share or redistribute it, in whole or in part, without written permission.",
  },
  {
    title: "Refunds",
    body: "Because the guide is a digital product delivered instantly, all sales are final unless the product is faulty, was not delivered, or the law or Selar's policy requires otherwise. If something went wrong with your purchase, email okudochukwuka@gmail.com and I will do my best to fix it.",
  },
  {
    title: "Educational content only",
    body: "Everything on this site, including the guide and blog posts, is general educational information about AI, IT and cybersecurity. It is not legal, financial or professional security advice for your specific situation, and no outcome is guaranteed. Use your own judgement and seek professional help for high stakes decisions.",
  },
  {
    title: "Consultations",
    body: "Consultations and project work are arranged by email. Scope, price and timing are agreed in writing before work starts, and those agreed terms take priority over anything general on this page.",
  },
  {
    title: "Intellectual property",
    body: "The site, its text, design, images, video and the guide are owned by Chuka Okudo unless stated otherwise. You may quote short excerpts with a clear credit and link back to the site.",
  },
  {
    title: "Third party links and services",
    body: "The site links to services such as Selar and WhatsApp. I do not control them and am not responsible for their content, availability or practices.",
  },
  {
    title: "Limitation of liability",
    body: "The site and its content are provided as they are. To the fullest extent the law allows, I am not liable for any loss or damage arising from your use of the site or reliance on its content. Nothing here limits any right you have that cannot be limited by law.",
  },
  {
    title: "Governing law",
    body: "These terms are governed by the laws of the Federal Republic of Nigeria.",
  },
  {
    title: "Changes and contact",
    body: "I may update these terms from time to time, and the date below shows the latest version. Questions? Email okudochukwuka@gmail.com.",
  },
];

export default function Terms() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-[720px] px-7">
        <h1 className="mb-2 font-serif text-3xl font-bold uppercase">
          Terms of Sale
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
