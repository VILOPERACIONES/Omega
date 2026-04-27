'use client';
import React, { useEffect, useRef, useState } from 'react'
import { CiMail } from 'react-icons/ci'
import { FaMapMarkerAlt, FaPhoneVolume } from 'react-icons/fa'
import { Toaster } from 'react-hot-toast';
import { showErrorToast, showSuccessToast } from '@/components/hooks/Toast';
import { useInView } from 'framer-motion';
import gsap from 'gsap';

const Contact = () => {
    const [nombre, setNombre] = useState('');
    const [telefono, setTelefono] = useState('');
    const [email, setEmail] = useState('');
    const [tipoLocal, setTipoLocal] = useState('');
    const contactRef = useRef(null);
    const isInView = useInView(contactRef, { once: true, margin: "-50px"});
    

    useEffect(() => {
        if(isInView) {
            const tl = gsap.timeline({delay: 0.4});
            tl.from(".contact", {
                y: 200,
                opacity: 0,
                duration: 1,
                ease: "power4.inOut"
            });
            return () => tl.kill();
        }
    }, [isInView]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('https://omegadesarrollos.mx/correo/send.php',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: nombre,
                    email: email,
                    phone: telefono,
                    tipoLocal: tipoLocal,
                })
            });
            const data = await res.json();
            if(data.success) {
                showSuccessToast();
                setNombre('');
                setEmail('');
                setTelefono('');
                setTipoLocal('');
            } else {
                showErrorToast();
                console.error('Error submitting form:', data.message);
            }
        } catch (error) {
            showErrorToast();
            /* console.error('Error al enviar el mensaje:', error); */
        }
    }


  return (
    <>
    <Toaster />
    <div id='contact' ref={contactRef} className='contact relative w-full h-auto bg-primary flex flex-col  justify-center items-center pb-12 md:pb-0 px-4 sm:px-0 xl:pb-0 xl:px-16 2xl:px-20'>
                <div className="2xl:relative max-w-screen-xl w-full bg-primary px-4 py-8 2xl:py-16 flex flex-col sm:flex-row gap-8 2xl:gap-16 2xl:w-full 2xl:px-20 " >
                    <div className='z-[1] md:w-1/2 flex flex-col justify-between items-start gap-12 xl:gap-0'>
                        <div className="flex flex-col gap-8 sm:gap-12">
                            <h1 className='font-poppins block text-white text-[25px] leading-[40px] md:text-[20px] xl:text-[40px] xl:leading-[60px] font-medium text-left uppercase  '>creamos proyectos con propósito</h1>
                            
                            <p className='font-poppins font-normal text-[14px] leading-[21px] md:text-[11px] md:leading-[15px] md:w-[70%] xl:w-full text-white lg:text-[15px] lg:leading-[28px] text-left '>
                                En <strong>OMEGA Desarrollos </strong>  creemos que un buen proyecto no solo se <strong>construye</strong> , se planea con visión. <br />
                                Cada desarrollo refleja nuestro <strong>compromiso </strong> con la calidad, la funcionalidad y el <strong>diseño </strong> consciente.
                            </p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h2 className='font-poppins  text-[25px] leading-[40px] md:text-[15px] xl:text-[25px] text-white font-medium  '>INFORMACIÓN DE CONTACTO</h2>
                            <div className="flex items-center gap-2">
                                <FaPhoneVolume className='text-white' />
                                <p className='font-inter font-light md:text-[11px]  text-white xl:text-[16px] text-left '>+999 456 2176</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <CiMail className='text-white' />
                                <a href='mailto:ventas@omegadesarrollos.mx' className='font-inter font-light md:text-[11px]  text-white xl:text-[16px] text-left'>ventas@omegadesarrollos.mx</a>
                            </div>
                            <div className="flex items-center gap-2  ">
                                <FaMapMarkerAlt className='text-white' />
                                <p className='font-inter font-light text-white md:text-[11px]  xl:text-[16px] text-left'>
                                    Av. Andrés García Lavín 349, Montebello, Mérida, Mexico 
                                </p>
                            </div>
                        </div>
                        <div className='block sm:hidden w-full xl:w-1/2 bg-white p-4 xl:p-4 '>
                            <form onSubmit={handleSubmit} className=' h-full flex flex-col justify-evenly gap-6'>
                                <div className="flex flex-col gap-2">
                                    <label className='font-inter font-medium xl:text-[14px] text-secondary ' htmlFor="name">Nombre</label>
                                    <input type="text" id='name' value={nombre} onChange={e => setNombre(e.target.value) } className='w-full border-[1px] border-gray-400 rounded-[4px] px-4 py-2 focus:outline-none' required />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className='font-inter font-medium xl:text-[14px] text-secondary ' htmlFor="phone">Teléfono de Contacto</label>
                                    <input type="tel" id='phone' value={telefono} onChange={e => setTelefono(e.target.value) } className='w-full border-[1px] border-gray-400 rounded-[4px] px-4 py-2 focus:outline-none' required />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className='font-inter font-medium xl:text-[14px] text-secondary ' htmlFor="email">Correo Electrónico</label>
                                    <input type="email" id='email' value={email} onChange={e => setEmail(e.target.value) } className='w-full border-[1px] border-gray-400 rounded-[4px] px-4 py-2 focus:outline-none' required />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className='font-inter font-medium xl:text-[14px] text-secondary ' htmlFor="name">Tipo de Local de Interés</label>
                                    <select  id='tipoLocal' value={tipoLocal} onChange={e => setTipoLocal(e.target.value) } className='w-full text-[14px] leading-[18px] border-[1px] border-gray-400 rounded-[4px] px-4 text-gray-500 py-2 focus:outline-none ' required>
                                    <option value="fratesa one">FRATESA ONE</option>
                                    <option value="fratesa one garden">FRATESA ONE GARDEN</option>
                                    <option value="fratesa one roof">FRATESA ONE ROOF</option>
                                    <option value="fratesa duo">FRATESA DUO</option>
                                    <option value="fratesa duo garden">FRATESA DUO GARDEN</option>
                                    <option value="fratesa duo roof">FRATESA DUO ROOF</option>
                                    </select>
                                </div>
                                <button className=' w-[40%] bg-black hover:bg-white hover:text-black border-[1px] border-black hover:border-black rounded-[4px] text-white font-roboto-mono font-normal xl:text-[14px] px-6 py-3 mt-2 ' type='submit'>Enviar</button>
                            </form>
                        </div>
                        
                        
                    </div>
                    <div className='z-[1] hidden sm:block md:w-1/2 bg-white p-4 xl:p-4 '>
                        <form onSubmit={handleSubmit} className=' h-full flex flex-col justify-evenly gap-6'>
                            <div className="flex flex-col gap-2">
                                <label className='font-inter font-medium xl:text-[16px] text-secondary ' htmlFor="name">Nombre</label>
                                <input type="text" id='name' className='w-full border-[1px] border-gray-400 rounded-[4px] px-4 py-2 focus:outline-none' 
                                value={nombre} onChange={e => setNombre(e.target.value)} required />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className='font-inter font-medium xl:text-[16px] text-secondary  ' htmlFor="phone">Teléfono de Contacto</label>
                                <input type="tel" id='phone' value={telefono} onChange={e => setTelefono(e.target.value)} className='w-full border-[1px] border-gray-400 rounded-[4px] px-4 py-2 focus:outline-none' required />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className='font-inter font-medium xl:text-[16px] text-secondary  ' htmlFor="email">Correo Electrónico</label>
                                <input type="email" id='email' value={email} onChange={e => setEmail(e.target.value)} className='w-full border-[1px] border-gray-400 rounded-[4px] px-4 py-2 focus:outline-none' required />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className='font-inter font-medium xl:text-[16px] text-secondary  ' htmlFor="name">Modelo de Interés</label>
                                <div className="relative">
                                    <select type="text" id='tipoLocal' value={tipoLocal} onChange={e => setTipoLocal(e.target.value)}  className='appearance-none w-full border-[1px] border-gray-400 rounded-[4px] px-4 text-gray-500 py-2 focus:outline-none' required>
                                    <option value="fratesa one">FRATESA ONE</option>
                                    <option value="fratesa one garden">FRATESA ONE GARDEN</option>
                                    <option value="fratesa one roof">FRATESA ONE ROOF</option>
                                    <option value="fratesa duo">FRATESA DUO</option>
                                    <option value="fratesa duo garden">FRATESA DUO GARDEN</option>
                                    <option value="fratesa duo roof">FRATESA DUO ROOF</option>
                                    </select>
                                    <img src="/images/icons/select-icon.png" alt="select icon" className='absolute top-[0.5rem] right-4 text-gray-400 h-6 w-6 pointer-events-none' />
                                </div>
                            </div>
                            <button className=' w-[40%] bg-black hover:bg-white hover:text-black border-[1px] border-black hover:border-black rounded-[4px] text-white font-inter font-normal xl:text-[14px] px-6 py-3 mt-2 ' type='submit'>Enviar</button>
                        </form>

                    </div>

                    {/* Cuadros */}
                    
                </div>
    </div>
    </>
  )
}

export default Contact