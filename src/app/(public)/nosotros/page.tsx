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
  whatsappLink?: string;
  image: string;
  dni?: string;
  role?: string;
}

const asesores: TeamMember[] = [
  {
    id: '1',
    name: 'Matías Graglia',
    phone: '+54 9 11 3232-6737',
    whatsappLink: 'http://wa.me/5491132326737',
    image: '/assets/equipo/asesor-1.webp',
    dni: '34152227',
  },
  {
    id: '2',
    name: 'Leonardo Velázquez',
    phone: '+54 9 11 3232-6618',
    whatsappLink: 'https://wa.me/5491132326618',
    image: '/assets/equipo/asesor-2.webp',
    dni: '40.016.407',
  },
  {
    id: '3',
    name: 'Matías Lucero',
    phone: '+54 9 11 7602-7679',
    whatsappLink: 'https://wa.me/message/SYP4W4ZTIRBXC1',
    image: '/assets/equipo/asesor-3.webp',
    dni: '36608737',
  },
  {
    id: '4',
    name: 'Lucas Ledesma',
    phone: '+54 9 11 7602-7677',
    image: '/assets/equipo/asesor-4.webp',
    dni: '27257512',
  },
  {
    id: '5',
    name: 'Antonio Velasco',
    phone: '+54 9 11 3373-5328',
    image: '/assets/equipo/asesor-5.webp',
    dni: '20638804',
    role: 'Gerente de Sucursal',
  },
];

const administracion: TeamMember[] = [
  {
    id: '1',
    name: 'Graciela Areco',
    phone: '+54 9 11 3283-3629',
    image: '/assets/equipo/admin-1.webp',
  },
  {
    id: '2',
    name: 'Rosa López',
    phone: '+54 9 11 2164-6229',
    image: '/assets/equipo/admin-2.webp',
  },
  {
    id: '3',
    name: 'Florencia Martínez',
    phone: '+54 9 11 7602-7680',
    image: '/assets/equipo/admin-3.webp',
  },
];

const segurosPostVenta: TeamMember[] = [
  {
    id: '1',
    name: 'Sebastián Alves',
    phone: '+54 9 11 3254-0628',
    whatsappLink: 'https://wa.me/5491132540628',
    image: '/assets/equipo/asesor-1.webp',
    dni: '23815160',
    role: 'Seguros',
  },
  {
    id: '2',
    name: 'Facundo Gala',
    phone: '+54 9 11 3232-6572',
    whatsappLink: 'https://wa.me/message/EFPSKX2S6OLCK1',
    image: '/assets/equipo/asesor-2.webp',
    dni: '36944572',
    role: 'Post Venta',
  },
  {
    id: '3',
    name: 'Araceli Fernández',
    phone: '+54 9 11 3066-1669',
    image: '/assets/equipo/asesor-3.webp',
    dni: '41801052',
    role: 'Coordinadora Operativa',
  },
];

