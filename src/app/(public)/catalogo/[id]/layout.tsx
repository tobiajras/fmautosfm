import { Metadata } from 'next';
import { metadataCompany } from '@/app/constants/constants';
import catalogo from '@/data/catalogo.json';

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const carData = catalogo.find((car) => car.id === params.id);

  if (!carData) {
    return {
      title: 'Vehículo no encontrado',
      description: 'El vehículo solicitado no existe en nuestro catálogo.',
    };
  }

  const mainImage = carData.images && carData.images.length > 0 
    ? `${metadataCompany.metadataBase}assets/catalogo/${carData.images[0]}`
    : `${metadataCompany.metadataBase}opengraph-image.jpg`;

  const title = `${carData.name} ${carData.ano} - ${metadataCompany.title}`;
  const description = carData.descripcion 
    ? carData.descripcion.substring(0, 160) + '...'
    : `${carData.name} ${carData.ano}. ${carData.marca}. ${carData.categoria}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: mainImage,
          width: 1200,
          height: 630,
          alt: `${carData.name} ${carData.ano}`,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [mainImage],
    },
  };
}

export default function VehicleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

