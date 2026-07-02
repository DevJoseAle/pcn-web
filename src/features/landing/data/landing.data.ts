import type { FeatureCard, StepCard, VetBenefit } from "@/features/landing/types/landing.types";

export const heroStats = {
  rating: "4.9 de 5",
  reviews: "más de 3.000 reseñas",
};

export const featureCards: FeatureCard[] = [
  {
    icon: "◫",
    title: "Recordatorios inteligentes",
    description: "Nunca olvides vacunas, medicamentos o controles importantes.",
    tone: "accent",
  },
  {
    icon: "✚",
    title: "Historial de salud",
    description: "Toda su información médica organizada y siempre a mano.",
    tone: "primary",
  },
  {
    icon: "↗",
    title: "Seguimiento y bienestar",
    description: "Registra peso, síntomas, alimentación y hábitos importantes.",
    tone: "warning",
  },
  {
    icon: "⌂",
    title: "Encuentra veterinarias",
    description: "Busca clínicas cercanas, revisa servicios y consulta horarios.",
    tone: "info",
  },
  {
    icon: "♥",
    title: "Ayuda cuando importa",
    description: "Accede rápido a información útil y a clínicas de confianza.",
    tone: "rose",
  },
  {
    icon: "◎",
    title: "Listo para crecer",
    description: "Telemedicina, seguros y más servicios en un solo ecosistema.",
    tone: "accent",
  },
];

export const stepCards: StepCard[] = [
  {
    number: "1",
    imageKey: "crea_tu_cuenta",
    title: "Crea tu cuenta",
    description: "Descarga la app y crea el perfil de tu mascota en segundos.",
  },
  {
    number: "2",
    imageKey: "orgraniza_su_cuidado",
    title: "Organiza su cuidado",
    description: "Añade su información y recibe recordatorios con todo claro.",
  },
  {
    number: "3",
    imageKey: "conecta_con_expertos",
    title: "Conecta con expertos",
    description: "Encuentra veterinarias de confianza y resuelve dudas con calma.",
  },
];

export const vetBenefits: VetBenefit[] = [
  { icon: "◌", text: "Perfil profesional para tu clínica" },
  { icon: "◌", text: "Horarios y servicios siempre claros" },
  { icon: "◌", text: "Chat para atender preguntas" },
  { icon: "◌", text: "Más visibilidad ante nuevos tutores" },
];
