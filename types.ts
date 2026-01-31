import { LucideIcon } from "lucide-react";

export interface BonusItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  icon: LucideIcon;
}

export interface ModuleItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  installments?: string;
  isPopular?: boolean;
  features: string[];
  cta: string;
  link: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}