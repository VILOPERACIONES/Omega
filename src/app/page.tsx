'use client';
import Header from "@/components/home/Header/Header";
import Hero from "@/components/home/Hero/Hero";
import Vision from "@/components/home/Vision/Vision";
import Intro from "@/components/home/Intro/Intro";
import Banner from "@/components/home/Banners/Banner";
import FratesaTabs from "@/components/home/FratesaTabs/FratesaTabs";
import Banner2 from "@/components/home/Banners/Banner2";
import Ubicacion from "@/components/home/Ubicacion/Ubicacion";
import Contact from "@/components/home/Contact/Contact";
import Footer from "@/components/home/Footer/Footer";
import WhatsAppButton from "@/components/hooks/WhatsAppButton";
import { ReactLenis} from 'lenis/react';


export default function Home() {
  return (
    <>
    <ReactLenis root />
    <Header show={true} />
    <Hero show={true} />
    <Vision />
    <Intro />
    <Banner />
    <FratesaTabs />
    <Banner2 />
    <Ubicacion />
    <Contact />
    <Footer />
    <WhatsAppButton />

    </>
  );
}
