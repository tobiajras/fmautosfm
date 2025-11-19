'use client';

import Image from 'next/image';
import { company } from '@/app/constants/constants';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface TeamMember {
  id: string;
  name: string;
  phone: string;
  image: string;
}

const asesores: TeamMember[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    phone: '+54 11 1234-5678',
    image: '/assets/equipo/asesor-1.webp',
  },
  {
    id: '2',
    name: 'María González',
    phone: '+54 11 2345-6789',
    image: '/assets/equipo/asesor-2.webp',
  },
  {
    id: '3',
    name: 'Carlos Rodríguez',
    phone: '+54 11 3456-7890',
    image: '/assets/equipo/asesor-3.webp',
  },
  {
    id: '4',
    name: 'Ana Martínez',
    phone: '+54 11 4567-8901',
    image: '/assets/equipo/asesor-4.webp',
  },
  {
    id: '5',
    name: 'Luis Hernández',
    phone: '+54 11 7890-1234',
    image: '/assets/equipo/asesor-5.webp',
  },
  {
    id: '6',
    name: 'Martín Fuentes',
    phone: '+54 11 8901-2345',
    image: '/assets/equipo/asesor-6.webp',
  },
];

const administracion: TeamMember[] = [
  {
    id: '1',
    name: 'Roberto Sánchez',
    phone: '+54 11 5678-9012',
    image: '/assets/equipo/admin-1.webp',
  },
  {
    id: '2',
    name: 'Laura Fernández',
    phone: '+54 11 6789-0123',
    image: '/assets/equipo/admin-2.webp',
  },
  {
    id: '3',
    name: 'Daniel Torres',
    phone: '+54 11 9012-3456',
    image: '/assets/equipo/admin-3.webp',
  },
];

