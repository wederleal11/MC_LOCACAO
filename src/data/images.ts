/**
 * Registro central de imagens do site.
 *
 * COMO TROCAR AS IMAGENS:
 * 1. Coloque a foto real em /public/images com o mesmo nome de arquivo
 *    (de preferência em .webp para melhor performance).
 * 2. Atualize aqui a extensão, se necessário (ex.: .svg -> .webp).
 * Nenhum outro arquivo precisa ser alterado.
 *
 * Os arquivos .svg atuais são PLACEHOLDERS institucionais até que as
 * fotografias definitivas sejam adicionadas.
 */
export const images = {
  hero: {
    src: "/images/hero-perfuracao-fazenda.webp",
    alt: "Perfuração de poço artesiano com perfuratriz e caminhões em uma fazenda ao entardecer",
  },
  bombasSubmersas: {
    src: "/images/bombas-submersas-mc-locacoes.webp",
    alt: "Bombas submersas para poços comercializadas pela MC Locações e Serviços",
  },
  pocoArtesiano: {
    src: "/images/assistencia-poco-artesiano.webp",
    alt: "Técnicos realizando assistência em poço artesiano no campo",
  },
  perfuracao: {
    src: "/images/perfuracao-poco-artesiano.webp",
    alt: "Equipe realizando a perfuração de um poço artesiano com equipamento pesado",
  },
  bombeamentoSolar: {
    src: "/images/painel-solar-bombeamento-agua.webp",
    alt: "Sistema de bombeamento solar com painéis solares e água jorrando para reservatório",
  },
  equipamentos: {
    src: "/images/equipamentos-instalacoes.webp",
    alt: "Técnicos instalando equipamentos de bombeamento em propriedade rural",
  },
  perfuracaoRural: {
    src: "/images/perfuracao-propriedades-rurais.webp",
    alt: "Perfuração de poço artesiano em propriedade rural com caminhão perfuratriz",
  },
} as const;

export type ImageAsset = { src: string; alt: string };
