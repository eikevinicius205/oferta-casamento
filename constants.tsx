import { 
  Users, 
  Lock, 
  Calendar, 
  Utensils, 
  Clock, 
  ClipboardList, 
  Home, 
  FileText, 
  Palette, 
  Heart,
  BookOpen
} from 'lucide-react';
import { BonusItem, ModuleItem, PricingPlan, FaqItem } from './types';

export const MODULES: ModuleItem[] = [
  {
    title: "Lista de Convidados",
    description: "Chega de Confusão! Vou te mostrar a forma certa de fazer a lista sem aquele drama. Você saberá exatamente quem deve convidar.",
    icon: Users
  },
  {
    title: "Segredos do Mercado",
    description: "Saber os segredos que o mercado de casamentos esconde de você, te fazendo pagar valores absurdos!",
    icon: Lock
  },
  {
    title: "Data Estratégica",
    description: "Sabia que dependendo do horário, mês ou dia da semana escolhido, você poderá economizar ainda mais?",
    icon: Calendar
  },
  {
    title: "Buffet Econômico",
    description: "Alternativas inteligentes para criar um menu delicioso e econômico que agradará a todos os seus convidados.",
    icon: Utensils
  },
  {
    title: "Gestão de Tempo",
    description: "Caso tenha poucos meses, ensinaremos como contornar esse problema e ter um casamento incrível e barato mesmo com pouco tempo.",
    icon: Clock
  }
];

export const BONUSES: BonusItem[] = [
  {
    id: 1,
    title: "Checklist + Planner",
    subtitle: "Um Planner completo!",
    description: "Lista de tarefas do pedido até o grande dia. Espaços para anotações, convidados, playlist e mais.",
    price: 97,
    icon: ClipboardList
  },
  {
    id: 2,
    title: "O Enxoval Completo",
    subtitle: "Tudo que sua casa precisa",
    description: "Lista completa de enxoval de casa nova. Perfeito para não esquecer nada.",
    price: 27,
    icon: Home
  },
  {
    id: 3,
    title: "Casamento Civil",
    subtitle: "Chega de burocracia!",
    description: "Regime de bens, documentos e como se casar DE GRAÇA no civil!",
    price: 67,
    icon: FileText
  },
  {
    id: 4,
    title: "Paleta de Cores",
    subtitle: "Acabou a confusão!",
    description: "Defina cores para madrinhas, mães e decoração em minutos.",
    price: 79,
    icon: Palette
  },
  {
    id: 5,
    title: "A Data Perfeita",
    subtitle: "Existe a data certa",
    description: "Escolha baseada em flores da época, clima e concorrência para economizar.",
    price: 59,
    icon: Heart
  }
];

export const PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'PLANO BÁSICO',
    price: 10,
    features: [
      "O Ebook: Segredos do Casamento Econômico 1.0",
      "1 ano de acesso"
    ],
    cta: "QUERO ESSA OPÇÃO!",
    isPopular: false,
    link: "https://pay.hotmart.com/C104177229H?checkoutMode=10&bid=1769796949700"
  },
  {
    id: 'complete',
    name: 'PLANO COMPLETO',
    price: 37,
    installments: "5x de R$ 8,19",
    isPopular: true,
    features: [
      "O Ebook Completo: Os Segredos 3.0",
      "Checklist + Planner Cronológico",
      "O Enxoval de Casa Nova",
      "Seletor de Paleta de Cores",
      "Guia da Data Perfeita",
      "Tudo sobre Casamento Civil",
      "Bônus Surpresa",
      "Acesso Vitalício",
      "Atualizações Gratuitas",
      "7 dias de Garantia"
    ],
    cta: "SIM! QUERO O COMPLETO!",
    link: "https://pay.hotmart.com/C104177229H?checkoutMode=10&bid=1769796949700"
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Legal... mas se é tão bom, por que está tão barato?",
    answer: "Razão 01: O valor não se torna um obstáculo para ninguém. Razão 02: Proteção contra curiosos. Cobrar um valor simbólico afasta quem busca apenas soluções gratuitas e seleciona quem realmente quer organizar o casamento."
  },
  {
    question: "Em quanto tempo eu irei receber meu acesso?",
    answer: "Logo após a aprovação do seu pagamento, você irá receber no seu e-mail de compra os seus dados de acesso."
  },
  {
    question: "O pagamento é único? E se eu não gostar?",
    answer: "Sim! O pagamento é único (NÃO é mensal). Ah, se você não gostar dos conteúdos tem reembolso. Ou seja, você não corre nenhum risco."
  }
];