export const company = {
  dark: false,
  darkmode: true,
  shortAdress: true,
  favicon: false,
  price: true,
  objectCover: '50%',
  id: 'picarsautomotores',
  name: 'Picars Automotores',
  adress: 'Hipólito Yrigoyen 20423',
  city: 'Glew',
  email: 'picars@live.com.ar',
  instagram: 'picarsautomotores',
  facebook: 'https://www.facebook.com/picarsautomotores',
  tiktok: 'picarsautomotores',
  whatsapp: ['1133535512'],
  googlemapsLink: 'https://maps.app.goo.gl/hMfNyc4PEgy4nQ5A8',
  googlemaps:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3272.919632459554!2d-58.38999429288253!3d-34.88336437722678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcd543eb231279%3A0x57cd3b667149dcab!2sPicars%20Automotores!5e0!3m2!1sen!2sar!4v1757720744592!5m2!1sen!2sar',
  openDays: [
    'Lunes a Viernes 09:00 a 18:00hs',
    'Viernes 09:00 a 15:00hs',
    // { day: 'Domingo', hours: ['09:00 a 13:00hs'] },
  ],
  footer:
    'Compra y Venta de Autos: Vehículos seleccionados, atención personalizada.',
};

export const API_BASE_URL = 'https://dealership.agenciagrvity.com';
export const TENANT = 'picars';

export const metadataCompany = {
  metadataBase: 'https://picarsautomotores.com.ar/',
  title: 'Picars Automotores - Compra y Venta de Autos',
  description:
    'Compra y Venta de Autos: Vehículos seleccionados, atención personalizada.',
};

// Cambie el archivo data.json, necesito que actualices la informacion de catalogo.json. Las images tomalas de images de data.json, la descripcion tomala de caption de data.json, pero necesito que el texto este parseado, que no este todo junto sin espacios y saltos de linea. En name pone la marca y el modelo del vehiculo en title case, marca, marcaId todo esto acorde a la informacion de caption. Si en caption no se dice kilometraje o precio pone 999999, categoria estimala para el vehiculo (categorias tipicas de vehiculos en argentina. como utilitario, deportivo, suv, hatchback, etc). Transmision, motor, combustible y puertas estimalas acorde al vehiculo. La cantidad de vehiculos tiene que ser la de data.json, si en catalogo.json hay otros vehiculos removelos, los vehiclos de catalogo json tienen que ser los mismos que en data.json. No hagas un script, simplemente actualizalo con ia.

export const preguntas = [
  {
    id: 'preg-1',
    question: '¿Aceptan mi vehículo usado como parte de pago?',
    answer:
      'Sí, aceptamos tu vehículo usado como parte de pago. Realizamos una evaluación profesional para determinar su valor y te ofrecemos las mejores condiciones para el canje. Contactanos para coordinar una inspección.',
  },
  {
    id: 'preg-2',
    question: '¿Qué documentación necesito para comprar un vehículo?',
    answer:
      'Para comprar un vehículo necesitás DNI, comprobante de ingresos y si optás por financiamiento, documentación adicional según el plan elegido. Nuestro equipo te asesora sobre todos los requisitos necesarios.',
  },
  {
    id: 'preg-3',
    question: '¿Se encargan de los trámites de transferencia?',
    answer:
      'Sí, nos encargamos de gestionar todos los trámites de transferencia del vehículo. Te acompañamos en todo el proceso y te informamos sobre el estado de la documentación para que estés tranquilo durante la compra.',
  },
  {
    id: 'preg-4',
    question: '¿Ofrecen planes de financiamiento?',
    answer:
      'Sí, trabajamos con diferentes entidades financieras y ofrecemos planes de financiamiento adaptados a tus posibilidades. Podés consultar las opciones disponibles y elegir el plan que mejor se ajuste a tu situación económica.',
  },
  {
    id: 'preg-5',
    question: '¿Realizan inspección técnica de los vehículos usados?',
    answer:
      'Todos nuestros vehículos usados pasan por una inspección técnica completa que incluye revisión mecánica, de carrocería y documentación. Te proporcionamos un informe detallado del estado del vehículo antes de la compra.',
  },
];

export const navigation = [
  {
    id: '0',
    title: 'Inicio',
    url: '/',
  },
  {
    id: '1',
    title: 'Catálogo',
    url: '/catalogo',
    subpages: [
      {
        id: '1-1',
        title: 'Usados',
        url: '/catalogo?condition=usado',
      },
      {
        id: '1-2',
        title: '0km',
        url: '/catalogo?condition=nuevo',
      },
      {
        id: '1-3',
        title: 'Plan de Ahorro',
        url: '/catalogo/plan-de-ahorro',
      },
    ],
  },
  {
    id: '2',
    title: 'Financiación',
    url: '/financiacion',
  },
  {
    id: '3',
    title: 'Nosotros',
    url: '/nosotros',
  },
  {
    id: '4',
    title: 'Contacto',
    url: '/contacto',
    button: true,
  },
];