const NosotrosPage = () => {
  const [activeTab, setActiveTab] = useState<'inicios' | 'actualidad'>(
    'inicios'
  );
  return (
    <>
      <Header />

      {/* Hero Section con imagen de fondo */}
      <section className='relative h-44 md:h-60 lg:h-72 flex items-center justify-center overflow-hidden'>
        {/* Imagen de fondo con overlay */}
        <div className='absolute inset-0 z-0'>
          <Image
            src='/assets/nosotros/nosotros-banner.webp'
            alt={`Equipo de ${company.name}`}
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
            Sobre Nosotros
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className='text-xl md:text-2xl text-white/90 font-medium leading-relaxed'
          >
            Conectando personas con sus vehículos ideales
          </motion.p>
        </div>
      </section>

      {/* Sección de historia */}
      <section className='py-8 md:py-12'>
        <div className='max-w-6xl mx-auto px-4'>
          {/* Switch Toggle */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className='flex justify-center mb-8 md:mb-12'
          >
            <div className='relative inline-flex items-center bg-color-bg-secondary border border-neutral-600 rounded-full py-3 px-5 shadow-lg'>
              {/* Fondo deslizante */}
              <motion.div
                className='absolute bg-color-primary rounded-full'
                initial={false}
                animate={{
                  left: activeTab === 'inicios' ? '12px' : 'calc(50% + 8px)',
                  width: 'calc(50% - 20px)',
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                style={{ top: '12px', bottom: '12px' }}
              />

              {/* Botón Inicios */}
              <button
                onClick={() => setActiveTab('inicios')}
                className={`px-10 lg:px-16 relative z-10 w-1/2 py-2.5 md:py-3 rounded-full font-semibold text-sm md:text-base transition-colors duration-300 text-center ${
                  activeTab === 'inicios'
                    ? 'text-black'
                    : 'text-color-text-light hover:text-color-title-light'
                }`}
              >
                INICIOS
              </button>

              {/* Botón Actualidad */}
              <button
                onClick={() => setActiveTab('actualidad')}
                className={`px-10 lg:px-16 relative z-10 w-1/2 py-2.5 md:py-3 rounded-full font-semibold text-sm md:text-base transition-colors duration-300 text-center ${
                  activeTab === 'actualidad'
                    ? 'text-black'
                    : 'text-color-text-light hover:text-color-title-light'
                }`}
              >
                ACTUALIDAD
              </button>
            </div>
          </motion.div>

          <div className='grid lg:grid-cols-2 gap-8 lg:gap-10 xl:gap-16 items-center justify-center'>
            {/* Imagen */}
            <motion.div
              key={`image-${activeTab}`}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className='relative'
            >
              <div className='mx-auto relative max-w-md lg:max-w-full rounded-md md:rounded-lg overflow-hidden shadow-lg aspect-[4/3]'>
                <Image
                  src={
                    activeTab === 'inicios'
                      ? '/assets/nosotros/nosotros-1.webp'
                      : '/assets/nosotros/nosotros-2.webp'
                  }
                  alt={`Equipo de ${company.name}`}
                  fill
                  className='object-cover w-full h-full'
                />
              </div>
            </motion.div>

            {/* Texto */}
            <motion.div
              key={`text-${activeTab}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className='max-w-lg flex flex-col items-center lg:items-start justify-center text-center lg:text-left'
            >
              <h2 className='uppercase lg:text-nowrap text-3xl md:text-4xl font-bold text-color-title-light mb-2 lg:mb-4'>
                {activeTab === 'inicios' ? 'Nuestros Inicios' : company.name}
              </h2>
              <AnimatePresence mode='wait'>
                {activeTab === 'inicios' ? (
                  <motion.div
                    key='inicios'
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className='space-y-4 text-color-text-light text-lg leading-relaxed'
                  >
                    <p>
                      {company.name} nació allá por el 2012 con una visión
                      clara: transformar la experiencia de compra y venta de
                      vehículos en algo más cercano y confiable. Todo comenzó
                      con la idea de crear un espacio donde nuestros clientes se
                      sintieran valorados y acompañados en cada paso del
                      proceso, priorizando la transparencia y la calidad en cada
                      transacción.
                    </p>
                    <p>
                      En nuestros primeros años, nos enfocamos en construir
                      relaciones sólidas y ganar la confianza de cada persona
                      que cruzaba nuestras puertas. Fue un período de mucho
                      aprendizaje donde cada desafío nos enseñó algo nuevo sobre
                      el mercado automotriz y las necesidades reales de nuestros
                      clientes. Con dedicación y el compromiso de un equipo
                      apasionado, establecimos los fundamentos que definieron
                      nuestra identidad y nos diferenciaron en el sector.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key='actualidad'
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className='space-y-4 text-color-text-light text-lg leading-relaxed'
                  >
                    <p>
                      Hoy, {company.name} es una concesionaria reconocida que
                      continúa comprometida con ofrecer la mejor experiencia en
                      la compra y venta de vehículos. Con más de una década de
                      experiencia en el mercado automotriz, nos hemos
                      consolidado como una empresa confiable que prioriza la
                      satisfacción del cliente, ofreciendo una amplia variedad
                      de vehículos con opciones de financiamiento adaptadas a
                      diferentes necesidades.
                    </p>
                    <p>
                      Nuestro equipo trabaja día a día para brindar un servicio
                      personalizado y de calidad, manteniendo siempre los
                      valores que nos definieron desde el principio. Seguimos
                      innovando y adaptándonos a las nuevas tendencias del
                      mercado, incorporando tecnología de vanguardia y
                      preservando nuestros valores fundamentales de excelencia,
                      confianza e innovación que nos han guiado a lo largo de
                      nuestra trayectoria.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sección Nuestro Equipo */}
      <section className='mt-8 md:mt-12 pb-16 md:pb-24'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className='text-center mb-8 md:mb-12'
          >
            <h2 className='uppercase lg:text-nowrap text-2xl md:text-3xl lg:text-4xl font-bold text-color-title-light mb-2 md:mb-3'>
              Nuestro equipo
            </h2>
          </motion.div>

          {/* Fila Asesores */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className='mb-12 md:mb-16'
          >
            <h3 className='uppercase text-xl md:text-2xl font-bold text-color-title-light mb-6 md:mb-8'>
              Asesores
            </h3>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8'>
              {asesores.map((asesor, index) => {
                const exampleNumber = '541112345678';
                return (
                  <motion.div
                    key={asesor.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className='group relative'
                  >
                    <a
                      href={`https://wa.me/${exampleNumber}`}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='block cursor-pointer'
                    >
                      <div className='relative overflow-hidden backdrop-blur-sm hover:bg-white/5 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 h-full border border-color-primary/20 group-hover:border-color-primary'>
                        <div className='relative p-6 lg:p-8'>
                          {/* Foto */}
                          <div className='relative w-32 h-32 lg:w-40 lg:h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-color-primary/20'>
                            <Image
                              src={asesor.image}
                              alt={asesor.name}
                              fill
                              className='object-cover'
                            />
                          </div>

                          {/* Nombre */}
                          <h4 className='text-xl font-bold text-color-title-light mb-3 text-center'>
                            {asesor.name}
                          </h4>

                          {/* WhatsApp */}
                          <div className='flex items-center justify-center gap-2 text-color-text-light'>
                            <svg
                              className='w-5 h-5 text-color-primary'
                              fill='currentColor'
                              viewBox='0 0 24 24'
                            >
                              <path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z' />
                            </svg>
                            <span className='text-base group-hover:text-color-primary transition-colors duration-300'>
                              +54 11 1234-5678
                            </span>
                          </div>
                        </div>
                      </div>
                    </a>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Fila Administración */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className='uppercase text-xl md:text-2xl font-bold text-color-title-light mb-6 md:mb-8'>
              Administración
            </h3>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8'>
              {administracion.map((admin, index) => {
                const exampleNumber = '541112345678';
                return (
                  <motion.div
                    key={admin.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className='group relative'
                  >
                    <a
                      href={`https://wa.me/${exampleNumber}`}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='block cursor-pointer'
                    >
                      <div className='relative overflow-hidden backdrop-blur-sm hover:bg-white/5 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 h-full border border-color-primary/20 group-hover:border-color-primary'>
                        <div className='relative p-6 lg:p-8'>
                          {/* Foto */}
                          <div className='relative w-32 h-32 lg:w-40 lg:h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-color-primary/20'>
                            <Image
                              src={admin.image}
                              alt={admin.name}
                              fill
                              className='object-cover'
                            />
                          </div>

                          {/* Nombre */}
                          <h4 className='text-xl font-bold text-color-title-light mb-3 text-center'>
                            {admin.name}
                          </h4>

                          {/* WhatsApp */}
                          <div className='flex items-center justify-center gap-2 text-color-text-light'>
                            <svg
                              className='w-5 h-5 text-color-primary'
                              fill='currentColor'
                              viewBox='0 0 24 24'
                            >
                              <path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z' />
                            </svg>
                            <span className='text-base group-hover:text-color-primary transition-colors duration-300'>
                              +54 11 1234-5678
                            </span>
                          </div>
                        </div>
                      </div>
                    </a>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default NosotrosPage;
