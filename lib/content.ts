export const site = {
  name: "Bragado",
  tagline: "Academia",
  whatsappUrl: "https://wa.me/5511999999999",
} as const;

export const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#modalidades", label: "Modalidades" },
  { href: "#planos", label: "Planos" },
] as const;

export const hero = {
  headline: "Treino de elite.",
  headlineAccent: "Resultado real.",
  subtitle:
    "Estrutura premium, coaches certificados e um ambiente feito para quem leva evolução a sério. O único limite é o que você aceita.",
  primaryCta: { label: "Comece agora", href: "#planos" },
  secondaryCta: { label: "Ver modalidades", href: "#modalidades" },
  heroStats: [
    { value: "24h", label: "Acesso liberado no Premium" },
    { value: "+500", label: "Alunos ativos" },
    { value: "12", label: "Coaches certificados" },
  ],
  backgroundImage:
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop",
} as const;

export const stats = [
  { value: 24, suffix: "h", label: "Funcionamento Premium" },
  { value: 500, suffix: "+", label: "Alunos transformados" },
  { value: 12, suffix: "", label: "Coaches especialistas" },
  { value: 40, suffix: "+", label: "Equipamentos premium" },
] as const;

export const about = {
  title: "Transformação",
  titleAccent: "de verdade",
  description:
    "Não somos apenas uma academia. Somos um ecossistema de performance — treino, foco e acompanhamento para evoluir corpo e mente.",
  pillars: [
    {
      id: "forca",
      title: "Força bruta",
      description:
        "Equipamentos importados e biomecânica precisa para extrair o máximo em cada repetição, com segurança e progressão real.",
      featured: true,
    },
    {
      id: "disciplina",
      title: "Disciplina mental",
      description:
        "Ambiente desenhado para foco absoluto — sem distrações, com rotina que forja constância e mentalidade vencedora.",
      featured: false,
    },
    {
      id: "saude",
      title: "Saúde plena",
      description:
        "Acompanhamento completo para estética, longevidade e vitalidade — resultados que duram além do espelho.",
      featured: false,
    },
  ],
} as const;

export const modalities = {
  title: "Nossas",
  titleAccent: "modalidades",
  description: "Treinos estruturados para cada objetivo — do básico ao alto rendimento.",
  cta: "Agendar experimental",
  items: [
    {
      id: "musculacao",
      title: "Musculação",
      description: "Peso livre e máquinas de última geração para hipertrofia e força.",
      image:
        "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop",
    },
    {
      id: "funcional",
      title: "Funcional",
      description: "Mobilidade, resistência e core fortalecido em treinos dinâmicos.",
      image:
        "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&auto=format&fit=crop",
    },
    {
      id: "cross",
      title: "Cross Training",
      description: "Intensidade extrema e superação coletiva em WODs desafiadores.",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format&fit=crop",
    },
    {
      id: "personal",
      title: "Personal Trainer",
      description: "Acompanhamento 1:1 exclusivo para resultados acelerados.",
      image:
        "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&auto=format&fit=crop",
    },
  ],
} as const;

export type PlanFeature = {
  text: string;
  included: boolean;
};

export type Plan = {
  id: string;
  name: string;
  price: number;
  description: string;
  features: PlanFeature[];
  highlighted?: boolean;
  cta: string;
};

export const pricing = {
  title: "Escolha seu",
  titleAccent: "plano",
  description: "Sem taxas ocultas. Sem fidelidade abusiva. Apenas evolução.",
  plans: [
    {
      id: "basico",
      name: "Básico",
      price: 129,
      description: "Ideal para começar com consistência.",
      features: [
        { text: "Acesso à musculação", included: true },
        { text: "Horário restrito (09h – 15h)", included: true },
        { text: "Aulas em grupo", included: false },
        { text: "App de treino", included: false },
      ],
      cta: "Assinar básico",
    },
    {
      id: "premium",
      name: "Premium",
      price: 189,
      description: "Experiência completa, acesso total.",
      highlighted: true,
      features: [
        { text: "Acesso livre 24h", included: true },
        { text: "Todas as modalidades", included: true },
        { text: "Avaliação física mensal", included: true },
        { text: "App exclusivo de treino", included: true },
      ],
      cta: "Assinar premium",
    },
    {
      id: "pro",
      name: "Pro",
      price: 159,
      description: "Performance com flexibilidade total.",
      features: [
        { text: "Acesso livre 24h", included: true },
        { text: "Musculação completa", included: true },
        { text: "Aulas em grupo", included: true },
        { text: "Avaliação física mensal", included: false },
      ],
      cta: "Assinar pro",
    },
  ] satisfies Plan[],
} as const;

export const testimonials = {
  title: "Guerreiros",
  titleAccent: "Bragado",
  items: [
    {
      id: "carlos",
      quote:
        "A estrutura é absurda. Desde que mudei para a Bragado, meu desempenho no Cross dobrou. Ambiente 100% focado em resultado.",
      name: "Carlos Silva",
      plan: "Plano Premium",
      avatar:
        "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&auto=format&fit=crop",
    },
    {
      id: "mariana",
      quote:
        "Máquinas que nunca vi em academias comuns da região. O atendimento dos personais é nível premium. Vale cada centavo.",
      name: "Mariana Costa",
      plan: "Plano Pro",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop",
    },
    {
      id: "rafael",
      quote:
        "Lugar de gente que treina de verdade. O clima de disciplina te motiva a não faltar um dia sequer.",
      name: "Rafael Mendes",
      plan: "Plano Premium",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop",
    },
  ],
} as const;

export const cta = {
  title: "Transforme seu corpo hoje",
  description:
    "Pare de adiar a sua melhor versão. A Academia Bragado está pronta para te receber.",
  button: "Garantir minha vaga",
} as const;

export const bookingModal = {
  title: "Agendar",
  titleAccent: "aula experimental",
  description: "Preencha seus dados e nossa equipe entrará em contato em até 24h.",
  modalities: ["Musculação", "Funcional", "Cross Training", "Personal Trainer"],
  submit: "Confirmar agendamento",
  success: "Agendamento solicitado com sucesso!",
} as const;

export const footer = {
  copyright: "© 2026 Academia Bragado. Todos os direitos reservados.",
} as const;
