import bumbumPhoto from '@/assets/bumbum.png.asset.json';
import barrigaPhoto from '@/assets/barriga.png.asset.json';
export interface DeliverableItem {
  id: string;
  number: string;
  title: string;
  image: string;
  highlights: {
    lead: string;
    detail: string;
  }[];
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconUrl: string;
  /** Optional photo shown cropped inside the circle instead of the icon. */
  photo?: { url: string; size: string; position: string };
}

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string[];
}

export interface TransformationItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
  result: string;
}

export const CHECKOUT_URL = 'https://pay.cakto.com.br/3a48un8_1445326';

export const BRAND_ASSETS = {
  logoWhite:
    'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/vsns0e5B0uUzKFELsTcRA.png',
  logoFooter:
    'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/nLAkeeMsUEODsCyoeeSgg.png',
  logoPopup:
    'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/cfsFphUw80G8vFkSflZtQQ.png',
  trustBadges:
    'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/32N2UAyaekqfCpm1V5IgBA.png',
  videoCover:
    'https://images.converteai.net/ba475136-24ab-4c09-ae7d-23056635983c/players/672a8a00450b53000b9f5775/cover.jpg',
  videoEmbedUrl:
    'https://scripts.converteai.net/ba475136-24ab-4c09-ae7d-23056635983c/players/672a8a00450b53000b9f5775/embed.html',
  guaranteeBadge:
    'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/X0exR037BEebySB16nHA.png',
  guaranteeTitleGraphic:
    'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/jG1tLLvFA0yo6i5ooJ901w.webp',
  guaranteeShield:
    'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/4DSB93voLkaIPHra4iyRQ.webp',
  benefitsFigure:
    'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/av9JnfmSBUOP9XojlyUNRA.webp',
  biotypeHeader:
    'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/vD4kS3zV0OKzHA972HWyg.png',
  biotypeDiagram:
    'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/nBIoRSbrYEOkQabBVmkbHQ.png',
};

export const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: 't1',
    image:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/XvuYfWJU0anotU3LJFpCw.webp',
    alt: 'Transformação de aluna Exercício em Casa - Antes e Depois 1',
    caption: 'Protocolo Seca Barriga · 30 dias',
    result: 'Redução visível de medidas abdominais',
  },
  {
    id: 't2',
    image:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/hl8W8jAk6EMyjbW4ONpLg.webp',
    alt: 'Transformação de aluna Exercício em Casa - Antes e Depois 2',
    caption: 'Treinos em casa · 20 min/dia',
    result: 'Definição de cintura e postura',
  },
  {
    id: 't3',
    image:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/4e1V4IWN0ECu4zRuXwmAqg.webp',
    alt: 'Transformação de aluna Exercício em Casa - Antes e Depois 3',
    caption: 'Agenda semanal personalizada',
    result: 'Eliminação de gordura localizada',
  },
  {
    id: 't4',
    image:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/c2Q5UirHk1DKRisVEpfA.webp',
    alt: 'Transformação de aluna Exercício em Casa - Antes e Depois 4',
    caption: 'Programa Mulheres 40+',
    result: 'Mais tônus muscular e disposição',
  },
  {
    id: 't5',
    image:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/7H3Zd7ZvYEa8jeJaHUefhQ.webp',
    alt: 'Transformação de aluna Exercício em Casa - Antes e Depois 5',
    caption: 'Treino para Diástase e Abdômen',
    result: 'Abdômen mais firme sem sair de casa',
  },
  {
    id: 't6',
    image:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/SgnsHysOLUqj4JEvahG26Q.webp',
    alt: 'Transformação de aluna Exercício em Casa - Antes e Depois 6',
    caption: 'Módulo Pernas e Glúteos',
    result: 'Resultados consistentes em semanas',
  },
];

