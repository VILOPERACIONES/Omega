'use client';
import { useInView } from 'framer-motion';
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import Counter from './Counter'


const Intro = () => {
    const introRef = useRef(null);
    const isInView = useInView(introRef, { once: true, margin: "-50px"});

    useEffect(() => {
    gsap.registerPlugin(SplitText);
    if(isInView) {
        const tl = gsap.timeline({delay: 0.2}); // Reducido de 0.5 a 0.2
        
        tl.from(".intro", {
            x: 200,
            opacity: 0,
            duration: 0.8, // Reducido de 1.2 a 0.8
            ease: "power4.inOut"
        });
       
        const titlesIntro = document.querySelectorAll('.titleVisionRef');
        titlesIntro.forEach(titleInf => {
            const split = new SplitText(titleInf, { type: 'words,chars' });
            tl.from(split.chars, {
                x: -100,
                opacity: 0,
                duration: 0.3, // Reducido de 0.5 a 0.3
                ease: 'power4.inOut',
                stagger: 0.01 // Reducido de 0.02 a 0.01
            }, "-=0.4"); // Mayor overlap
        });

        tl.from('.img-intro', {
            y: 100,
            opacity: 0,
            duration: 0.4, // Reducido de 0.5 a 0.4
            ease: "power4.inOut",
        }, "-=0.3"); // Mayor overlap

        tl.from('.intro-info', {
            y: 100,
            opacity: 0,
            duration: 0.4, // Reducido de 0.5 a 0.4
            ease: "power4.inOut",
            stagger: 0.1 // Reducido de 0.2 a 0.1
        }, "-=0.3"); // Mayor overlap
        
        return () => tl.kill();
    }
}, [isInView]);
        


  return (
    <div ref={introRef}  className=' intro  relative w-full bg-white flex justify-center items-center pt-0 pb-12 sm:py-20'>
        <div className="max-w-screen-xl w-full md:px-8 xl:px-0 2xl:px-20">
            <div className="w-full flex justify-between">
                
                <div className='hidden sm:flex xl:w-1/2 text-left items-center '>
                    <h1  className=' titleVisionRef px-4 md:text-[22px]  sm:px-0 font-poppins text-[25px] ssm:text-[30px] ssm:leading-[42px] leading-[40px] font-medium xl:text-[40px] 2xl:text-[35px] xl:leading-[60px] text-black text-left   uppercase '>
                    CONOCE NUESTRO PROYECTO
                    </h1>
                </div>
                <div className='xl:w-1/2 flex justify-center items-center'>
                    <img loading='lazy' src="/images/intro/logo-mobile.png" alt="Logo Fraseta" className=' hidden sm:block  object-contain sm:w-[150px] sm:h-[80px] xl:w-[243px] xl:h-[141px]' />
                </div>
                    

            </div>
            <div className=" flex flex-col sm:flex-row justify-center items-center gap-[10rem] sm:gap-6">
                <div className="w-full sm:w-1/2 flex flex-col-reverse sm:flex-col items-start sm:items-start gap-6">
                     <h1  className=' titleVisionRef px-4 md:text-[22px] sm:hidden  sm:px-0 font-poppins text-[25px] ssm:text-[30px] ssm:leading-[42px] leading-[40px] font-medium xl:text-[40px] xl:leading-[60px] text-black text-left   uppercase '>
                    CONOCE NUESTRO PROYECTO
                    </h1>
                    <img loading='lazy' src="/images/intro/intro-img.png" alt="intro-img" className='img-intro w-full h-[321px] xl:w-[624px] xl:h-[379px] object-cover  ' />
                </div>
                <div className="w-full px-4 sm:px-0 sm:w-1/2 flex flex-col gap-6 items-center xl:mt-10">
                    <p className=' intro-info font-poppins text-[#0A0A0A] md:text-[14px] leading-[21px] xl:text-[16px] xl:leading-[28px] font-normal '>
                        Ofrecemos la oportunidad de vivir o invertir en <strong>Temozón Norte </strong> con el diseño, ubicación y amenidades de un desarrollo plus, pero a un precio <strong>accesible</strong> .
                        Cada espacio ha sido <strong>diseñado </strong>  pensando en la funcionalidad y el estilo de vida actual: <br /> Desde los <strong>departamentos</strong> con terraza hasta los que cuentan con rooftop privado, todos los detalles están planeados para <strong>maximizar </strong> cada metro cuadrado.
                    </p>
                    <div className="w-full grid grid-cols-1 sm:flex sm:flex-row  justify-center items-center gap-8 sm:gap-4">
                        <div className="sm:w-fit intro-info flex flex-col gap-4">
                            <h2 className=' font-inter text-[30px] leading-[21px] font-medium xl:text-[45px] xl:leading-[28px] text-[#0A0A0A] flex justify-start '>+ <Counter end={54} /></h2>
                            <p className='font-poppins font-normal text-[14px] leading-[21px] md:text-[10px] xl:text-[16px] xl:leading-[21px] text-secondary '>
                                Departamentos que conforman FRATESA
                            </p>
                        </div>
                        <div className="sm:w-fit intro-info flex flex-col gap-4">
                            <h2 className=' font-inter text-[30px] leading-[21px] font-medium xl:text-[45px] xl:leading-[28px] text-[#0A0A0A]  '><Counter end={65} /></h2>
                            <p className='font-poppins font-normal text-[14px] leading-[21px] md:text-[10px] xl:text-[16px] xl:leading-[21px] text-secondary '>
                                Cajones de estacionamiento
                            </p>
                        </div>
                        <div className="sm:w-fit intro-info flex flex-col gap-4">
                            <h2 className=' font-inter text-[30px] leading-[21px] font-medium xl:text-[45px] xl:leading-[28px] text-[#0A0A0A]  '> <Counter end={6} /> </h2>
                            <p className='font-poppins font-normal text-[14px] leading-[21px] md:text-[10px] xl:text-[16px] xl:leading-[21px] text-secondary '>
                                Diferentes tipos de unidades
                            </p>
                        </div>

                    </div>
                </div>
                
                <img loading='lazy' src="/images/intro/logo-mobile.png" alt="Logo Fraseta" className='absolute w-[150px] h-[80px] top-[28rem] right-1/2 transform translate-x-1/2  object-contain sm:hidden ' />
            </div>
        </div>
    </div>
  )
}

export default Intro