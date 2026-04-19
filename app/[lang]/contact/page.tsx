import { notFound } from "next/navigation";
import { Phone, Mail, MapPin } from "lucide-react";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { getDictionary, hasLocale } from "../dictionaries";
import { DATA } from "@/data/portfolio";

const icons = [
  <Phone key="phone" size={20} strokeWidth={1.6} />,
  <Mail key="mail" size={20} strokeWidth={1.6} />,
  <MapPin key="map" size={20} strokeWidth={1.6} />,
];

export default async function Contact({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const c = dict.contact;

  const infos = [
    { icon: icons[0], lbl: c.phoneLabel, val: DATA.contact.phone },
    { icon: icons[1], lbl: c.emailLabel, val: DATA.contact.email },
    { icon: icons[2], lbl: c.locationLabel, val: DATA.contact.address },
  ];

  return (
    <>
      <div className="contact-hero">
        <h1>{c.heroLine1} <span className="gt">{c.heroLine2}</span></h1>
      </div>
      <div className="cwrap">
        <div>
          {infos.map((info, i) => (
            <div key={i} className="ci">
              <div className="ci-icon">{info.icon}</div>
              <div>
                <div className="ci-lbl">{info.lbl}</div>
                <div className="ci-val">{info.val}</div>
              </div>
            </div>
          ))}
        </div>
        <ContactForm dict={c.form} />
      </div>
      <CTA dict={dict.cta} />
      <Footer />
    </>
  );
}
