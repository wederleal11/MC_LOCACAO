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
    src: "/images/bombas-submersas-mc-locacoes.svg",
    alt: "Bombas submersas para poços comercializadas pela MC Locações e Serviços",
  },
  pocoArtesiano: {
    src: "/images/assistencia-poco-artesiano.svg",
    alt: "Assistência em poço artesiano com forte jato de água e hidrômetro instalado",
  },
  perfuracao: {
    src: "/images/perfuracao-poco-artesiano.svg",
    alt: "Equipe realizando a perfuração de um poço artesiano com equipamento pesado",
  },
  bombeamentoSolar: {
    src: "/images/painel-solar-bombeamento-agua.svg",
    alt: "Painéis solares no campo bombeando água a partir de um poço",
  },
} as const;

export type ImageAsset = { src: string; alt: string };
