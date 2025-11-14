'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { company } from '@/app/constants/constants';
import CarStrokeIcon from './icons/CarIcon';

const beneficios = [
  {
    titulo: '+10 años de Experiencia',
    subtitulo: '',
    descripcion:
      'Con más de una década en el mercado, nos respalda la experiencia y confianza de nuestros clientes.',
    icono: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        className='w-full h-full'
        fill='none'
        stroke='currentColor'
        viewBox='0 0 24 24'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth={2}
          d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
        />
      </svg>
    ),
  },
  {
    titulo: 'Financiación',
    subtitulo: '',
    descripcion:
      'Ofrecemos opciones de financiación flexibles para que puedas conseguir tu próximo vehículo.',
    icono: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        className='w-full h-full'
        fill='none'
        stroke='currentColor'
        viewBox='0 0 24 24'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth={1.5}
          d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
        />
      </svg>
    ),
  },
  {
    titulo: 'Amplio stock',
    subtitulo: 'Encuentra lo que buscas',
    descripcion:
      'Contamos con una amplia variedad de vehículos para que encuentres lo que estás buscando.',
    icono: <CarStrokeIcon className='w-full h-full' />,
  },
];

const Proceso = () => {
  return (
    <section
      className={`flex flex-col items-center justify-center py-10 md:py-16 `}
    >
      <div className='max-w-7xl w-full flex flex-col px-4 md:px-8'>
        {/* Título */}
        <div className='text-center mb-8 md:mb-12'>
          {/* Frase característica destacada */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, margin: '0px 0px -100px 0px' }}
            className='inline-block mt-6 md:mt-8'
          >
            <div className='relative px-6 md:px-8 py-3 md:py-4 bg-color-primary/10 border-2 border-color-primary/30 rounded-lg backdrop-blur-sm'>
              <p
                className={`text-xl md:text-2xl lg:text-3xl font-bold italic ${
                  company.darkmode ? 'text-color-primary' : 'text-blue-700'
                }`}
              >
                &ldquo;Lo pagas de a poco, lo tenes de una&ldquo;
              </p>
            </div>
          </motion.div>
        </div>

        {/* Layout de tres columnas */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10'>
          {beneficios.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true, margin: '0px 0px -100px 0px' }}
              className='group'
            >
              <div className='h-full flex flex-col items-center text-center p-6 md:p-8 rounded-xl bg-white/5 backdrop-blur-sm border border-neutral-700/50'>
                {/* Icono */}
                <div
                  className={`flex items-center justify-center w-16 h-16 md:w-20 md:h-20 mb-4 md:mb-5 rounded-full p-2.5 bg-color-primary/10 border-2 border-color-primary/20 ${
                    company.darkmode ? 'text-color-primary' : 'text-blue-600'
                  }`}
                >
                  {b.icono}
                </div>

                {/* Título */}
                <h3
                  className={`text-xl md:text-2xl font-bold mb-2 ${
                    company.darkmode
                      ? 'text-color-title-light'
                      : 'text-blue-900'
                  }`}
                >
                  {b.titulo}
                </h3>

                {/* Descripción */}
                <p
                  className={`text-sm md:text-base leading-relaxed ${
                    company.darkmode ? 'text-color-text-light' : 'text-gray-600'
                  }`}
                >
                  {b.descripcion}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Proceso;
