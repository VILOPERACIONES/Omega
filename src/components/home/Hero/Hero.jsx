'use client';
import gsap from 'gsap';
import React, { useEffect } from 'react'

const Hero = ({show}) => {
  useEffect(() => {
    if(!show) return;

    // CAMBIO CRÍTICO: Hacer visible inmediatamente y controlar solo con opacity
    gsap.set([".hero-container", ".hero-line", ".hero-img", ".cube", ".cube-xl"], { 
      visibility: "visible",
      opacity: 0 
    });

    const tl = gsap.timeline({delay: 0.5});

    // Primero hacemos visible el contenedor
    tl.to(".hero-container", {
      opacity: 1,
      duration: 0.5,
      ease: "power2.out",
    });

    // Luego animamos el contenido con timing más ajustado

    tl.from(".hero-container", {
      y: 200,
      duration: 1.2,
      ease: "power4.inOut",
    }, "-=0.5");

    tl.to(".hero-line", {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: "power4.inOut",
      stagger: 0.2,
    }, "-=1");

    return () => tl.kill();
  }, [show]);



  return (
    <div className="hero-container w-full h-dvh xl:h-[90dvh] xl:mt-[10dvh] 2xl:mt-[8dvh] 2xl:h-[92dvh] bg-[url('/images/hero/hero-mobile.png')] sm:bg-[url('/images/hero/omega-hero.png')] bg-cover bg-no-repeat bg-center overflow-hidden flex justify-center items-center ">
        <div className="max-w-screen-xl w-full md:px-8 2xl:px-20 xl:pt-22 xl:w-full ">
            <div className=" flex flex-col justify-center items-center gap-8 sm:items-start text-center sm:text-left">
                <h3 className='hero-line font-poppins text-white text-[13px] leading-[16.8px] md:text-[20px] md:leading-[16.8px]  uppercase ' >bienvenido a <strong>omega</strong> desarrollos</h3>
                <h1 className='hero-line w-[90%] md:w-[85%] xl:w-[50%] 2xl:w-[60%] font-inter text-[30px] leading-[40px] md:text-[58px] md:leading-[62px] [text-shadow:_0_4px_4px_rgba(0,0,0)] text-white font-medium mb-0 sm:mb-6 sm:mt-6'>
                  CREAMOS ESPACIOS QUE <span className='italic font-light' >ELEVAN </span> <br />
                  TU VIDA
                </h1>
                <p className='hero-line w-[70%] ssm:w-[65%] md:w-[70%] xl:w-[45%] font-poppins text-[14px] leading-[21px] md:text-[20px] md:leading-[28px] [text-shadow:_0_4px_4px_rgba(0,0,0,0.5)] text-white font-normal mb-6 '>
                  <strong>OMEGA Desarrollos </strong> crea proyectos residenciales modernos, sostenibles y de alto valor en Mérida, Yucatán.
                </p>
                <a href="#contact" className='hero-line uppercase font-inter xl:text-[14px] xl:leading-[14px] text-white px-8 py-4 flex justify-center items-center border-[1px] border-white hover:bg-black hover:text-white transform duration-500 '>Conctacto</a>
                
            </div>
        </div>
    </div>
  )
}

export default Hero