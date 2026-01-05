'use client';

import HeroHome from '@/components/HeroHome';
import Gallery from '@/components/Gallery';
import PreguntasHome from '@/components/PreguntasHome';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Proceso from '@/components/Proceso';
import BrandsSection from '@/components/BrandsSection';

export default function Home() {
  return (
    <>
      <Header />
      <main className='flex flex-col w-full'>
        <HeroHome />
        <BrandsSection />
        <Proceso />
        <Gallery />
        <PreguntasHome />
      </main>
      <Footer />
    </>
  );
}
