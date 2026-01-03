'use client';

import useEmblaCarousel from 'embla-carousel-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { company, API_BASE_URL, TENANT } from '@/app/constants/constants';
import AutoScroll from 'embla-carousel-auto-scroll';
import { get0kmHeaders } from '@/app/admin/0km/utils/api';

interface Version {
  id: string;
  model0kmId: string;
  name: string;
  year: number;
  description?: string;
  listPrice: number;
  promotionalPrice?: number;
  currency: string;
  technicalSheetUrl?: string;
  images: Array<{
    id: string;
    imageUrl: string;
    thumbnailUrl: string;
    order: number;
  }>;
  active: boolean;
  featured: boolean;
}

interface VersionsCarouselProps {
  title: string;
  modelId: string;
  brandSlug: string;
  modelSlug: string;
}

const normalizeToSlug = (name: string) => {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+|-+$/g, '');
};

const VersionsCarousel = ({
  title,
  modelId,
  brandSlug,
  modelSlug,
}: VersionsCarouselProps) => {
  const [emblaRef] = useEmblaCarousel({ dragFree: true, loop: true }, [
    AutoScroll({
      speed: 1,
      stopOnInteraction: false,
      startDelay: 0,
      stopOnFocusIn: false,
    }),
  ]);
  const [clicked, setClicked] = useState(false);
  const [versions, setVersions] = useState<Version[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVersions = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/0km/versions?model0kmId=${modelId}&active=true`,
          {
            headers: get0kmHeaders(false),
          }
        );

        if (!response.ok) {
          throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data: Version[] = await response.json();
        setVersions(data || []);
      } catch (err) {
        console.error('Error al obtener versiones:', err);
        setError('No se pudieron cargar las versiones');
      } finally {
        setLoading(false);
      }
    };

    if (modelId) {
      fetchVersions();
    }
  }, [modelId]);

  if (loading) {
    return (
      <section className='flex justify-center w-full'>
        <div className='max-w-7xl w-full mx-4 sm:mx-6 md:mx-8 lg:mx-10 overflow-hidden'>
          <div className='flex items-center mb-4 md:mb-6 lg:mb-8'>
            <div className='h-10 w-1 bg-color-primary mr-4'></div>
            <h3 className='text-2xl sm:text-3xl text-color-title-light tracking-wide'>
              {title}
            </h3>
          </div>
          <div className='flex justify-center py-8'>
            <div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-color-primary'></div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className='flex justify-center w-full'>
        <div className='max-w-7xl w-full mx-4 sm:mx-6 md:mx-8 lg:mx-10 overflow-hidden'>
          <div className='flex items-center mb-4 md:mb-6 lg:mb-8'>
            <div className='h-10 w-1 bg-color-primary mr-4'></div>
            <h3 className='text-2xl sm:text-3xl text-color-title-light tracking-wide'>
              {title}
            </h3>
          </div>
          <div className='text-center py-8 text-red-500'>{error}</div>
        </div>
      </section>
    );
  }

  if (versions.length === 0) {
    return null; // No mostrar nada si no hay versiones
  }

  return (
    <section className='flex justify-center w-full'>
      <div className='max-w-7xl w-full mx-4 sm:mx-6 md:mx-8 lg:mx-10 overflow-hidden'>
        <div className='flex items-center mb-4 md:mb-6 lg:mb-8'>
          <div className='h-10 w-1 bg-color-primary mr-4'></div>
          <h3 className='text-2xl sm:text-3xl text-color-title-light tracking-wide'>
            {title}
          </h3>
        </div>

        <div
          onMouseUp={() => setClicked(false)}
          onMouseDown={() => setClicked(true)}
          ref={emblaRef}
          className={`${
            clicked ? 'cursor-grabbing' : 'cursor-grab'
          } select-none`}
        >
          <div className='flex'>
            {versions.map((version) => {
              const versionSlug = normalizeToSlug(version.name);
              return (
                <Link
                  href={`/0km/${brandSlug}/${modelSlug}/${versionSlug}`}
                  className='w-full relative overflow-hidden flex-[0_0_75%] min-[500px]:flex-[0_0_55%] sm:flex-[0_0_40%] lg:flex-[0_0_30%] xl:flex-[0_0_26%] ml-6 sm:ml-7 md:ml-8'
                  key={version.id}
                >
                  {/* Card container con borde que se ilumina */}
                  <div className='relative overflow-hidden group-hover:border-color-primary transition-all duration-500 h-full shadow-[0_8px_30px_-15px_rgba(0,0,0,0.7)] group-hover:shadow-[0_8px_30px_-10px_rgba(233,0,2,0.2)] select-none'>
                    {!version.active && (
                      <div className='absolute top-0 left-0 w-full h-full bg-black/70 flex items-center justify-center z-20'>
                        <span className='bg-red-500 text-white text-sm font-medium px-3 py-1.5 rounded'>
                          Pausado
                        </span>
                      </div>
                    )}

                    {/* Contenedor de la imagen */}
                    <div className='relative overflow-hidden aspect-[4/3] rounded-xl group border border-neutral-600'>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className='w-full h-full '
                      >
                        <Image
                          priority
                          width={600}
                          height={600}
                          className='object-contain w-full h-full transition-transform duration-700 select-none pointer-events-none'
                          style={{
                            objectPosition: `center ${company.objectCover}`,
                          }}
                          src={
                            version.images &&
                            version.images.length > 0 &&
                            version.images[0]?.thumbnailUrl
                              ? version.images[0].thumbnailUrl
                              : version.images[0]?.imageUrl
                              ? version.images[0].imageUrl
                              : '/assets/placeholder.webp'
                          }
                          alt={`${version.name}`}
                        />
                      </motion.div>

                      {/* Overlay con "Ver más" al hacer hover */}
                      <div className='absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                      <div className='absolute inset-0 opacity-0 group-hover:opacity-100 flex items-center justify-center'>
                        <div className='flex flex-col items-center gap-2 text-white'>
                          <div className='w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center border border-white/30 [backdrop-filter:blur(4px)]'>
                            <svg
                              xmlns='http://www.w3.org/2000/svg'
                              className='w-6 h-6'
                              fill='none'
                              viewBox='0 0 24 24'
                              stroke='currentColor'
                            >
                              <path
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                strokeWidth={2}
                                d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
                              />
                              <path
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                strokeWidth={2}
                                d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
                              />
                            </svg>
                          </div>
                          <span className='text-sm font-medium tracking-wide'>
                            Ver más
                          </span>
                        </div>
                      </div>

                      {/* Badge destacado */}
                      {version.featured && (
                        <div className='absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold z-10'>
                          Destacado
                        </div>
                      )}
                    </div>

                    {/* Información de la versión */}
                    <div className='relative group'>
                      {/* Gradiente base */}
                      <div className='absolute inset-0 bg-gradient-to-b from-transparent to-color-primary/20 rounded-lg'></div>
                      {/* Gradiente hover */}
                      <div className='absolute inset-0 bg-gradient-to-b from-transparent to-color-primary/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out'></div>
                      {/* Contenido */}
                      <div className='relative z-10 p-4'>
                        <h3
                          className={`${
                            company.dark
                              ? 'group-hover:text-color-title-light'
                              : 'group-hover:text-color-title-light'
                          } text-color-title-light text-lg md:text-xl font-semibold tracking-tight truncate md:mb-1 transition-colors duration-300`}
                        >
                          {version.name}
                        </h3>

                        {/* Precio */}
                        <div
                          className={`${
                            company.price ? '' : 'hidden'
                          } text-color-title-light text-lg md:text-xl font-semibold tracking-tight truncate md:mb-1 transition-colors duration-300`}
                        >
                          {version.promotionalPrice ? (
                            <>
                              <span className='line-through text-color-text-light text-sm mr-2'>
                                {version.currency === 'ARS' ? '$' : 'US$'}
                                {version.listPrice.toLocaleString(
                                  version.currency === 'ARS' ? 'es-AR' : 'en-US'
                                )}
                              </span>
                              <span>
                                {version.currency === 'ARS' ? '$' : 'US$'}
                                {version.promotionalPrice.toLocaleString(
                                  version.currency === 'ARS' ? 'es-AR' : 'en-US'
                                )}
                              </span>
                            </>
                          ) : version.listPrice && version.listPrice > 0 ? (
                            <>
                              {version.currency === 'ARS' ? '$' : 'US$'}
                              {version.listPrice.toLocaleString(
                                version.currency === 'ARS' ? 'es-AR' : 'en-US'
                              )}
                            </>
                          ) : (
                            'Consultar precio'
                          )}
                        </div>

                        {/* Diseño minimalista con separadores tipo | */}
                        <div className='flex flex-wrap items-center text-color-text-light font-medium'>
                          <span>{version.year}</span>
                        </div>

                        <div className='md:mt-1'>
                          <span
                            className={`${
                              company.dark
                                ? 'text-color-title-light'
                                : 'text-color-title-light'
                            } inline-flex items-center  transition-colors font-semibold`}
                          >
                            Ver más
                            <span className='inline-block transform translate-x-0 group-hover:translate-x-1 transition-transform duration-300 ml-1'>
                              →
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VersionsCarousel;

