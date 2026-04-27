'use client';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { IoIosMenu } from 'react-icons/io';
import { IoCloseOutline } from 'react-icons/io5';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollToPlugin)

export const Navlinks = [
    {
        id: 1,
        title: "Inicio",
        link: "#intro",
        color: "#000000",
    },
    {
        id: 2,
        title: "Nosotros",
        link: "/nosotros",
        color: "#000000",
    },
    {
        id: 3,
        title: "Proyectos",
        link: "#proyectos",
        color: "#000000",
    },
    {
        id: 4,
        title: "Contacto",
        link: "#contact",
        color: "#000000",
    },
];

const Header = ({show}) => {
    const [activeSection, setActiveSection] = useState("#intro");

    const scrollToSection = (id) => {
        // Si es una ruta de página (empieza con /), navega normalmente
        if (id.startsWith('/')) {
            window.location.href = id;
            return;
        }
        
        // Si es un ancla (empieza con #), hace scroll
        const sectionId = id.replace('#', '');
        const section = document.getElementById(sectionId);
        if (section) {
            const headerOffset = 100;
            const elementPosition = section.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            gsap.to(window, {
                duration: 1.5,
                scrollTo: { y: offsetPosition },
                ease: "power2.inOut"
            });
            
            setActiveSection(id);
        }
    };

    /* animacion gsap */
    useEffect(() => {
        if(!show) return;
        
        gsap.set([".img-navbar", ".nav-link", ".buttom"], { 
            visibility: "visible",
            opacity: 0 
        });
        
        const tl = gsap.timeline({delay: 0.2});
        
        tl.to(".img-navbar", {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power4.out",
        });
        
        tl.to(".nav-link", {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power4.out",
            stagger: 0.1,
        }, "-=0.6");

        tl.to(".buttom", {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power4.out",
            stagger: 0.2
        }, "-=0.7");

        return () => tl.kill();

    }, [show]);

    const [menu, setMenu] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [scrolled, setScrolled] = useState(false);

    const handleChange = () => {
        setMenu(!menu);
    };

    const closeMenu = () => {
        setMenu(false);
    };

    // Animación estilo Nike
    const controlNavbar = () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY < 50) {
            setScrolled(false);
            setIsVisible(true);
        } 
        else if (currentScrollY > lastScrollY && currentScrollY > 80) {
            setIsVisible(false);
            setScrolled(true);
        } 
        else if (currentScrollY < lastScrollY) {
            setIsVisible(true);
            setScrolled(true);
        }
        
        setLastScrollY(currentScrollY);
    };

    useEffect(() => {
        window.addEventListener('scroll', controlNavbar);
        return () => {
            window.removeEventListener('scroll', controlNavbar);
        };
    }, [lastScrollY]);

    
    return (
        <div className='flex justify-center'>
            <header className={`fixed w-full xl:h-[10dvh] 2xl:h-[8dvh] sm:w-full flex justify-center 2xl:w-full z-10 transition-all duration-300 ease-in-out
                ${isVisible ? 'translate-y-0' : '-translate-y-full'}
                ${scrolled ? 'bg-white/95' : 'bg-white'}
                `}>
                <nav className="max-w-screen-xl w-full mx-auto sm:px-6 md:px-8 lg:px-12 xl:px-0 flex items-center justify-between py-4 sm:py-6 px-4 xl:py-3 md:gap-[1.8rem] 2xl:px-20">
                    <div className='flex items-center gap-20 md:gap-10'>
                        <Link href="/">
                            <img className='img-navbar hidden sm:block object-cover w-[130px] md:w-[150px] lg:w-[180px] h-auto' src="/images/logo/omega-logo.svg" alt="logo" />
                            {menu ? (
                                <img className='relative flex sm:hidden object-contain w-[114px] h-[30px]' src="/images/header/header-mobile.svg" alt="logo" />
                            ): (
                                <img className='block sm:hidden object-contain w-[114px] h-[30px] ' src="/images/header/header-mobile.svg" alt="logo" />
                            )}
                        </Link>
                    </div>
                    <div className='hidden xl:flex gap-2 items-center'>
                        <div className="hidden md:flex xl:h-[37.5px] items-center">
                            <ul className="flex items-center gap-10 lg:gap-0">
                                {Navlinks.map(({ id, title, link, color }) => {
                                    const isActive = activeSection === link;
                                    return (
                                        <li 
                                            className={`nav-link relative group text-[15px] md:text-[12px] xl:text-[15px] 2xl:text-[14px] font-inter font-normal transform duration-300 px-3 transition-all flex items-center gap-4 lg:gap-4 cursor-pointer pb-1`} 
                                            key={id} 
                                            onClick={() => scrollToSection(link)}
                                        >
                                            <span className={`transition-colors duration-300 text-black ${isActive ? 'font-bold' : 'font-normal group-hover:text-black'}`}>
                                                {title}
                                            </span>
                                            
                                            {/* Línea animada */}
                                            <span 
                                                className={`absolute bottom-0 left-3 h-[2px] transition-all duration-300 ease-out ${
                                                    isActive 
                                                        ? 'w-[calc(100%-1.5rem)]' 
                                                        : 'w-0 group-hover:w-[calc(100%-1.5rem)]'
                                                }`}
                                                style={{ backgroundColor: color }}
                                            />
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                        <div className="flex gap-4 items-center">
                                {/* social media icons  */}
                                <a className='buttom' href="https://wa.link/kt4u8x" target='_blank'>
                                    <img src="/images/header/omega-whats.svg" alt="image whatsapp" className='xl:w-[32px] xl:h-[37px] object-cover ' />
                                </a>
                                <a className='buttom' href="https://www.facebook.com/profile.php?id=61581263943627" target='_blank'>
                                    <img src="/images/header/omega-face.svg" alt="image whatsapp" className='xl:w-[33px] xl:h-[33px] object-cover ' />
                                </a>
                                <a className='buttom' href="https://www.instagram.com/omegadesarrollos/" target='_blank'>
                                    <img src="/images/header/omega-inst.svg" alt="image whatsapp" className='xl:w-[33px] xl:h-[33px] object-cover ' />
                                </a>
                        </div>
                    </div>

                    <div className="xl:hidden flex items-center">
                        {menu ? (
                            <IoCloseOutline className='text-black z-[3] cursor-pointer' size={50} onClick={handleChange} />
                        ): (
                            <IoIosMenu className='text-black cursor-pointer' size={30} onClick={handleChange} />
                        )}
                    </div>
                </nav>

                {/* Menu móvil */}
                <div className={`xl:hidden flex flex-col fixed bg-white h-dvh md:h-[50vh] lg:h-[45vh] pt-[10dvh] pb-8 md:pb-0 lg:pb-0 text-white z-2 left-0 top-0 list-none font-medium text-2xl text-left sm:pt-8 w-full justify-between transition-transform duration-500 ease-in-out ${
                menu ? 'translate-x-0' : '-translate-x-full'
                }`}>
                    <div className='border-t border-white pt-[3rem] flex flex-col gap-4 px-4'>
                        <div className="flex justify-center">
                            <img src="/images/header/header-mobile.svg" alt="Logo mobile" className='w-[207px] h-[49px] ' />
                        </div>
                    {Navlinks.map(({ id, title, link }) => {
                        return (
                            <li className="text-[16px] font-poppins py-2 font-normal justify-center hover:bg-primary px-3 rounded-[4px] flex items-center gap-4 hover:font-bold hover:text-white transition-all uppercase text-black cursor-pointer" key={id} 
                            onClick={() => {scrollToSection(link); closeMenu()}}>
                                <span>{title}</span>
                            </li>
                        );
                    })}
                   
                    </div>
                    <div className="flex justify-center items-center mt-10">
                        
                    </div>
                </div>
            </header>
        </div>
    )
}

export default Header