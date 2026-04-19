import Nav from "@/components/Nav";
import Background from "@/components/Background";
import LangSetter from "@/components/LangSetter";
import { getDictionary, hasLocale, locales } from "./dictionaries";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <LangSetter lang={lang} />
      <Background />
      <Nav lang={lang} dict={dict.nav} />
      <main className="main-content">
        {children}
      </main>
    </>
  );
}
