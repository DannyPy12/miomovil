export type KitType = {
  id: number;
  title: string;
  brand: string;
  features: string[];
  img: string;
};

export const kits: KitType[] = [
  {
    id: 1,
    title: "Kit de 4 Cámaras (2 MP)",
    brand: "Hikvision",
    features: [
      "DVR de 4 canales",
      "Cámaras ColorVu con audio o blanco/negro",
      "Resolución 2 MP (Full HD), opción a 5 MP u 8 MP",
      "Disco duro 500 GB o 1 TB (a elección)",
      "Instalación profesional incluida",
    ],
    img: "https://resources.claroshop.com/medios-plazavip/mkt/649e399acc8d0_1jpg.jpg",
  },
  {
    id: 2,
    title: "Kit de 8 Cámaras (2 MP)",
    brand: "Hilook",
    features: [
      "DVR de 8 canales",
      "Cámaras HD o ColorVu con audio",
      "Resolución 2 MP, cotizable en 4K",
      "Disco duro 1 TB incluido",
      "Instalación completa en sitio",
    ],
    img: "https://http2.mlstatic.com/D_NQ_NP_985775-MLU75132579103_032024-O.webp",
  },
  {
    id: 3,
    title: "Kit de 16 Cámaras (2 MP)",
    brand: "Epcom",
    features: [
      "DVR de 16 canales profesional",
      "Cámaras Full HD con visión nocturna",
      "Resolución 2 MP o superior según necesidad",
      "Disco duro 1 TB o más",
      "Instalación y configuración completa",
    ],
    img: "https://http2.mlstatic.com/D_NQ_NP_715460-MLU73179302339_112023-O.webp",
  },
];
