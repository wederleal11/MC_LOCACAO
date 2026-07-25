import type { GalleryImage } from "@/types";
import { images } from "./images";

/**
 * Galeria de serviços da página inicial.
 * Substitua os arquivos em /public/images pelas fotografias reais
 * (mantendo os nomes) para atualizar as imagens aqui automaticamente.
 */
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
    src: images.hero.src,
    alt: images.hero.alt,
    caption: "Perfuração em propriedades rurais",
  },
  {
    src: images.perfuracao.src,
    alt: "Equipamentos e instalações para captação de água",
    caption: "Equipamentos e instalações",
  },
];
