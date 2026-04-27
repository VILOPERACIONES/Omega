'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import gsap from 'gsap';

export default function FratesaTabs() {
  const [activeTab, setActiveTab] = useState('one');
  const fratesaRef = useRef(null);
  const isInView = useInView(fratesaRef, { once: true, margin: "-50px" });

  // Animación al entrar en vista (solo 1 vez)
  useEffect(() => {
    if (isInView) {
      gsap.from('.fratesa-section', {
        y: 80,
        opacity: 0,
        duration: 0.8,
        ease: "power4.out",
      });
    }
  }, [isInView]);

  // Animación al cambiar de tab (solo contenido interno)
  useEffect(() => {
    gsap.from('.tab-content', {
      opacity: 0,
      y: 25,
      duration: 0.6,
      ease: "power3.out",
    });
  }, [activeTab]);

  const tabs = [
    { id: 'one', label: 'FRATESA ONE' },
    { id: 'garden', label: 'FRATESA ONE GARDEN' },
    { id: 'roof', label: 'FRATESA ONE ROOF' },
    { id: 'duo', label: 'FRATESA DUO' },
    { id: 'duo-garden', label: 'FRATESA DUO GARDEN' },
    { id: 'duo-roof', label: 'FRATESA DUO ROOF' }
  ];

  const tabContent = {
    one: {
      title: 'FRATESA ONE',
      description: 'Diseñado para aprovechar cada metro con elegancia y practicidad. Este modelo ofrece una recámara, cocina integral y área social con distribución inteligente, ideal para brindar confort y funcionalidad. Perfecto para inversionistas, jóvenes profesionales o quienes buscan su primer departamento en una de las zonas con mayor crecimiento de Mérida.',
      metrics: { habitable: '32.50', recamaras: '1' },
      image: '/images/tabs/tab-1.png'
    },
    garden: {
      title: 'FRATESA ONE GARDEN',
      description: 'Pensado para quienes disfrutan la tranquilidad y el contacto con el exterior. Este modelo ofrece una recámara amplia y una terraza privada de 9.05 m² que se integra con la sala y el comedor, creando un ambiente ideal para relajarse o recibir visitas. Perfecto para quienes buscan independencia, confort y un estilo de vida rodeado de naturaleza y modernidad.',
      metrics: { habitable: '35.04', terraza: '9.05', total: '44.09', recamaras: '1' },
      image: '/images/tabs/tab-2.png'
    },
    roof: {
      title: 'FRATESA ONE ROOF',
      description: 'Ideal para quienes buscan exclusividad y un espacio que refleje su estilo. Este modelo ofrece una recámara, área social funcional y un rooftop privado de 14.8 m², perfecto para disfrutar atardeceres únicos, reuniones o momentos de descanso. Diseñado para quienes valoran la privacidad y una vida con toques premium.',
      metrics: { habitable: '35.04', terraza: '14.08', total: '49.84', recamaras: '1' },
      image: '/images/tabs/tab-3.png'
    },
    duo: {
      title: 'FRATESA DUO',
      description: 'Un espacio pensado para compartir. Este modelo cuenta con dos recámaras, cocina integral y sala-comedor con diseño contemporáneo que prioriza la amplitud y la comodidad. Es la opción ideal para quienes desean vivir o invertir en Temozón Norte, combinando plusvalía, ubicación y estilo.',
      metrics: { habitable: '61.08', recamaras: '2' },
      image: '/images/tabs/tab-4.png'
    },
    'duo-garden': {
      title: 'FRATESA DUO GARDEN',
      description: 'Ideal para quienes buscan amplitud y conexión con el exterior. Este modelo cuenta con dos habitaciones y una terraza privada de 15.98 m² que se integra con la sala y el comedor, generando una sensación de hogar moderno y funcional. Perfecto para parejas jóvenes o familias pequeñas que desean disfrutar del estilo de vida de Temozón Norte, rodeados de comodidad y plusvalía.',
      metrics: { habitable: '61.88', terraza: '15.98', total: '77.86', recamaras: '2' },
      image: '/images/tabs/tab-5.png'
    },
    'duo-roof': {
      title: 'FRATESA DUO ROOF',
      description: 'Diseñado para quienes disfrutan compartir momentos especiales. Este modelo combina el confort de dos recámaras con la versatilidad de un rooftop privado de 26.4 m², ideal para reuniones, cenas o simplemente desconectarte del día a día. Su diseño contemporáneo y funcionalidad lo convierten en una excelente opción para vivir o invertir en Temozón Norte.',
      metrics: { habitable: '61.88', terraza: '26.4', total: '88.28', recamaras: '2' },
      image: '/images/tabs/tab-6.png'
    }
  };

  const currentContent = tabContent[activeTab];

  return (
    <div
      id="proyectos"
      ref={fratesaRef}
      className="fratesa-section bg-white p-4 sm:p-6 lg:p-8 xl:py-20"
    >
      <div className="max-w-screen-xl  mx-auto">

        {/* Tabs Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap gap-2 mb-8 lg:mb-12 lg:justify-around">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2 sm:px-4 sm:py-3 lg:px-6 font-semibold text-xs sm:text-sm tracking-wide transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-black text-white shadow-lg scale-105'
                  : 'bg-primary/55 text-white hover:bg-primary active:bg-primary/75'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="relative overflow-hidden">

          {/* Contenido animado de la tab */}
          <div key={activeTab} className="tab-content">

            <div className="bg-white p-4 sm:p-6 lg:p-8 mb-6 2xl:p-0 lg:mb-0">
              <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">

                {/* Text Content */}
                <div>
                  <h1 className="text-2xl sm:text-3xl font-medium font-poppins lg:text-4xl mb-4 sm:mb-6 text-secondary">
                    {currentContent.title}
                  </h1>

                  <p className="text-sm sm:text-base font-poppins text-secondary leading-relaxed mb-6 lg:mb-8">
                    {currentContent.description}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
                    {currentContent.metrics.habitable && (
                      <MetricBox value={currentContent.metrics.habitable} label="Metros cuadrados<br/>habitables" />
                    )}
                    {currentContent.metrics.terraza && (
                      <MetricBox value={currentContent.metrics.terraza} label="Metros cuadrados<br/>de Terraza" />
                    )}
                    {currentContent.metrics.total && (
                      <MetricBox value={currentContent.metrics.total} label="Metros cuadrados<br/>Totales" />
                    )}
                    {currentContent.metrics.recamaras && (
                      <MetricBox value={currentContent.metrics.recamaras} label="Recámara" />
                    )}
                  </div>

                  <a href="#contact" className="w-full sm:w-auto mt-6 lg:mt-8 bg-primary font-inter text-white px-6 sm:px-8 py-3 text-sm sm:text-base flex justify-center items-center xl:w-fit font-semibold hover:bg-primary/70 active:bg-primary/75 transition-colors duration-300">
                    MÁS INFORMACIÓN
                  </a>
                </div>

                {/* Image */}
                <div className="relative bg-white overflow-hidden">
                  <img loading="lazy" src={currentContent.image} alt={`Plano ${currentContent.title}`} className="w-full h-auto" />
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* MetricBox Component (para no repetir tanto código) */
function MetricBox({ value, label }) {
  return (
    <div className="p-3 bg-white rounded-lg">
      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold font-inter text-secondary mb-1 sm:mb-2">
        {value}
      </div>
      <div
        className="text-xs font-poppins text-secondary font-medium leading-tight"
        dangerouslySetInnerHTML={{ __html: label }}
      />
    </div>
  );
}
