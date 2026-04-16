import { Phone, Mail, MapPin } from "lucide-react";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { DATA } from "@/data/portfolio";

export default function Contact() {
  const { contact } = DATA;
  const infos = [
    { icon: <Phone size={20} strokeWidth={1.6} />, lbl: "N° Téléphone", val: contact.phone },
    { icon: <Mail size={20} strokeWidth={1.6} />, lbl: "Email", val: contact.email },
    { icon: <MapPin size={20} strokeWidth={1.6} />, lbl: "Localisation", val: contact.address },
  ];
  return (
    <>
      <div className="contact-hero">
        <h1>GET IN <span className="gt">TOUCH</span></h1>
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
        <ContactForm />
      </div>
      <CTA />
      <Footer />
    </>
  );
}
