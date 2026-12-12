// =============================================================
// PERSONALIZAÇÃO DA PRÉVIA
// -------------------------------------------------------------
// Para adaptar a prévia a um novo cliente, altere apenas os
// valores do bloco "businessInfo" abaixo:
//
//   name          -> nome da empresa
//   city          -> cidade usada nas frases curtas
//   cityState     -> cidade e estado (ex.: "Campinas - SP")
//   phoneDisplay  -> telefone como aparece na tela
//   whatsappNumber-> DDI + DDD + número, somente dígitos
//   areasServed   -> áreas/bairros/rodovias atendidos
//
// O restante do site se atualiza automaticamente.
// =============================================================

const whatsappNumber = "5521987805655"; // DDI + DDD + número, somente dígitos

const whatsappMessage =
  "Olá! Preciso de atendimento com guincho/reboque. Gostaria de solicitar um orçamento.";

export const businessInfo = {
  name: "Baruck Reboque",
  city: "Taquara",
  cityState: "Taquara, Rio de Janeiro - RJ",
  address: "Rua Professor Silvio Leite, 38 - Taquara, Rio de Janeiro - RJ",
  phoneDisplay: "(21) 98780-5655",
  phoneCallUrl: `tel:+${whatsappNumber}`,
  whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`,
  availability: "24 horas por dia, 7 dias por semana",
  areasServed: [
    "Taquara",
    "Jacarepaguá",
    "Freguesia",
    "Pechincha",
    "Curicica",
    "Cidade de Deus",
    "Anil",
    "Tanque",
    "Praça Seca",
    "Gardênia Azul",
    "Barra da Tijuca",
    "Recreio dos Bandeirantes",
    "Vila Valqueire",
    "Campinho",
    "Demais bairros do Rio de Janeiro",
  ],
};

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Benefícios", href: "#beneficios" },
  { label: "Atendimento", href: "#atendimento" },
  { label: "Contato", href: "#contato" },
];

export const benefits = [
  {
    title: "Atendimento 24 horas",
    description:
      "Socorro 24 horas todos os dias para carros, motos e utilitários.",
    icon: "Clock",
  },
  {
    title: "Chegada rápida",
    description:
      "Prioridade para chegarmos rapidamente em Taquara e bairros próximos.",
    icon: "ShieldCheck",
  },
  {
    title: "Equipe especializada",
    description:
      "Atendimento seguro com profissionais preparados para seu veículo.",
    icon: "Award",
  },
  {
    title: "Orçamento imediato",
    description: `Atendimento para particulares e seguradoras em ${businessInfo.city} e região.`,
    icon: "MapPin",
  },
];

export const serviceGallery = [
  {
    src: "/images/baruck-fotos-01.jpeg",
    alt: "Baruck Reboque realizando remoção de veículos",
    caption: "Remoção de veículos",
  },
  {
    src: "/images/baruck-fotos-02.jpeg",
    alt: "Caminhão de guincho da Baruck Reboque em atendimento",
    caption: "Atendimento de guincho",
  },
  {
    src: "/images/baruck-fotos-03.jpeg",
    alt: "Guincho da Baruck Reboque transportando um veículo",
    caption: "Transporte de veículos",
  },
  {
    src: "/images/baruck-fotos-04.jpeg",
    alt: "Guincho da Baruck Reboque em atendimento na rua",
    caption: "Atendimento urbano",
  },
  {
    src: "/images/baruck-fotos-05.jpeg",
    alt: "Reboque de carro em operação",
    caption: "Reboque de carros",
  },
  {
    src: "/images/baruck-fotos-06.jpeg",
    alt: "Caminhão guincho da Baruck Reboque",
    caption: "Frota de guincho",
  },
  {
    src: "/images/baruck-fotos-07.jpeg",
    alt: "Atendimento de guincho em bairro do Rio de Janeiro",
    caption: "Guincho no Rio de Janeiro",
  },
  {
    src: "/images/baruck-fotos-08.jpeg",
    alt: "Remoção segura de veículo pela Baruck Reboque",
    caption: "Remoção segura",
  },
];
