import React, { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger);
const Vision = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px"});

    useEffect(() => {
        gsap.registerPlugin(SplitText);
    
        if(isInView) {
            const tl = gsap.timeline({delay: 0.5});
            tl.from(".vision", {
                y: 100,
                opacity: 0,
                duration: 1.2,
                ease: "power4.inOut"
            });

           const titles = document.querySelectorAll('.vision-title');
            const splits = Array.from(titles).map(title => new SplitText(title, { type: 'words,chars'}));
            const allChars = splits.flatMap(split => split.chars);
            
            tl.from(allChars, {
                x: -100,
                opacity: 0,
                duration: 0.5,
                ease: 'power4.inOut',
                stagger: 0.015
            }, "-=0.2");

            tl.from('.vision-text', {
                y: 40,
                opacity: 0,
                duration: 0.6,
                ease: "power3.out"
            }, "-=0.2");

            tl.from('.vision-info-1', {
                y: 100,
                opacity: 0,
                duration: 0.5,
                ease: "power4.inOut",
                stagger: 0.25
            }, "-=0.1");

            tl.from('.vision-info-2', {
                y: 100,
                opacity: 0,
                duration: 0.5,
                ease: "power4.inOut",
                stagger: 0.25
            }, "-=0.1");
        }
        
    })

  return (
    <div id='intro' ref={sectionRef} className='vision w-full xl:h-[600px] 2xl:h-auto bg-primary flex justify-center items-center'>
        <div className="w-full  2xl:hidden flex flex-col-reverse sm:flex-row justify-center items-center">
            <div className="w-full sm:w-1/2 bg-primary h-auto sm:h-[600px] xl:px-8  xl:py-12 flex flex-col justify-center items-start px-4 py-12 gap-4">
                <h2  className='vision-title font-poppins hidden sm:block xl:text-[40px] xl:leading-[60px] text-white font-normal  uppercase'>
                    nuestra visión de <strong className='italic'>futuro</strong>,
                    raíces en <strong>yucatán</strong>
                </h2>
                <h2 className='vision-title font-poppins block text-[26px] ssm:text-[30px] ssm:leading-[42px] leading-[40px] sm:hidden xl:text-[40px] xl:leading-[60px] text-white font-normal  uppercase'>
                    nuestra visión de <strong className='italic'>futuro</strong>, <br />

                    raíces en <strong>yucatán</strong>
                </h2>
                <p  className=' vision-text font-poppins font-normal text-[14px] ssm:text-[16px] ssm:leading-[22px] leading-[21px] xl:text-[15px] xl:leading-[28px] text-white '>
                    Fundada en 2025, <strong>OMEGA Desarrollos </strong>tiene la misión de diseñar y construir proyectos que combinan calidad, innovación y funcionalidad. Nuestra visión es ser la <strong>desarrolladora líder </strong>en Yucatán, creando comunidades modernas y sostenibles que eleven la vida de nuestros <strong>clientes</strong>.
                </p>
                <div  className="w-full flex flex-col sm:flex-row gap-4 xl:mt-4 ">
                    <div className="vision-info-1 w-full sm:w-1/2 flex flex-col gap-6">
                        <h1 className='text-white font-poppins ssm:text-[18px] xl:text-[24px] xl:leading-[28.8px] font-semibold '>
                            UBICACIÓN Y PLUSVALÍA
                        </h1>
                        <p className='font-poppins font-normal xl:text-[14px] xl:leading-[28px] text-white '>
                            Desarrollos estratégicos en zonas de alta demanda como Temozón, diseñados para garantizar crecimiento e inversión sólida.
                        </p>
                    </div>
                    <div  className="vision-info-2 w-full sm:w-1/2 flex flex-col gap-6">
                        <h1 className='text-white font-poppins ssm:text-[18px] xl:text-[24px] xl:leading-[28.8px] font-semibold '>
                            DISEÑO Y CALIDAD
                        </h1>
                        <p className='font-poppins font-normal xl:text-[14px] xl:leading-[28px] text-white '>
                            Arquitectura minimalista con acabados premium, creando espacios modernos, funcionales y con estilo de vida elevado.
                        </p>
                    </div>
                </div>
            </div>
            <div className="w-full sm:w-1/2">
                <img loading='lazy' src="/images/vision/vision-image.png" alt="Vision image" className='w-full h-[600px] object-cover' />
            </div>
        </div>
        <div className="max-w-screen-xl w-full hidden 2xl:flex 2xl:px-20 justify-center items-center">
            <div className="w-1/2 bg-primary h-[600px] 2xl:h-auto xl:px-8 2xl:pl-0 2xl:pr-8 xl:py-12 2xl:py-16 flex flex-col justify-center items-start px-8 py-12 gap-4">
                <h2  className='vision-title font-poppins xl:text-[40px] xl:leading-[60px] text-white font-normal  uppercase'>
                    nuestra visión de <strong className='italic'>futuro</strong>,
                    raíces en <strong>yucatán</strong>
                </h2>
                <p className='vision-text font-poppins font-normal xl:text-[15px] xl:leading-[28px] text-white '>
                    Fundada en 2025, <strong>OMEGA Desarrollos </strong>tiene la misión de diseñar y construir proyectos que combinan calidad, innovación y funcionalidad. Nuestra visión es ser la <strong>desarrolladora líder </strong>en Yucatán, creando comunidades modernas y sostenibles que eleven la vida de nuestros <strong>clientes</strong>.
                </p>
                <div className="w-full flex gap-4 xl:mt-4 ">
                    <div  className=" vision-info-1 w-1/2 flex flex-col gap-6">
                        <h1 className='text-white font-poppins xl:text-[24px] xl:leading-[28.8px] font-semibold '>
                            UBICACIÓN Y PLUSVALÍA
                        </h1>
                        <p className='font-poppins font-normal xl:text-[14px] xl:leading-[28px] text-white '>
                            Desarrollos estratégicos en zonas de alta demanda como Temozón, diseñados para garantizar crecimiento e inversión sólida.
                        </p>
                    </div>
                    <div  className="vision-info-2 w-1/2 flex flex-col gap-6">
                        <h1 className='text-white font-poppins xl:text-[24px] xl:leading-[28.8px] font-semibold '>
                            DISEÑO Y CALIDAD
                        </h1>
                        <p className='font-poppins font-normal xl:text-[14px] xl:leading-[28px] text-white '>
                            Arquitectura minimalista con acabados premium, creando espacios modernos, funcionales y con estilo de vida elevado.
                        </p>
                    </div>
                </div>
            </div>
            <div className="w-1/2">
                <img loading='lazy' src="/images/vision/vision-image.png" alt="Vision image" className='w-full h-[600px] 2xl:h-[689.6px] object-cover' />
            </div>
        </div>

    </div>
  )
}

export default Vision