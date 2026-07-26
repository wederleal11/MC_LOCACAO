import type { GalleryImage } from "@/types";
import { images } from "./images";

export const galleryImages: GalleryImage[] = [
  {
    src: images.perfuracao.src,
    alt: images.perfuracao.alt,
    caption: "Perfuração de poços artesianos",
  },
  {
    src: images.pocoArtesiano.src,
    alt: images.pocoArtesiano.alt,
    caption: "Assistência em poços artesianos",
  },
  {
    src: images.bombasSubmersas.src,
    alt: images.bombasSubmersas.alt,
    caption: "Venda de bombas submersas",
  },
  {
    src: images.bombeamentoSolar.src,
    alt: images.bombeamentoSolar.alt,
    caption: "Bombeamento com energia solar",
  },
  {
    src: images.perfuracaoRural.src,
    alt: images.perfuracaoRural.alt,
    caption: "Perfuração em propriedades rurais",
  },
  {
    src: images.equipamentos.src,
    alt: images.equipamentos.alt,
    caption: "Equipamentos e instalações",
  },
];
