'use client';

import { preguntas } from '@/app/constants/constants';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PreguntasHome = () => {
  const [activeAnswer, setActiveAnswer] = useState<string | null>('preg-1');

  const toggleAnswer = (id: string) => {
    setActiveAnswer(activeAnswer === id ? null : id);
  };

  return (
    <section
      id='preguntasSection'
      className='py-10 md:py-16 lg:py-20 relative overflow-hidden'
    >
      <div className='max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 relative z-10'>
        {/* Título y subtítulo */}
        <div className='text-center mb-8 md:mb-12 lg:mb-16'>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: '0px 0px -100px 0px' }}
            className='uppercase lg:text-nowrap font-anton tracking-[0.06em] text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-color-title-light mb-4'
          >
            Preguntas Frecuentes
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true, margin: '0px 0px -100px 0px' }}
            className='text-color-text-light max-w-2xl mx-auto md:text-lg font-medium'
          >
            Resolvemos todas tus dudas sobre nuestros servicios y procesos de
            compra
          </motion.p>
        </div>

        {/* Grid de preguntas */}
        <div className='grid gap-5 md:gap-6'>
          {preguntas.map((pregunta, index) => {
            const isActive = activeAnswer === pregunta.id;
            return (
              <motion.div
                key={pregunta.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -100px 0px' }}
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
                      </div>

                      {/* Botón de toggle con estilo diferente */}
                      <div className='flex-shrink-0'>
                        <div
                          className={`w-11 h-11 md:w-12 md:h-12 rounded-lg flex items-center justify-center transition-all duration-300 ease-out relative overflow-hidden
                            ${
                              isActive
                                ? 'bg-color-primary text-black shadow-lg shadow-color-primary/40'
                                : 'bg-neutral-700/80 group-hover:bg-neutral-600 text-color-title-light'
                            }`}
                        >
                          <span className='relative z-10'>
                            <motion.div
                              animate={{
                                rotate: isActive ? 180 : 0,
                              }}
                              transition={{
                                duration: 0.4,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            >
                              <svg
                                className='w-5 h-5 md:w-6 md:h-6'
                                fill='none'
                                stroke='currentColor'
                                viewBox='0 0 24 24'
                              >
                                <path
                                  strokeLinecap='round'
                                  strokeLinejoin='round'
                                  strokeWidth={2.5}
                                  d='M19 9l-7 7-7-7'
                                />
                              </svg>
                            </motion.div>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Contenido expandible */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.5,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className='overflow-hidden'
                        >
                          <div className='mt-6 pt-6 border-t border-neutral-600/40'>
                            <p className='text-color-text-light leading-relaxed text-sm md:text-base lg:text-lg'>
                              {pregunta.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PreguntasHome;
