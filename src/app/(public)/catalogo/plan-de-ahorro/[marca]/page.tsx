'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { company } from '@/app/constants/constants';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PlanDeAhorroMarcaPage = () => {
  const params = useParams();
  const marca = params.marca as string;
  const [loading, setLoading] = useState(true);

  // Mapeo de marcas para normalizar nombres
  const marcaMap: { [key: string]: string } = {
    fiat: 'Fiat',
    peugeot: 'Peugeot',
    rombo: 'Renault', // Plan Rombo es de Renault
  };

  // Obtener el nombre normalizado de la marca
  const marcaNormalizada = marcaMap[marca.toLowerCase()] || marca;

  // Datos de vehículos con plan por marca
  const getVehiculosConPlan = (marcaParam: string) => {
    const marcaLower = marcaParam.toLowerCase();

    if (marcaLower === 'fiat') {
      return [
        {
          id: 'fiat-mobi-trekking',
          model: 'Mobi Trekking',
          image: '/assets/planes/fiat/stock/fiat-1.webp',
        },
        {
          id: 'fiat-argo-drive',
          model: 'Argo Drive',
          image: '/assets/planes/fiat/stock/fiat-2.webp',
        },
        {
          id: 'fiat-cronos-drive',
          model: 'Cronos Drive',
          image: '/assets/planes/fiat/stock/fiat-3.webp',
        },
        {
          id: 'fiat-pulse-drive',
          model: 'Pulse Drive',
          image: '/assets/planes/fiat/stock/fiat-4.webp',
        },
        {
          id: 'fiat-fastback',
          model: 'Fastback',
          image: '/assets/planes/fiat/stock/fiat-5.webp',
        },
        {
          id: 'fiat-fiorino-endurance',
          model: 'Fiorino Endurance',
          image: '/assets/planes/fiat/stock/fiat-6.webp',
        },
        {
          id: 'fiat-strada-freedom-cd',
          model: 'Strada Freedom CD',
          image: '/assets/planes/fiat/stock/fiat-7.webp',
        },
        {
          id: 'fiat-toro-freedom',
          model: 'Toro Freedom',
          image: '/assets/planes/fiat/stock/fiat-8.webp',
        },
        {
          id: 'fiat-titano-endurance',
          model: 'Titano Endurance',
          image: '/assets/planes/fiat/stock/fiat-9.webp',
        },
      ];
    } else if (marcaLower === 'peugeot') {
      return [
        {
          id: 'peugeot-208',
          model: '208',
          image: '/assets/planes/peugeot/stock/peugeot-1.webp',
        },
        {
          id: 'peugeot-2008',
          model: '2008',
          image: '/assets/planes/peugeot/stock/peugeot-2.webp',
        },
        {
          id: 'peugeot-3008',
          model: '3008',
          image: '/assets/planes/peugeot/stock/peugeot-3.webp',
        },
        {
          id: 'peugeot-408',
          model: '408',
          image: '/assets/planes/peugeot/stock/peugeot-4.webp',
        },
        {
          id: 'peugeot-5008',
          model: '5008',
          image: '/assets/planes/peugeot/stock/peugeot-5.webp',
        },
        {
          id: 'peugeot-partner-confort',
          model: 'Partner Confort',
          image: '/assets/planes/peugeot/stock/peugeot-6.webp',
        },
        {
          id: 'peugeot-expert',
          model: 'Expert',
          image: '/assets/planes/peugeot/stock/peugeot-7.webp',
        },
        {
          id: 'peugeot-boxer',
          model: 'Boxer',
          image: '/assets/planes/peugeot/stock/peugeot-8.webp',
        },
      ];
    } else if (marcaLower === 'rombo') {
      return [
        {
          id: 'renault-kwid',
          model: 'Kwid',
          image: '/assets/planes/rombo/stock/rombo-1.webp',
        },
        {
          id: 'renault-kardian-1',
          model: 'Kardian',
          image: '/assets/planes/rombo/stock/rombo-2.webp',
        },
        {
          id: 'renault-duster',
          model: 'Duster',
          image: '/assets/planes/rombo/stock/rombo-4.webp',
        },
        {
          id: 'renault-arkana',
          model: 'Arkana',
          image: '/assets/planes/rombo/stock/rombo-5.webp',
        },
        {
          id: 'renault-kangoo-stepway',
          model: 'Kangoo Stepway',
          image: '/assets/planes/rombo/stock/rombo-6.webp',
        },
        {
          id: 'renault-kangoo-express',
          model: 'Kangoo Express',
          image: '/assets/planes/rombo/stock/rombo-7.webp',
        },
        {
          id: 'renault-oroch',
          model: 'Oroch',
          image: '/assets/planes/rombo/stock/rombo-8.webp',
        },
        {
          id: 'renault-master',
          model: 'Master',
          image: '/assets/planes/rombo/stock/rombo-9.webp',
        },
      ];
    }
    return [];
  };

  // Estado de vehículos con plan
  const [vehiculosConPlan, setVehiculosConPlan] = useState<
    Array<{
      id: string;
      model: string;
      image: string;
    }>
  >([]);

  // Cargar vehículos al cambiar la marca
  useEffect(() => {
    if (marca) {
      setLoading(true);
      const vehiculos = getVehiculosConPlan(marca);
      setVehiculosConPlan(vehiculos);
      setLoading(false);
    }
  }, [marca]);

  // Abrir WhatsApp con mensaje
  const handleConsultar = (modelo: string) => {
    const mensaje = `Hola! Quiero consultar por el plan ${modelo} 0km`;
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
              src='/assets/planes/planes-banner.webp'
              alt={`Plan de Ahorro ${marcaNormalizada} de ${company.name}`}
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
              Plan de Ahorro {marcaNormalizada}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='text-xl md:text-2xl text-white/90 font-medium leading-relaxed'
            >
              Vehículos disponibles con plan de ahorro
            </motion.p>
          </div>
        </section>

        {/* Sección de Vehículos */}
        <section className='mt-8 mb-16 md:mt-12 md:mb-24 py-12 md:py-16'>
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            {loading && vehiculosConPlan.length === 0 ? (
              <div className='flex justify-center items-center min-h-[600px]'>
                <div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-color-primary'></div>
              </div>
            ) : vehiculosConPlan.length > 0 ? (
              <>
                <AnimatePresence mode='wait'>
                  <motion.div
                    key={marca}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12 mt-10 min-h-[600px] place-content-start'
                  >
                    {vehiculosConPlan.map((vehiculo) => (
                      <motion.div
                        key={vehiculo.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={() => handleConsultar(vehiculo.model)}
                        className='w-full flex flex-col items-center cursor-pointer group'
                      >
                        {/* Imagen del vehículo sin fondo */}
                        <div className='relative w-full h-48 md:h-56 lg:h-64 mb-6 flex items-center justify-center group-hover:opacity-80 transition-opacity duration-300'>
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className='w-full h-full flex items-center justify-center'
                          >
                            <Image
                              priority
                              width={400}
                              height={300}
                              className='object-contain w-full h-full'
                              src={vehiculo.image}
                              alt={`${vehiculo.model || 'Vehículo'}`}
                            />
                          </motion.div>
                        </div>

                        {/* Nombre del modelo */}
                        <h3 className='text-center text-lg md:text-xl font-semibold text-color-title-light mb-6 uppercase tracking-tight group-hover:text-color-primary transition-colors duration-300'>
                          {vehiculo.model || 'Sin título'}
                        </h3>

                        {/* Botón blanco para consultar */}
                        <button className='w-full bg-white border-2 border-white text-gray-900 font-semibold py-3 px-6 rounded-md hover:bg-white/80 transition-all duration-300 uppercase tracking-wide text-sm md:text-base'>
                          Consultar
                        </button>
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </>
            ) : (
              <div className='flex flex-col items-center min-h-[600px] my-8 md:my-16'>
                <div className='col-span-2 md:col-span-3 lg:col-span-4 text-center text-lg text-color-text-light'>
                  No hay vehículos disponibles con plan de ahorro para{' '}
                  <span className='text-color-title-light font-semibold'>
                    {marcaNormalizada}
                  </span>
                  .
                </div>
                <Link
                  className='mt-5 border-2 border-transparent bg-color-primary hover:bg-color-primary/80 transition-colors px-4 md:px-6 py-3 text-color-title font-semibold rounded'
                  href='/catalogo/plan-de-ahorro'
                >
                  Volver a planes de ahorro
                </Link>
              </div>
            )}
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default PlanDeAhorroMarcaPage;