const mantenimientoDetailing: TeamMember[] = [
  {
    id: '1',
    name: 'Oscar Rodil',
    phone: '',
    image: '/assets/equipo/asesor-4.webp',
  },
  {
    id: '2',
    name: 'Matías Andolfi',
    phone: '',
    image: '/assets/equipo/asesor-5.webp',
  },
  {
    id: '3',
    name: 'Lionel Galeano',
    phone: '',
    image: '/assets/equipo/asesor-6.webp',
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
                const whatsappUrl =
                  asesor.whatsappLink ||
                  `https://api.whatsapp.com/send?phone=549${asesor.phone.replace(
                    /\D/g,
                    ''
                  )}&text=Hola! Quería hacer una consulta`;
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
                      href={whatsappUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='block cursor-pointer'
                    >
                      <div className='relative overflow-hidden backdrop-blur-sm hover:bg-white/5 rounded-2xl shadow-xl hover:shadow-2xl transition-colors h-full border border-color-primary/20 group-hover:border-color-primary'>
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
                          <h4 className='text-xl font-bold text-color-title-light mb-1 text-center'>
                            {asesor.name}
                            {asesor.role && (
                              <span className='block text-sm font-normal text-color-text-light mt-1'>
                                ({asesor.role})
                              </span>
                            )}
                          </h4>

                          {/* DNI */}
                          {asesor.dni && (
                            <p className='text-color-text-light text-sm mb-3 text-center'>
                              DNI: {asesor.dni}
                            </p>
                          )}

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
                              {asesor.phone}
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
            className='mb-12 md:mb-16'
          >
            <h3 className='uppercase text-xl md:text-2xl font-bold text-color-title-light mb-6 md:mb-8'>
              Gestoría y Administración
            </h3>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8'>
              {administracion.map((admin, index) => {
                const whatsappUrl =
                  admin.whatsappLink ||
                  `https://api.whatsapp.com/send?phone=549${admin.phone.replace(
                    /\D/g,
                    ''
                  )}&text=Hola! Quería hacer una consulta`;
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
                      href={whatsappUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='block cursor-pointer'
                    >
                      <div className='relative overflow-hidden backdrop-blur-sm hover:bg-white/5 rounded-2xl shadow-xl hover:shadow-2xl transition-colors h-full border border-color-primary/20 group-hover:border-color-primary'>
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
                              {admin.phone}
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

          {/* Fila Seguros y Post Venta */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className='mb-12 md:mb-16'
          >
            <h3 className='uppercase text-xl md:text-2xl font-bold text-color-title-light mb-6 md:mb-8'>
              Seguros y Post Venta
            </h3>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8'>
              {segurosPostVenta.map((miembro, index) => {
                const whatsappUrl =
                  miembro.whatsappLink ||
                  `https://api.whatsapp.com/send?phone=549${miembro.phone.replace(
                    /\D/g,
                    ''
                  )}&text=Hola! Quería hacer una consulta`;
                return (
                  <motion.div
                    key={miembro.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className='group relative'
                  >
                    <a
                      href={whatsappUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='block cursor-pointer'
                    >
                      <div className='relative overflow-hidden backdrop-blur-sm hover:bg-white/5 rounded-2xl shadow-xl hover:shadow-2xl transition-colors h-full border border-color-primary/20 group-hover:border-color-primary'>
                        <div className='relative p-6 lg:p-8'>
                          {/* Foto */}
                          <div className='relative w-32 h-32 lg:w-40 lg:h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-color-primary/20'>
                            <Image
                              src={miembro.image}
                              alt={miembro.name}
                              fill
                              className='object-cover'
                            />
                          </div>

                          {/* Nombre */}
                          <h4 className='text-xl font-bold text-color-title-light mb-1 text-center'>
                            {miembro.name}
                            {miembro.role && (
                              <span className='block text-sm font-normal text-color-text-light mt-1'>
                                ({miembro.role})
                              </span>
                            )}
                          </h4>

                          {/* DNI */}
                          {miembro.dni && (
                            <p className='text-color-text-light text-sm mb-3 text-center'>
                              DNI: {miembro.dni}
                            </p>
                          )}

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
                              {miembro.phone}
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

          {/* Fila Mantenimiento y Detailing */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className='mb-12 md:mb-16'
          >
            <h3 className='uppercase text-xl md:text-2xl font-bold text-color-title-light mb-6 md:mb-8'>
              Mantenimiento y Detailing
            </h3>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8'>
              {mantenimientoDetailing.map((miembro, index) => (
                <motion.div
                  key={miembro.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className='relative'
                >
                  <div className='relative overflow-hidden backdrop-blur-sm rounded-2xl shadow-xl h-full border border-color-primary/20'>
                    <div className='relative p-6 lg:p-8'>
                      {/* Foto */}
                      <div className='relative w-32 h-32 lg:w-40 lg:h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-color-primary/20'>
                        <Image
                          src={miembro.image}
                          alt={miembro.name}
                          fill
                          className='object-cover'
                        />
                      </div>

                      {/* Nombre */}
                      <h4 className='text-xl font-bold text-color-title-light mb-1 text-center'>
                        {miembro.name}
                        {miembro.role && (
                          <span className='block text-sm font-normal text-color-text-light mt-1'>
                            ({miembro.role})
                          </span>
                        )}
                      </h4>

                      {/* DNI */}
                      {miembro.dni && (
                        <p className='text-color-text-light text-sm mb-3 text-center'>
                          DNI: {miembro.dni}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Teléfono Central */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className='uppercase text-xl md:text-2xl font-bold text-color-title-light mb-6 md:mb-8'>
              Teléfono Central
            </h3>
            <div className='flex justify-start'>
              <motion.a
                href='https://wa.me/message/7IPLOMVQ5AT4J1'
                target='_blank'
                rel='noopener noreferrer'
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='group relative overflow-hidden backdrop-blur-sm hover:bg-white/5 rounded-2xl shadow-xl hover:shadow-2xl transition-colors border border-color-primary/20 group-hover:border-color-primary px-8 py-6'
              >
                <div className='flex items-center justify-start gap-3'>
                  <svg
                    className='w-6 h-6 text-color-primary'
                    fill='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z' />
                  </svg>
                  <span className='text-xl font-bold text-color-title-light group-hover:text-color-primary transition-colors duration-300'>
                    1133535512
                  </span>
                </div>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default NosotrosPage;
