'use client';

import { company } from '@/app/constants/constants';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { motion } from 'framer-motion';
import SupervielleLogo from '@/components/icons/SupervielleLogo';
import SantanderLogo from '@/components/icons/SantanderLogo';

const FinanciacionPage = () => {
  const handleWhatsAppClick = (tipoFinanciacion: string) => {
    const mensaje = `Hola! Quiero consultar por ${tipoFinanciacion}`;
    const whatsappUrl = `https://api.whatsapp.com/send?phone=549${
      company.whatsapp[0]
    }&text=${encodeURIComponent(mensaje)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      <Header />
      <div className='relative'>
        {/* Hero Section con imagen de fondo */}
        <section className='relative h-44 md:h-60 lg:h-72 flex items-center justify-center overflow-hidden'>
          {/* Imagen de fondo con overlay */}
          <div className='absolute inset-0 z-0'>
            <Image
              src='/assets/contacto/contacto-banner.webp'
              alt={`Financiación de ${company.name}`}
              fill
              className='object-cover'
              priority
            />
            <div className='absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/80'></div>
          </div>

          {/* Contenido centrado */}
          <div className='relative z-10 text-center px-4 max-w-4xl mx-auto'>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className='uppercase lg:text-nowrap text-2xl md:text-3xl lg:text-4xl font-semibold text-color-primary-light mb-3 md:mb-4 lg:mb-6'
            >
              Opciones de Financiación
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='text-xl md:text-2xl text-white/90 font-medium leading-relaxed'
            >
              Encontrá la mejor opción para financiar tu vehículo
            </motion.p>
          </div>
        </section>

        {/* Sección de Opciones de Financiación */}
        <section className='mt-8 mb-16 md:mt-12 md:mb-24'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='space-y-12 md:space-y-16'>
              {/* Leasing */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className='bg-color-bg-secondary rounded-2xl p-6 md:p-8 lg:p-10 border border-neutral-700/50 shadow-lg'
              >
                <div className='flex items-end gap-2 md:gap-3 lg:gap-4 mb-6 flex-wrap'>
                  <div className='w-12 h-12 bg-color-primary/20 rounded-lg flex items-center justify-center'>
                    <svg
                      className='w-6 h-6 text-color-primary'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
                      />
                    </svg>
                  </div>
                  <h2 className='text-2xl md:text-3xl lg:text-4xl font-bold text-color-title-light'>
                    Leasing
                  </h2>
                  <div className=''>
                    <SupervielleLogo className='w-24 sm:w-32 md:w-36 lg:w-40 mb-2 h-auto text-white' />
                  </div>
                </div>

                <p className='text-color-text-light text-lg md:text-xl mb-6 leading-relaxed'>
                  Es una herramienta de financiación que está destinada a la
                  adquisición de 0 km. El leasing es un alquiler con opción a
                  compra que luego del pago de cuotas, llamados cánones, podés
                  optar por comprar el auto por un monto similar al que
                  estuviste abonando como cuota. (Ley 25.248)
                </p>

                <p className='text-color-text-light text-sm mb-6 italic'>
                  * Sujeto a tipo de Leasing suscripto.
                </p>

                <div className='mb-8'>
                  <h3 className='text-xl md:text-2xl font-bold text-color-title-light mb-4'>
                    Beneficios
                  </h3>
                  <ul className='space-y-3'>
                    {[
                      'Posibilita financiar hasta el 100% del auto, dependiendo de cuáles sean sus ingresos, evitando un desembolso inicial importante y del IVA sobre la compra del auto.',
                      'La operación de leasing permite liberar fondos, optimizando el manejo del capital de trabajo de la empresa (Sujeto a aprobación crediticia).',
                      'Mejores índices de endeudamiento y liquidez, sin generar pasivos por la financiación obtenida.',
                      'El canon se considera como gasto y se deduce íntegramente del Impuesto a las Ganancias cuando el leasing es asimilado a una operación financiera.',
                      'Tiene como efecto una amortización acelerada del Bien.',
                      'Se evita que el Tomador acumule créditos fiscales de IVA.',
                      'Los Bienes obtenidos a través de un leasing no están alcanzados por Ganancia Mínima Presunta.',
                    ].map((beneficio, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className='flex items-start gap-3 text-color-text-light'
                      >
                        <div className='flex-shrink-0 w-2 h-2 bg-color-primary rounded-full mt-2'></div>
                        <span className='text-base md:text-lg leading-relaxed'>
                          {beneficio}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleWhatsAppClick('Leasing')}
                  className='w-full md:w-auto px-8 py-3 bg-color-primary hover:bg-color-primary/80 text-black font-semibold rounded-lg transition-colors duration-300'
                >
                  Consultar sobre Leasing
                </button>
              </motion.div>

              {/* Préstamo Prendario */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className='bg-color-bg-secondary rounded-2xl p-6 md:p-8 lg:p-10 border border-neutral-700/50 shadow-lg'
              >
                <div className='flex items-center gap-2 md:gap-3 lg:gap-4 mb-6 flex-wrap'>
                  <div className='w-12 h-12 bg-color-primary/20 rounded-lg flex items-center justify-center'>
                    <svg
                      className='w-6 h-6 text-color-primary'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
                      />
                    </svg>
                  </div>
                  <h2 className='text-2xl md:text-3xl lg:text-4xl font-bold text-color-title-light'>
                    Préstamo Prendario
                  </h2>
                  <div className=''>
                    <SantanderLogo className='w-40 h-auto text-white' />
                  </div>
                </div>

                <p className='text-color-text-light text-lg md:text-xl mb-6 leading-relaxed'>
                  La forma más utilizada para financiar tu auto 0 km o Usado de
                  hasta 13 años de antigüedad, con mínimos requisitos. Podés
                  financiar la compra de tu auto a tasa fija y en pesos.
                </p>

                <p className='text-color-text-light mb-6 leading-relaxed'>
                  El préstamo es proporcionado sobre la garantía del auto que
                  deseas adquirir, por eso es de fácil otorgamiento.
                </p>

                <div className='mb-8'>
                  <h3 className='text-xl md:text-2xl font-bold text-color-title-light mb-4'>
                    Características
                  </h3>
                  <ul className='space-y-3'>
                    {[
                      'Podés financiar hasta el 90% del valor del vehículo y pagarlo en hasta 60 cuotas con tasa fija.',
                      'Para créditos UVA, podés financiar hasta el 85% de su valor y abonarlo en hasta 48 meses.',
                      'Es accesible para personas bancarizadas y no bancarizadas.',
                      'En el caso de personas bancarizadas, tenés la posibilidad de debitar las cuotas automáticamente de tu cuenta.',
                    ].map((caracteristica, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className='flex items-start gap-3 text-color-text-light'
                      >
                        <div className='flex-shrink-0 w-2 h-2 bg-color-primary rounded-full mt-2'></div>
                        <span className='text-base md:text-lg leading-relaxed'>
                          {caracteristica}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <p className='text-color-text-light text-sm mb-6 italic'>
                  *El porcentaje y la aprobación están sujetos a las condiciones
                  de la entidad que financie.
                </p>

                <button
                  onClick={() => handleWhatsAppClick('Préstamo Prendario')}
                  className='w-full md:w-auto px-8 py-3 bg-color-primary hover:bg-color-primary/80 text-black font-semibold rounded-lg transition-colors duration-300'
                >
                  Consultar sobre Préstamo Prendario
                </button>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default FinanciacionPage;
