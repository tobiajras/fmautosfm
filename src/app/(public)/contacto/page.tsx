'use client';

import { company } from '@/app/constants/constants';
import ClockIcon from '@/components/icons/ClockIcon';
import LocationIcon from '@/components/icons/LocationIcon';
import InstagramIcon from '@/components/icons/InstagramIcon';
import WhatsappFillIcon from '@/components/icons/WhatsappFillIcon';
import TikTokIcon from '@/components/icons/TikTokIcon';
import FacebookIcon from '@/components/icons/FacebookIcon';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';

const ContactoPage = () => {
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
              alt={`Contacto de ${company.name}`}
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
              Contacto
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='text-xl md:text-2xl text-white/90 font-medium leading-relaxed'
            >
              Contactate con nosotros para obtener más información
            </motion.p>
          </div>
        </section>

        {/* Información de contacto principal */}
        <section className='mt-8 mb-16 md:mt-12 md:mb-24'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start'>
              {/* Columna izquierda - Redes sociales */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className='space-y-6'
              >
                <h2 className='text-2xl md:text-3xl font-bold text-color-title-light mb-6'>
                  Redes Sociales
                </h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                  {/* WhatsApp */}
                  <motion.a
                    href={`https://api.whatsapp.com/send?phone=549${company.whatsapp[0]}&text=Hola! Quería hacer una consulta sobre un vehículo`}
                    target='_blank'
                    rel='noopener noreferrer'
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    viewport={{ once: true }}
                    className='group relative overflow-hidden bg-white/5 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-2xl transition-colors hover:scale-105 border border-neutral-700/50 hover:border-white/30'
                  >
                    <div className='relative z-10'>
                      <div className='mb-4'>
                        <WhatsappFillIcon className='w-10 h-10 text-white' />
                      </div>
                      <h3 className='text-lg lg:text-xl font-bold text-white mb-1'>
                        WhatsApp
                      </h3>
                      <p className='text-white/80 lg:text-lg'>
                        {company.whatsapp[0]}
                      </p>
                    </div>
                    <div className='absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                  </motion.a>

                  {/* Instagram */}
                  <motion.a
                    href={`https://www.instagram.com/${company.instagram}/`}
                    target='_blank'
                    rel='noopener noreferrer'
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    viewport={{ once: true }}
                    className='group relative overflow-hidden bg-white/5 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-2xl transition-colors hover:scale-105 border border-neutral-700/50 hover:border-white/30'
                  >
                    <div className='relative z-10'>
                      <div className='mb-4'>
                        <InstagramIcon className='w-10 h-10 text-white' />
                      </div>
                      <h3 className='text-lg lg:text-xl font-bold text-white mb-1'>
                        Instagram
                      </h3>
                      <p className='text-white/80 lg:text-lg'>
                        @{company.instagram}
                      </p>
                    </div>
                    <div className='absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                  </motion.a>

                  {/* TikTok */}
                  <motion.a
                    href={`https://www.tiktok.com/@${company.tiktok}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                    viewport={{ once: true }}
                    className='group relative overflow-hidden bg-white/5 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-2xl transition-colors hover:scale-105 border border-neutral-700/50 hover:border-white/30'
                  >
                    <div className='relative z-10'>
                      <div className='mb-4'>
                        <TikTokIcon className='w-10 h-10 text-white' />
                      </div>
                      <h3 className='text-lg lg:text-xl font-bold text-white mb-1'>
                        TikTok
                      </h3>
                      <p className='text-white/80 lg:text-lg'>
                        @{company.tiktok}
                      </p>
                    </div>
                    <div className='absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                  </motion.a>

                  {/* Facebook */}
                  <motion.a
                    href={company.facebook || ''}
                    target='_blank'
                    rel='noopener noreferrer'
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 }}
                    viewport={{ once: true }}
                    className='group relative overflow-hidden bg-white/5 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-2xl transition-colors hover:scale-105 border border-neutral-700/50 hover:border-white/30'
                  >
                    <div className='relative z-10'>
                      <div className='mb-4'>
                        <FacebookIcon className='w-10 h-10 text-white' />
                      </div>
                      <h3 className='text-lg lg:text-xl font-bold text-white mb-1'>
                        Facebook
                      </h3>
                      <p className='text-white/80 lg:text-lg'>Visítanos</p>
                    </div>
                    <div className='absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                  </motion.a>
                </div>
              </motion.div>

              {/* Columna derecha - Horarios */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className='space-y-6'
              >
                <div className='flex items-center gap-4 mb-6'>
                  <div className='w-12 h-12 bg-color-primary/20 rounded-lg flex items-center justify-center'>
                    <ClockIcon className='w-6 h-6 text-color-primary' />
                  </div>
                  <h2 className='text-2xl md:text-3xl font-bold text-color-title-light'>
                    Horarios de atención
                  </h2>
                </div>

                <div className='bg-color-bg-secondary rounded-xl p-6 border border-neutral-700/50'>
                  <div className='space-y-4'>
                    {company.openDays.map((day, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.4 + index * 0.1,
                        }}
                        viewport={{ once: true }}
                        className='flex items-center gap-4 pb-4 last:pb-0 border-b border-neutral-700/30 last:border-0'
                      >
                        <div className='flex-shrink-0 w-2 h-2 bg-color-primary rounded-full'></div>
                        <span className='text-color-text-light text-base lg:text-lg xl:text-xl font-medium'>
                          {day}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Ubicación */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  viewport={{ once: true }}
                  className='space-y-4'
                >
                  <div className='flex items-center gap-4 mb-6'>
                    <div className='w-12 h-12 bg-color-primary/20 rounded-lg flex items-center justify-center'>
                      <LocationIcon className='w-6 h-6 text-color-primary' />
                    </div>
                    <h2 className='text-2xl md:text-3xl font-bold text-color-title-light'>
                      Ubicación
                    </h2>
                  </div>

                  <div className='bg-color-bg-secondary rounded-xl p-6 border border-neutral-700/50'>
                    <motion.a
                      href={company.googlemapsLink || ''}
                      target='_blank'
                      rel='noopener noreferrer'
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.5 }}
                      viewport={{ once: true }}
                      className='flex items-center gap-4 group hover:text-color-primary transition-colors duration-300'
                    >
                      <div className='flex-shrink-0'>
                        <LocationIcon className='w-6 h-6 text-color-primary' />
                      </div>
                      <span className='text-color-text-light text-base lg:text-lg xl:text-xl font-medium group-hover:text-color-title-light transition-colors'>
                        {company.adress}, {company.city}
                      </span>
                    </motion.a>
                  </div>
                </motion.div>
              </motion.div>

              {/* Mapa de Google Maps - Ocupa todo el ancho */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                viewport={{ once: true }}
                className='bg-color-bg-secondary rounded-2xl shadow-lg overflow-hidden border border-neutral-500 lg:col-span-2'
              >
                <div className='relative'>
                  <iframe
                    className='w-full h-64 md:h-80 lg:h-96'
                    src={`${company.googlemaps}`}
                    width='100%'
                    height='256'
                    loading='lazy'
                    referrerPolicy='no-referrer-when-downgrade'
                  ></iframe>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default ContactoPage;
