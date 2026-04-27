export const dynamic = "force-static";

import { Metadata } from "next";
import Header from "@/components/nosotros/Header/Header";
import Footer from "@/components/home/Footer/Footer";
import Banner from "@/components/nosotros/Banner/Banner";
import Vision from "@/components/nosotros/Vision/Vision";
import Mision from "@/components/nosotros/Mision/Mision";
import Estrategia from "@/components/nosotros/Estrategia/Estrategia";
import Contact from "@/components/home/Contact/Contact";
import WhatsAppButton from "@/components/hooks/WhatsAppButton";

export const metadata: Metadata = {
  title: "NOSOTROS | OMEGA DESARROLLOS",
  description:
    "Conoce la historia, visión y valores de Omega Desarrollos. Creamos proyectos inmobiliarios con propósito, calidad y valor duradero.",
};
export default function NosotrosPage() {
    return (
        <>
            <Header show={true} />
            <Banner />
            <Vision />
            <Mision />
            <Estrategia />
            <Contact />
            <Footer />
            <WhatsAppButton />
        </>
    );
}