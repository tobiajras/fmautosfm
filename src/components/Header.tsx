'use client';

import { navigation, company } from '@/app/constants/constants';
import { useNavbarStore } from '@/store/navbarStore';
import { usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useState, Suspense } from 'react';

import HamburguerIcon from './icons/HamburguerIcon';
import CloseIcon from './icons/CloseIcon';

const HeaderContent = () => {
  const { isMenuOpen, setIsMenuOpen } = useNavbarStore();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);

  return (
    <header
      className={`sticky top-0 left-0 z-30 flex justify-center h-24 ${
        company.darkmode
          ? 'bg-color-bg-secondary-dark'
          : company.dark
          ? 'bg-color-bg-primary shadow-md'
          : 'bg-color-bg-secondary-dark'
      } `}
    >
      <section className='flex justify-between items-center gap-3 md:gap-8 lg:gap-20 py-5 max-w-7xl w-full mx-4 sm:mx-6 md:mx-8 lg:mx-10'>
        <article className='flex w-full'>
          <Link
            className='flex items-center gap-3 md:gap-4 hover:opacity-80 transition-opacity'
            href='/'
            onClick={() => setIsMenuOpen(false)}
          >
            {company.favicon ? (
              <>
                <Image
                  priority
                  className='w-[65px] h-[65px] sm:w-[70px] sm:h-[70px] lg:w-[75px] lg:h-[75px] object-contain'
                  // className={`w-[65px] h-[65px] sm:w-[70px] sm:h-[70px] lg:w-[75px] lg:h-[75px] ring-[1.5px] ${
                  //   company.darkmode
                  //     ? 'ring-color-bg-primary'
                  //     : company.dark
                  //     ? 'ring-color-bg-secondary'
                  //     : 'ring-color-bg-primary'
                  // }  rounded-full`}
                  src='/assets/company/favicon.webp'
                  alt={`${company.name} favicon`}
                  width={64}
                  height={64}
                />
                <div className='h-12 w-44 sm:w-48 md:w-56'>
                  <Image
                    priority
                    className='h-full w-full object-contain object-left'
                    src='/assets/company/logo.webp'
                    alt={`${company.name} logo`}
                    width={116}
                    height={56}
                  />
                </div>
              </>
            ) : (
              <div className='h-14 md:h-16 w-56 sm:w-64 lg:w-72'>
                <Image
                  priority
                  className='h-full w-full object-contain object-left'
                  src='/assets/company/logo.webp'
                  alt={`${company.name} logo`}
                  width={116}
                  height={56}
                />
              </div>
            )}
          </Link>
        </article>
        <nav className='hidden md:block'>
          <ul className='flex items-center gap-8 lg:gap-12'>
            {navigation.map((nav) => {
              // Verificar si alguna subpágina está activa basándose en la URL y query params
              const isSubpageActive = nav.subpages?.some((sub) => {
                if (sub.url.includes('?')) {
                  // Si la subpágina tiene query params, verificar pathname y params
                  const [subPath, subQuery] = sub.url.split('?');
                  if (pathname === subPath) {
                    const subParams = new URLSearchParams(subQuery);
                    const conditionParam = subParams.get('condition');
                    return conditionParam === searchParams.get('condition');
                  }
                }
                return pathname === sub.url;
              });
              const isActive = pathname === nav.url || isSubpageActive;
              const hasSubpages = nav.subpages && nav.subpages.length > 0;
              return (
                <li 
                  key={nav.id} 
                  className='relative'
                  onMouseEnter={() => {
                    if (hasSubpages) {
                      if (hoverTimeout) {
                        clearTimeout(hoverTimeout);
                        setHoverTimeout(null);
                      }
                      setHoveredNav(nav.id);
                    }
                  }}
                  onMouseLeave={() => {
                    if (hasSubpages) {
                      const timeout = setTimeout(() => {
                        setHoveredNav(null);
                      }, 200);
                      setHoverTimeout(timeout);
                    }
                  }}
                >
                  <Link
                    className={`${
                      company.darkmode
                        ? `text-color-text-light hover:text-color-title-light ${
                            isActive && 'text-color-title-light'
                          }`
                        : `text-color-text hover:text-color-title ${
                            isActive && 'text-color-title'
                          }`
                    } font-medium uppercase transition-all duration-300 flex items-center gap-1`}
                    href={nav.url}
                  >
                    {nav.title}
                    {hasSubpages && (
                      <svg
                        className={`w-4 h-4 transition-transform duration-300 ${
                          hoveredNav === nav.id ? 'rotate-180' : ''
                        }`}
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
                    )}
                  </Link>
                  {isActive && (
                    <span
                      className={`absolute -bottom-2 left-0 w-full scale-x-110 h-0.5 ${
                        company.dark
                          ? 'bg-color-primary-dark'
                          : 'bg-color-primary'
                      } transition-all duration-300`}
                    ></span>
                  )}
                  {hasSubpages && hoveredNav === nav.id && (
                    <>
                      {/* Puente invisible para facilitar el movimiento del mouse */}
                      <div
                        className='absolute top-full left-0 w-full h-2'
                        onMouseEnter={() => {
                          if (hoverTimeout) {
                            clearTimeout(hoverTimeout);
                            setHoverTimeout(null);
                          }
                          setHoveredNav(nav.id);
                        }}
                      />
                      <div
                        className={`absolute top-full left-0 mt-2 w-48 rounded-lg shadow-lg py-2 ${
                          company.darkmode
                            ? 'bg-color-bg-secondary-dark border border-neutral-700/50'
                            : 'bg-color-bg-primary border border-neutral-300'
                        } z-50`}
                        onMouseEnter={() => {
                          if (hoverTimeout) {
                            clearTimeout(hoverTimeout);
                            setHoverTimeout(null);
                          }
                          setHoveredNav(nav.id);
                        }}
                        onMouseLeave={() => {
                          const timeout = setTimeout(() => {
                            setHoveredNav(null);
                          }, 200);
                          setHoverTimeout(timeout);
                        }}
                      >
                      {nav.subpages.map((subpage) => {
                        // Verificar si la subpágina está activa
                        let isSubActive = false;
                        if (subpage.url.includes('?')) {
                          // Si tiene query params, verificar pathname y params
                          const [subPath, subQuery] = subpage.url.split('?');
                          if (pathname === subPath) {
                            const subParams = new URLSearchParams(subQuery);
                            const conditionParam = subParams.get('condition');
                            isSubActive = conditionParam === searchParams.get('condition');
                          }
                        } else {
                          isSubActive = pathname === subpage.url;
                        }
                        return (
                          <Link
                            key={subpage.id}
                            href={subpage.url}
                            className={`block px-4 py-2 text-sm uppercase transition-colors ${
                              company.darkmode
                                ? `${
                                    isSubActive
                                      ? 'text-color-title-light bg-white/5'
                                      : 'text-color-text-light hover:text-color-title-light hover:bg-white/5'
                                  }`
                                : `${
                                    isSubActive
                                      ? 'text-color-title bg-neutral-100'
                                      : 'text-color-text hover:text-color-title hover:bg-neutral-50'
                                  }`
                            }`}
                          >
                            {subpage.title}
                          </Link>
                        );
                      })}
                      </div>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <article className='md:hidden flex justify-end items-center gap-2 sm:gap-3 lg:gap-5'>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`${
              company.darkmode
                ? 'text-color-text-light hover:text-color-title-light'
                : 'text-color-text hover:text-color-title'
            } transition-all`}
          >
            {isMenuOpen ? (
              <CloseIcon className='w-9 h-9' />
            ) : (
              <HamburguerIcon className='w-9 h-9' />
            )}
          </button>
        </article>
        <div className='md:hidden overflow-hidden absolute top-24 right-0 h-svh w-full pointer-events-none'>
          <nav
            className={`${
              isMenuOpen ? 'right-0' : '-right-full'
            } absolute top-0 h-full w-1/2 ${
              company.darkmode
                ? 'bg-color-bg-secondary-dark'
                : 'bg-color-bg-primary'
            }  transition-all duration-300 pointer-events-auto`}
          >
            <ul className='flex flex-col gap-2 p-5'>
              {navigation.map((nav) => {
                // Verificar si alguna subpágina está activa basándose en la URL y query params
                const isSubpageActive = nav.subpages?.some((sub) => {
                  if (sub.url.includes('?')) {
                    // Si la subpágina tiene query params, verificar pathname y params
                    const [subPath, subQuery] = sub.url.split('?');
                    if (pathname === subPath) {
                      const subParams = new URLSearchParams(subQuery);
                      const conditionParam = subParams.get('condition');
                      return conditionParam === searchParams.get('condition');
                    }
                  }
                  return pathname === sub.url;
                });
                const isActive = pathname === nav.url || isSubpageActive;
                const hasSubpages = nav.subpages && nav.subpages.length > 0;
                return (
                  <li key={nav.id} className='relative'>
                    <Link
                      className={`${
                        company.darkmode
                          ? 'text-color-text-light hover:text-color-title-light'
                          : 'text-color-text font-medium hover:text-color-title'
                      } text-lg uppercase transition-colors block py-2`}
                      href={nav.url}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {nav.title}
                      {isActive && (
                        <span className='absolute left-0 -bottom-1 w-8 h-0.5 bg-color-primary'></span>
                      )}
                    </Link>
                    {hasSubpages && (
                      <ul className='ml-4 mt-2 space-y-1'>
                        {nav.subpages.map((subpage) => {
                          const isSubActive = pathname === subpage.url;
                          return (
                            <li key={subpage.id}>
                              <Link
                                href={subpage.url}
                                className={`block py-1 text-sm uppercase transition-colors ${
                                  company.darkmode
                                    ? `${
                                        isSubActive
                                          ? 'text-color-title-light'
                                          : 'text-color-text-light/80 hover:text-color-title-light'
                                      }`
                                    : `${
                                        isSubActive
                                          ? 'text-color-title'
                                          : 'text-color-text/80 hover:text-color-title'
                                      }`
                                }`}
                                onClick={() => setIsMenuOpen(false)}
                              >
                                {subpage.title}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
          <div
            onClick={() => setIsMenuOpen(false)}
            className={`${
              isMenuOpen
                ? 'opacity-100 pointer-events-auto'
                : 'opacity-0 pointer-events-none'
            } absolute top-0 left-0 h-full w-full bg-black/50 -z-10 transition-opacity`}
          ></div>
        </div>
      </section>
    </header>
  );
};

const Header = () => {
  return (
    <Suspense fallback={
      <header
        className={`sticky top-0 left-0 z-30 flex justify-center h-24 ${
          company.darkmode
            ? 'bg-color-bg-secondary-dark'
            : company.dark
            ? 'bg-color-bg-primary shadow-md'
            : 'bg-color-bg-secondary-dark'
        } `}
      >
        <section className='flex justify-between items-center gap-3 md:gap-8 lg:gap-20 py-5 max-w-7xl w-full mx-4 sm:mx-6 md:mx-8 lg:mx-10'>
          <div className='flex items-center gap-3 md:gap-4'>
            <div className='h-14 md:h-16 w-56 sm:w-64 lg:w-72 bg-neutral-700 animate-pulse rounded'></div>
          </div>
        </section>
      </header>
    }>
      <HeaderContent />
    </Suspense>
  );
};

export default Header;
