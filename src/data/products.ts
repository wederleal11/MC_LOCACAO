import type { Product, ProductCategory } from "@/types";
import { images } from "./images";

/**
 * Categorias do catálogo. Para adicionar uma nova categoria, inclua um item
 * aqui e use o mesmo `id` no campo `category` dos produtos.
 */
export const productCategories: ProductCategory[] = [
  { id: "todos", label: "Todos" },
  { id: "bombas-submersas", label: "Bombas submersas" },
  { id: "bombas-pocos", label: "Bombas para poços" },
  { id: "equipamentos", label: "Equipamentos de bombeamento" },
  { id: "hidrometros", label: "Hidrômetros" },
  { id: "controladores", label: "Controladores e componentes" },
  { id: "acessorios", label: "Acessórios para instalação" },
];

/**
 * Itens do catálogo institucional.
 *
 * COMO ADICIONAR UM PRODUTO:
 * Copie um bloco abaixo, defina um `id` único, escolha uma `category` válida
 * (o `id` de uma categoria acima) e ajuste os textos. Não é necessário mexer
 * em nenhum componente — a página e os filtros se atualizam automaticamente.
 *
 * Não há preços, marcas, modelos ou estoque: a indicação correta depende de
 * avaliação técnica.
 */
export const products: Product[] = [
  {
    id: "bomba-submersa-poco",
    name: "Bombas submersas para poços",
    category: "bombas-submersas",
    description:
      "Bombas instaladas dentro do poço para captação e elevação de água a partir de diferentes profundidades.",
    applications: [
      "Poços artesianos e semiartesianos",
      "Propriedades rurais e fazendas",
      "Abastecimento de residências e comércios",
    ],
    image: images.bombasSubmersas.src,
    imageAlt: images.bombasSubmersas.alt,
    whatsapp: "pumps",
  },
  {
    id: "bomba-diferentes-vazoes",
    name: "Soluções para diferentes vazões",
    category: "bombas-submersas",
    description:
      "Opções para diferentes volumes de água por hora, de acordo com a demanda da propriedade e a capacidade do poço.",
    applications: [
      "Irrigação e uso agrícola",
      "Abastecimento de reservatórios",
      "Distribuição para vários pontos de uso",
    ],
    image: images.bombasSubmersas.src,
    imageAlt: images.bombasSubmersas.alt,
    whatsapp: "pumps",
  },
  {
    id: "bombas-pocos-profundos",
    name: "Bombas para poços profundos",
    category: "bombas-pocos",
    description:
      "Conjuntos para elevar água em poços com maior profundidade e distância até o ponto de armazenamento.",
    applications: [
      "Poços profundos em áreas rurais",
      "Recalque a longas distâncias",
      "Sistemas com reservatório elevado",
    ],
    image: images.pocoArtesiano.src,
    imageAlt: images.pocoArtesiano.alt,
    whatsapp: "pumps",
  },
  {
    id: "sistemas-bombeamento",
    name: "Equipamentos de bombeamento",
    category: "equipamentos",
    description:
      "Conjuntos e equipamentos para compor sistemas de captação, elevação e distribuição de água.",
    applications: [
      "Montagem de novos sistemas",
      "Ampliação de instalações existentes",
      "Reposição de equipamentos",
    ],
    image: images.perfuracao.src,
    imageAlt: images.perfuracao.alt,
    whatsapp: "equipment",
  },
  {
    id: "bombeamento-solar",
    name: "Kits de bombeamento solar",
    category: "equipamentos",
    description:
      "Sistemas que utilizam energia solar para alimentar o bombeamento de água, dimensionados conforme a necessidade.",
    applications: [
      "Áreas rurais sem rede elétrica próxima",
      "Redução da dependência da energia elétrica",
      "Abastecimento automatizado de reservatórios",
    ],
    image: images.bombeamentoSolar.src,
    imageAlt: images.bombeamentoSolar.alt,
    whatsapp: "solar",
  },
  {
    id: "hidrometros",
    name: "Hidrômetros",
    category: "hidrometros",
    description:
      "Medidores para acompanhamento e controle do volume de água captado ou consumido.",
    applications: [
      "Controle de consumo",
      "Medição em poços e instalações",
      "Gestão de uso da água",
    ],
    image: images.pocoArtesiano.src,
    imageAlt: images.pocoArtesiano.alt,
    whatsapp: "hydrometer",
  },
  {
    id: "controladores-componentes",
    name: "Controladores e componentes",
    category: "controladores",
    description:
      "Componentes de comando e proteção que integram e protegem o sistema de bombeamento.",
    applications: [
      "Proteção do conjunto de bombeamento",
      "Automação de acionamento",
      "Reposição de componentes",
    ],
    image: images.bombasSubmersas.src,
    imageAlt: images.bombasSubmersas.alt,
    whatsapp: "equipment",
  },
  {
    id: "acessorios-instalacao",
    name: "Acessórios para instalação",
    category: "acessorios",
    description:
      "Itens complementares para a montagem, fixação e ligação do sistema de bombeamento.",
    applications: [
      "Instalação de bombas e tubulações",
      "Manutenção preventiva",
      "Adequação de sistemas existentes",
    ],
    image: images.perfuracao.src,
    imageAlt: images.perfuracao.alt,
    whatsapp: "equipment",
  },
];
