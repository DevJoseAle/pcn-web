export type FeatureCard = {
  icon: string;
  title: string;
  description: string;
  tone: "accent" | "primary" | "warning" | "info" | "rose";
};

export type StepCard = {
  number: string;
  title: string;
  description: string;
  imageKey: "crea_tu_cuenta" | "orgraniza_su_cuidado" | "conecta_con_expertos";
};

export type VetBenefit = {
  icon: string;
  text: string;
};