export const DELIVERABLES: DeliverableItem[] = [
  {
    id: 'plataforma',
    number: '01',
    title: 'Plataforma Exercício em Casa',
    image:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/lQmkbXDv1UW96oOTJi8uHQ.webp',
    highlights: [
      { lead: '+250 treinos em vídeo', detail: 'em mais de 10 modalidades.' },
      { lead: 'Agenda de treino semanal.', detail: 'Organização diária para não falhar.' },
      {
        lead: 'Acesso por aplicativo celular,',
        detail: 'computador ou smartv.',
      },
    ],
  },
  {
    id: 'emagrecer',
    number: '02',
    title: 'Treinos rápidos para emagrecer',
    image:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/MN6LZniJ3EqY6iL6eDZ1A.webp',
    highlights: [
      {
        lead: 'Exercícios inteligentes',
        detail: 'que vão te ajudar a emagrecer 2x mais rápido.',
      },
      {
        lead: 'Treinos rápidos e intensos',
        detail: 'com 10 a 30 minutos de duração.',
      },
    ],
  },
  {
    id: 'musculos',
    number: '03',
    title: 'Treinos para ganhar músculos',
    image:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/DZesvUE72EuWX8QbBRO5vA.webp',
    highlights: [
      {
        lead: 'Ganhe massa muscular',
        detail: 'treinando em casa, com ou sem usar acessórios.',
      },
      {
        lead: 'Pernas e bumbum,',
        detail: 'treinos focados para você ganhar pernas e glúteos.',
      },
    ],
  },
  {
    id: 'barriga',
    number: '04',
    title: 'Exercícios para secar sua barriga',
    image:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/8W2feBr3RECDu0nNNVnuew.webp',
    highlights: [
      {
        lead: 'Treinos especiais',
        detail: 'para queimar muita gordura abdominal.',
      },
      {
        lead: 'Adeus diástase,',
        detail: 'exercícios para tratar a diástase abdominal.',
      },
    ],
  },
  {
    id: 'pernas-bumbum',
    number: '05',
    title: 'Treinos para pernas e bumbum',
    image:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/7LZpzDedZkS9xfbJHa21rQ.webp',
    highlights: [
      {
        lead: 'Levante e endureça',
        detail: 'suas pernas e glúteos com treinos focados.',
      },
      {
        lead: 'Anti celulite',
        detail: 'aprenda exercícios e auto massagens anti-celulite.',
      },
    ],
  },
  {
    id: 'mulheres-40',
    number: '06',
    title: 'Treinos para mulheres 40+',
    image:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/zYDNWmU30iV3acUSGokHg.webp',
    highlights: [
      {
        lead: 'Treinos hormonais',
        detail: 'especiais para mulheres na casa dos 40 anos.',
      },
      {
        lead: 'Saúde da mulher:',
        detail: 'exercícios específicos para TPM, incontinência, menopausa e mais.',
      },
    ],
  },
  {
    id: 'iniciantes',
    number: '07',
    title: 'Treinos educativos para iniciantes',
    image:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/W9oq55QBSkm1OtX4ExgjOg.webp',
    highlights: [
      {
        lead: 'Módulo para iniciantes',
        detail: 'para te ensinar todos os movimentos do zero, com total segurança.',
      },
      {
        lead: 'Prático e seguro:',
        detail: 'damos dicas de execução e de segurança durante todos os treinos.',
      },
    ],
  },
  {
    id: 'suporte',
    number: '08',
    title: 'Plantão de dúvidas 5 dias por semana',
    image:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/yCakX3QnBUOvHZwE887UcQ.webp',
    highlights: [
      {
        lead: 'Suporte humanizado:',
        detail: 'estamos online no app, de segunda a sexta, pra te ajudar. É só chamar.',
      },
    ],
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'bumbum',
    title: 'Bumbum durinho',
    description: 'Empinado, sem dores lombares e com muito menos celulites.',
    iconUrl:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/W4HBnnQxrE2r3nbsHdTAsg.png',
    photo: { url: bumbumPhoto.url, size: '190% auto', position: '100% 52%' },
  },
  {
    id: 'barriga',
    title: 'Barriga mais seca',
    description: 'Cintura mais fina, perda de gordura localizada e tratamento da diástase.',
    iconUrl:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/3kLQuNluJU2943FeWReNqg.png',
    photo: { url: barrigaPhoto.url, size: '170% auto', position: '93% 40%' },
  },
  {
    id: 'metabolismo',
    title: 'Metabolismo acelerado',
    description: 'Com alto potencial de queima calórica mesmo após o treino.',
    iconUrl:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/qOPuWZVAtUCmmJ9yCtS6Bg.png',
  },
  {
    id: 'assoalho',
    title: 'Recuperação do assoalho pélvico',
    description: 'Fortalecimento da musculatura íntima e bem-estar diário.',
    iconUrl:
      'https://rockfunnelsliveincluster.blob.core.windows.net/tenants/ismv2syy4uk4rorgplpu7q/images/mfEv9QPWwU6zfc1FDsXTTw.png',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    number: '01',
    question: 'Nunca treinei, vou conseguir seguir o programa?',
    answer: [
      'Fique tranquila, se você nunca treinou ou não treina faz tempo, na plataforma EC nós vamos te ensinar todos os exercícios passo a passo e começar com os treinos certos pra você ter muito resultado com segurança!',
    ],
  },
  {
    id: 'faq-2',
    number: '02',
    question: 'Em quanto tempo vejo resultados?',
    answer: [
      'Em média, nossas alunas queimam 3 a 7 kgs de gordura em 30 dias seguindo nosso método. Nós temos até alunas que perderam mais de 20 kgs em 60 dias. Mas é importante entender que os resultados variam pra cada mulher e cada corpo.',
    ],
  },
  {
    id: 'faq-3',
    number: '03',
    question: 'Por quanto tempo e quantos dias na semana preciso treinar?',
    answer: [
      'Nosso programa é focado totalmente em praticidade e resultados! Com uma dedicação mínima de 20 minutos por dia, 3 dias de treino por semana, nós vamos transformar o seu corpo. Claro, se você puder treinar 5 dias na semana é melhor ainda, os resultados vão aparecer ainda mais rápido!',
    ],
  },
  {
    id: 'faq-4',
    number: '04',
    question: 'Tenho 40+ anos, será que ainda consigo conquistar um corpo sarado e bonito?',
    answer: [
      'Nosso método tem módulos e ferramentas específicas para você, mulher de 40+, conquistar um corpo melhor do que tinha quando era jovem. Nós vamos te ajudar a ganhar massa muscular, acelerar o seu metabolismo e regular seus hormônios naturalmente.',
    ],
  },
  {
    id: 'faq-5',
    number: '05',
    question: 'E se eu não gostar do programa?',
    answer: [
      'Nós te damos 7 dias para experimentar e, caso você não se adapte por algum motivo ao programa, basta nos mandar um email para contato@exercicioemcasa.treino.com.br solicitando reembolso do seu pagamento. Simples assim!',
    ],
  },
  {
    id: 'faq-6',
    number: '06',
    question: 'Como funciona a garantia de resultados em 30 dias?',
    answer: [
      'Muito simples! Se você seguiu o programa direitinho, por 30 dias, sem faltar, fizer os treinos da agenda que montamos pra você, seguir as dicas de alimentação e não ver mudanças no seu corpo, você pode solicitar a devolução do seu pagamento. Lembre-se: você só pode solicitar essa garantia caso tenha realmente seguido o programa durante os 30 dias.',
    ],
  },
  {
    id: 'faq-7',
    number: '07',
    question: 'O que recebo ao comprar o programa Exercício em Casa?',
    answer: [
      'Acesso por 1 ano à plataforma Exercício em Casa e ao aplicativo com nossa biblioteca com 250+ treinos em vídeo para fazer em casa.',
      'Uma agenda de treinos personalizada para você seguir diariamente (atualizada toda semana).',
      'Guia completo do seu biotipo corporal e o teste para descobrir o seu biotipo.',
      'Suporte total do nosso time de especialistas e treinadoras, 5 dias por semana pra você, além de todos os bônus exclusivos dessa oferta.',
    ],
  },
  {
    id: 'faq-8',
    number: '08',
    question: 'Não consigo perder a barriga, vocês vão conseguir me ajudar?',
    answer: [
      'Nós somos especialistas em barriga, especialmente na barriga da mulher. Nós vamos focar na transformação da sua barriga de diversas formas: com treinos de queima de gordura, exercícios para os músculos profundos e diafragmáticos, exercícios posturais, alimentação saudável e gostosa e chás naturais diuréticos que ajudam a perder medidas.',
    ],
  },
];
