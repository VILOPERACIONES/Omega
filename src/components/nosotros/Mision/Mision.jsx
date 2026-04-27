import React from 'react'

const Mision = () => {
  return (
    <div className='w-full bg-white flex justify-center xl:py-16'>
        <div className="w-full max-w-screen-xl px-4 py-8 sm:py-0 2xl:px-20">
            <div className="grid grid-cols-1 gap-8 xl:grid-cols-3 xl:gap-14">
                <div className="bg-primary h-auto py-4 px-[35px] xl:h-[337px] 2xl:h-[360px] flex flex-col gap-4">
                    <h1 className='font-poppins font-semibold text-white text-[25px] leading-[40px] xl:text-[30px] xl:leading-[60px] text-center  uppercase '>Misión</h1>
                    <p className='font-poppins text-[15px] leading-[28px] text-white font-normal '>
                        Desarrollar proyectos inmobiliarios que integren valor patrimonial, diseño con propósito y experiencias de vida únicas.Queremos superar las expectativas de quienes buscan invertir inteligentemente o encontrar un lugar donde vivir con estilo y confort.
                    </p>
                </div>
                <div className="bg-primary h-auto py-4 px-[35px] xl:h-[337px] 2xl:h-[360px] flex flex-col gap-4">
                    <h1 className='font-poppins font-semibold text-[25px] leading-[40px] text-white xl:text-[30px] xl:leading-[60px] text-center '>VISIÓN</h1>
                    <p className='font-poppins text-[15px] leading-[28px] text-white font-normal '>
                        Ser una referencia en el desarrollo inmobiliario del sureste mexicano, reconocidos por el diseño, la calidad y la rentabilidad de nuestros proyectos. Buscamos que OMEGA sea sinónimo de confianza e innovación.
                    </p>
                </div>
                <div className="bg-primary h-auto py-4 px-[35px] xl:h-[337px] 2xl:h-[360px] flex flex-col gap-4">
                    <h1 className='font-poppins font-semibold text-white text-[25px] leading-[40px] xl:text-[30px] xl:leading-[60px] text-center '>PROPÓSITO</h1>
                    <p className='font-poppins text-[15px] leading-[28px] text-white font-normal '>
                        Construir proyectos que no solo se vivan, sino que se sientan.En OMEGA Desarrollos, creemos que invertir bien es construir futuro.
                    </p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Mision