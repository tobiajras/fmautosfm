'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { company } from '@/app/constants/constants';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import FiatLogo from '@/components/icons/FiatLogo';
import PeugeotLogo from '@/components/icons/PeugeotLogo';
import RenaultLogo from '@/components/icons/RenaultLogo';

const PlanDeAhorroPage = () => {
  const [activeAnswer, setActiveAnswer] = useState<string | null>(
    'preg-plan-1'
  );

  const toggleAnswer = (id: string) => {
    setActiveAnswer(activeAnswer === id ? null : id);
  };

  const preguntasFrecuentes = [
    {
      id: 'preg-plan-1',
      question: '¿Qué es un plan de ahorro?',
      answer:
        'Un plan de ahorro es un sistema de financiación que te permite adquirir un vehículo 0km mediante el pago de cuotas mensuales. Ahorrás durante un período determinado y, al completar el plan, podés retirar tu vehículo nuevo. Es una forma accesible y segura de acceder a un auto 0km sin necesidad de tener todo el dinero de contado.',
    },
    {
      id: 'preg-plan-2',
      question: '¿Cómo funciona un plan de ahorro?',
      answer:
        'Funciona mediante el pago de cuotas mensuales fijas durante un período determinado (generalmente entre 60 y 84 meses). Cada cuota se divide en dos partes: una parte va a tu cuenta de ahorro personal y otra cubre gastos administrativos y seguros. Al completar el plan, podés retirar tu vehículo 0km o continuar ahorrando para un modelo superior.',
    },
    {
      id: 'preg-plan-3',
      question: '¿Qué documentación necesito para inscribirme?',
      answer:
        'Para inscribirte en un plan de ahorro necesitás: DNI vigente, último recibo de sueldo o comprobante de ingresos, servicio a tu nombre (luz, gas o agua) de los últimos 3 meses, y constancia de CUIL. Nuestro equipo te asesora sobre todos los requisitos específicos del plan que elijas y te ayuda a completar la documentación necesaria.',
    },
    {
      id: 'preg-plan-4',
      question: '¿Cuándo puedo retirar el vehículo?',
      answer:
        'Podés retirar tu vehículo 0km una vez que hayas completado el plan de ahorro, es decir, cuando hayas pagado todas las cuotas acordadas. Algunos planes también ofrecen la posibilidad de adelantar cuotas para retirar el vehículo antes. Nuestro equipo te informa sobre todas las opciones disponibles según el plan que elijas.',
    },
    {
      id: 'preg-plan-5',
      question: '¿Qué beneficios tiene un plan de ahorro?',
      answer:
        'Los planes de ahorro ofrecen múltiples beneficios: cuotas fijas que facilitan la planificación financiera, acceso a vehículos 0km sin necesidad de tener todo el dinero de contado, y la seguridad de estar ahorrando de forma programada. Además, podés adelantar cuotas si querés retirar tu vehículo antes de tiempo.',
    },
  ];

  const planes = [
    {
      id: 'fiat-plan',
      name: 'Fiat Plan',
      description:
        'Plan de ahorro Fiat con las mejores condiciones y beneficios exclusivos.',
      image: '/assets/planes/fiat-plan.webp',
      logo: FiatLogo,
      link: '/catalogo/plan-de-ahorro/fiat',
    },
    {
      id: 'peugeot-plan',
      name: 'Peugeot Plan',
      description:
        'Plan de ahorro Peugeot con cuotas accesibles y entrega garantizada.',
      image: '/assets/planes/peugeot-plan.webp',
      logo: PeugeotLogo,
      link: '/catalogo/plan-de-ahorro/peugeot',
    },
    {
      id: 'plan-rombo',
      name: 'Plan Rombo',
      description:
        'Plan de ahorro Plan Rombo con flexibilidad y opciones de financiación.',
      image: '/assets/planes/plan-rombo.webp',
      logo: RenaultLogo,
      link: '/catalogo/plan-de-ahorro/rombo',
    },
  ];

  return (
    <>
      <Header />
      <div className='relative'>
        {/* Hero Section con imagen de fondo */}
        <section className='relative h-44 md:h-60 lg:h-72 flex items-center justify-center overflow-hidden'>
          {/* Imagen de fondo con overlay */}
          <div className='absolute inset-0 z-0'>
            <Image
              src='/assets/planes/planes-banner.webp'
              alt={`Plan de Ahorro de ${company.name}`}
              fill
              className='object-cover'
              priority
            />
            <div className='absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/80'></div>
          </div>
          <div className='relative z-10 text-center px-4 max-w-4xl mx-auto'>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className='uppercase lg:text-nowrap text-2xl md:text-3xl lg:text-4xl font-semibold text-color-primary-light mb-3 md:mb-4 lg:mb-6'
            >
              Plan de Ahorro
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='text-xl md:text-2xl text-white/90 font-medium leading-relaxed'
            >
              Elegí el plan que mejor se adapte a tus necesidades
            </motion.p>
          </div>
        </section>

        {/* Sección de Planes */}
        <section className='mt-8 mb-16 md:mt-12 md:mb-24'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
              {planes.map((plan, index) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className='group relative'
                >
                  <Link href={plan.link} className='block h-full'>
                    <div className='relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 h-full border border-color-primary/20 group-hover:border-color-primary'>
                      {/* Imagen de fondo */}
                      <div className='relative w-full h-64 md:h-80 rounded-2xl overflow-hidden'>
                        <Image
                          src={plan.image}
                          alt={plan.name}
                          fill
                          className='object-cover'
                          sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                        />
                        {/* Gradiente overlay */}
                        <div className='absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90'></div>
                        {/* Logo de la marca */}
                        <div className='absolute inset-0 flex items-center justify-center z-10'>
                          <div className='w-24 h-24 md:w-28 md:h-28 text-white'>
                            <plan.logo className='w-full h-full' />
                          </div>
                        </div>
                      </div>

                      {/* Contenido debajo de la imagen */}
                      <div className='relative p-6 lg:p-8 bg-color-bg-secondary'>
                        {/* Nombre */}
                        <h3 className='text-2xl font-bold text-color-title-light mb-3 text-center'>
                          {plan.name}
                        </h3>

                        {/* Descripción */}
                        <p className='text-color-text-light text-center mb-6'>
                          {plan.description}
                        </p>

                        {/* Botón */}
                        <div className='flex justify-center'>
                          <span className='inline-flex items-center gap-2 px-6 py-3 bg-color-primary hover:bg-color-primary/80 text-black font-semibold rounded-lg transition-colors'>
                            Ver más
                            <svg
                              className='w-5 h-5'
                              fill='none'
                              stroke='currentColor'
                              viewBox='0 0 24 24'
                            >
                              <path
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                strokeWidth={2}
                                d='M9 5l7 7-7 7'
                              />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Sección de Preguntas Frecuentes */}
        <section className='mt-8 mb-16 md:mt-12 md:mb-24'>
          <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
            {/* Grid de preguntas */}
            <div className='grid gap-5 md:gap-6'>
              {preguntasFrecuentes.map((pregunta, index) => {
                const isActive = activeAnswer === pregunta.id;
                return (
                  <motion.div
                    key={pregunta.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className='group'
                  >
                    <div
                      onClick={() => toggleAnswer(pregunta.id)}
                      className={`relative rounded-2xl transition-all duration-500 cursor-pointer overflow-hidden
                        ${
                          isActive
                            ? 'bg-color-bg-secondary shadow-2xl ring-2 ring-color-primary/40'
                            : 'bg-color-bg-secondary/60 hover:bg-color-bg-secondary/80 hover:shadow-xl'
                        }
                        border border-neutral-700/60 hover:border-neutral-600/80`}
                    >
                      {/* Barra lateral de acento */}
                      <div
                        className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-color-primary via-color-primary/90 to-color-primary/70 transition-all duration-500 ${
                          isActive
                            ? 'opacity-100'
                            : 'opacity-0 group-hover:opacity-60'
                        }`}
                      ></div>

                      <div className='p-5 md:p-6 lg:p-8'>
                        <div className='flex items-start justify-between gap-4'>
                          <div className='flex-1'>
                            <h4
                              className={`text-base md:text-lg lg:text-xl font-bold mb-2 transition-colors duration-300
                                ${
                                  isActive
                                    ? 'text-color-title-light'
                                    : 'text-color-text-light group-hover:text-color-title-light'
                                }`}
                            >
                              {pregunta.question}
                            </h4>
                            <AnimatePresence>
                              {isActive && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.3 }}
                                  className='overflow-hidden'
                                >
                                  <p className='text-color-text-light text-sm md:text-base leading-relaxed pt-2'>
                                    {pregunta.answer}
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                          <div className='flex-shrink-0'>
                            <motion.div
                              animate={{ rotate: isActive ? 180 : 0 }}
                              transition={{ duration: 0.3 }}
                              className={`${
                                isActive
                                  ? 'text-color-primary'
                                  : 'text-color-text-light group-hover:text-color-primary'
                              } transition-colors duration-300`}
                            >
                              <svg
                                className='w-6 h-6'
                                fill='none'
                                stroke='currentColor'
                                viewBox='0 0 24 24'
                              >
                                <path
                                  strokeLinecap='round'
                                  strokeLinejoin='round'
                                  strokeWidth={2}
                                  d='M19 9l-7 7-7-7'
                                />
                              </svg>
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default PlanDeAhorroPage;
