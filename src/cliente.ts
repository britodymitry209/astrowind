/**
 * ============================================================================
 *  DADOS DO CLIENTE — o único arquivo que você precisa editar
 * ============================================================================
 *
 *  Para criar o site de um novo cliente, troque os textos abaixo pelos dados
 *  dele e salve. O site inteiro (menu, cores, seções, rodapé, botão de
 *  WhatsApp, título no Google) é montado a partir daqui.
 *
 *  Regras simples para não quebrar nada:
 *   - Textos ficam sempre entre aspas: 'assim'.
 *   - Cada item de uma lista termina com vírgula.
 *   - Para esconder uma seção inteira, deixe a lista vazia: []
 *   - Para esconder um dado (ex.: e-mail), deixe vazio: ''
 *   - Ícones: escolha nomes em https://tabler.io/icons e escreva 'tabler:nome'.
 *   - Imagens: use um link da internet (https://...) ou coloque o arquivo na
 *     pasta "public" e escreva '/nome-do-arquivo.jpg'.
 *
 *  O guia completo está em GUIA-NOVO-CLIENTE.md.
 */

export const cliente: DadosCliente = {
  // --------------------------------------------------------------------------
  // 1. Identidade
  // --------------------------------------------------------------------------

  /** Nome do negócio. Aparece no topo, no rodapé e na aba do navegador. */
  nome: 'Studio Bella',

  /** Frase curta que resume o negócio (aparece no Google e ao compartilhar o link). */
  descricao:
    'Salão de beleza em São Paulo: cortes, coloração, escova, manicure e tratamentos capilares. Agende pelo WhatsApp.',

  /** Endereço final do site, quando estiver no ar (ex.: https://studiobella.com.br). */
  enderecoDoSite: 'https://studiobella.netlify.app',

  /**
   * Logo do cliente. Coloque o arquivo na pasta "public" e escreva o caminho,
   * ex.: '/logo.png'. Deixe '' para mostrar o nome do negócio no lugar da logo.
   */
  logo: '',

  /** Emoji que aparece ao lado do nome quando não há logo. Deixe '' para nenhum. */
  emoji: '💇‍♀️',

  /**
   * Faixa de aviso no topo, para prévias mostradas a um possível cliente
   * (ex.: 'Prévia de demonstração: fotos ilustrativas'). Enquanto tiver texto,
   * o site também pede ao Google para não aparecer nas buscas.
   * Deixe '' no site final.
   */
  avisoPrevia: '',

  // --------------------------------------------------------------------------
  // 2. Cores (código de cor em hexadecimal; escolha em https://coolors.co)
  // --------------------------------------------------------------------------
  cores: {
    /** Cor principal: botões, destaques e ícones. */
    principal: '#be185d',
    /** Cor dos botões quando o mouse passa por cima (um tom mais escuro da principal). */
    secundaria: '#9d174d',
    /** Cor de destaque em palavras do título. */
    destaque: '#f59e0b',
  },

  // --------------------------------------------------------------------------
  // 3. Contato
  // --------------------------------------------------------------------------
  contato: {
    /** WhatsApp só com números, com 55 + DDD. Ex.: (11) 98765-4321 → '5511987654321'. */
    whatsapp: '5511987654321',
    /** Mensagem que já vem escrita quando o visitante abre o WhatsApp. */
    mensagemWhatsapp: 'Olá! Vi o site e gostaria de agendar um horário.',
    /** Telefone do jeito que deve aparecer no site. */
    telefone: '(11) 98765-4321',
    email: 'contato@studiobella.com.br',
    endereco: 'Rua das Flores, 123 - Vila Mariana, São Paulo - SP',
    /** Mostrar um mapa do Google com o endereço acima? */
    mostrarMapa: true,
    /**
     * Posição exata no mapa, "latitude,longitude" (opcional, mas recomendado).
     * Sem isso o Google adivinha pelo endereço e às vezes erra o ponto.
     * Como pegar: no Google Maps, clique com o botão direito no lugar certo e clique nos números do topo.
     */
    coordenadas: '',
    /** Horário de funcionamento: uma linha por item. */
    horario: ['Terça a sexta: 9h às 19h', 'Sábado: 8h às 17h', 'Domingo e segunda: fechado'],
  },

  /** Redes sociais. Deixe '' nas que o cliente não usa. */
  redesSociais: {
    instagram: 'https://instagram.com/studiobella',
    facebook: 'https://facebook.com/studiobella',
    tiktok: '',
    youtube: '',
  },

  // --------------------------------------------------------------------------
  // 4. Topo da página (primeira coisa que o visitante vê)
  // --------------------------------------------------------------------------
  topo: {
    /** Texto pequeno acima do título. */
    chamada: 'Salão de beleza na Vila Mariana',
    /** Título principal. A parte entre [colchetes] fica na cor de destaque. */
    titulo: 'Seu cabelo do jeito que você [sempre quis]',
    subtitulo:
      'Profissionais experientes, produtos de qualidade e um ambiente acolhedor. Agende seu horário em poucos segundos pelo WhatsApp.',
    /** Texto do botão principal (abre o WhatsApp). */
    botaoWhatsapp: 'Agendar pelo WhatsApp',
    /** Texto do segundo botão (leva para os serviços). Deixe '' para esconder. */
    botaoSecundario: 'Ver serviços',
    imagem: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80',
    descricaoImagem: 'Interior do salão Studio Bella',
  },

  // --------------------------------------------------------------------------
  // 5. Serviços
  // --------------------------------------------------------------------------
  servicos: {
    titulo: 'Nossos serviços',
    subtitulo: 'Tudo o que você precisa para se sentir bem, em um só lugar.',
    lista: [
      {
        nome: 'Corte feminino e masculino',
        descricao: 'Cortes modernos e clássicos, pensados para o seu rosto e o seu dia a dia.',
        icone: 'tabler:scissors',
      },
      {
        nome: 'Coloração e mechas',
        descricao: 'Luzes, balayage, tonalização e cobertura de brancos com produtos profissionais.',
        icone: 'tabler:palette',
      },
      {
        nome: 'Escova e penteados',
        descricao: 'Escova modelada, babyliss e penteados para festas e casamentos.',
        icone: 'tabler:sparkles',
      },
      {
        nome: 'Tratamentos capilares',
        descricao: 'Hidratação, nutrição, reconstrução e cronograma capilar personalizado.',
        icone: 'tabler:droplet',
      },
      {
        nome: 'Manicure e pedicure',
        descricao: 'Unhas tradicionais, em gel e spa dos pés com todo o cuidado e higiene.',
        icone: 'tabler:hand-finger',
      },
      {
        nome: 'Design de sobrancelhas',
        descricao: 'Design com pinça ou linha e aplicação de henna.',
        icone: 'tabler:eye',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. Sobre o negócio
  // --------------------------------------------------------------------------
  sobre: {
    titulo: 'Sobre o Studio Bella',
    texto:
      'Há mais de 10 anos cuidando da beleza da Vila Mariana. Nossa equipe se atualiza todo ano com cursos e novas técnicas para entregar o melhor resultado, sempre com atendimento próximo e sem pressa.',
    imagem: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
    descricaoImagem: 'Cabeleireira atendendo uma cliente',
    /** Diferenciais: motivos para escolher este negócio. Deixe [] para esconder. */
    diferenciais: [
      { titulo: 'Profissionais certificados', descricao: 'Equipe com formação e anos de experiência.' },
      { titulo: 'Produtos de qualidade', descricao: 'Trabalhamos só com marcas profissionais.' },
      { titulo: 'Horário marcado', descricao: 'Sem fila: você chega e é atendida na hora.' },
    ],
  },

  // --------------------------------------------------------------------------
  // 7. Números de destaque (deixe [] para esconder)
  // --------------------------------------------------------------------------
  numeros: [
    { valor: '10+', legenda: 'anos de experiência' },
    { valor: '5 mil', legenda: 'clientes atendidas' },
    { valor: '4,9', legenda: 'nota no Google' },
  ],

  // --------------------------------------------------------------------------
  // 8. Depoimentos de clientes (deixe [] para esconder)
  // --------------------------------------------------------------------------
  depoimentos: {
    titulo: 'O que nossas clientes dizem',
    lista: [
      {
        nome: 'Mariana S.',
        texto: 'Melhor salão que já fui! Saí com o cabelo exatamente como eu queria e o atendimento é maravilhoso.',
        estrelas: 5,
      },
      {
        nome: 'Juliana R.',
        texto: 'Faço minhas mechas aqui há 3 anos. Ambiente lindo, pontualidade e muito capricho.',
        estrelas: 5,
      },
      {
        nome: 'Carla M.',
        texto: 'Agendei pelo WhatsApp em dois minutos. Equipe super atenciosa, recomendo demais!',
        estrelas: 5,
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 9. Perguntas frequentes (deixe [] para esconder)
  // --------------------------------------------------------------------------
  perguntas: [
    {
      pergunta: 'Preciso agendar antes?',
      resposta: 'Recomendamos agendar pelo WhatsApp para garantir seu horário, mas atendemos encaixes quando possível.',
    },
    {
      pergunta: 'Quais formas de pagamento vocês aceitam?',
      resposta: 'Pix, dinheiro e cartões de débito e crédito (parcelamos pacotes de tratamento).',
    },
    {
      pergunta: 'Tem estacionamento?',
      resposta: 'Sim, temos convênio com o estacionamento ao lado do salão.',
    },
  ],

  // --------------------------------------------------------------------------
  // 10. Chamada final (faixa antes do rodapé)
  // --------------------------------------------------------------------------
  chamadaFinal: {
    titulo: 'Pronta para se cuidar?',
    subtitulo: 'Fale com a gente pelo WhatsApp e escolha o melhor horário para você.',
  },
};

// ----------------------------------------------------------------------------
//  A partir daqui é código: não precisa mexer.
// ----------------------------------------------------------------------------

interface DadosCliente {
  nome: string;
  descricao: string;
  enderecoDoSite: string;
  logo: string;
  emoji: string;
  avisoPrevia: string;
  cores: { principal: string; secundaria: string; destaque: string };
  contato: {
    whatsapp: string;
    mensagemWhatsapp: string;
    telefone: string;
    email: string;
    endereco: string;
    mostrarMapa: boolean;
    coordenadas?: string;
    horario: string[];
  };
  redesSociais: { instagram: string; facebook: string; tiktok: string; youtube: string };
  topo: {
    chamada: string;
    titulo: string;
    subtitulo: string;
    botaoWhatsapp: string;
    botaoSecundario: string;
    imagem: string;
    descricaoImagem: string;
  };
  servicos: { titulo: string; subtitulo: string; lista: { nome: string; descricao: string; icone: string }[] };
  sobre: {
    titulo: string;
    texto: string;
    imagem: string;
    descricaoImagem: string;
    diferenciais: { titulo: string; descricao: string }[];
  };
  numeros: { valor: string; legenda: string }[];
  depoimentos: { titulo: string; lista: { nome: string; texto: string; estrelas: number }[] };
  perguntas: { pergunta: string; resposta: string }[];
  chamadaFinal: { titulo: string; subtitulo: string };
}

/** Link que abre a conversa no WhatsApp com a mensagem já escrita. */
export const linkWhatsapp = cliente.contato.whatsapp
  ? `https://wa.me/${cliente.contato.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(cliente.contato.mensagemWhatsapp)}`
  : '';

/** Link de telefone (para ligar com um toque no celular). */
export const linkTelefone = cliente.contato.telefone ? `tel:+55${cliente.contato.telefone.replace(/\D/g, '')}` : '';

/** Ponto exato do mapa (coordenadas), sem espaços. Vazio se não foi preenchido. */
export const coordenadas = (cliente.contato.coordenadas || '').replace(/\s/g, '');

/** Link "abrir no Google Maps": usa as coordenadas quando existem, senão o endereço. */
export const linkMaps =
  coordenadas || cliente.contato.endereco
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(coordenadas || cliente.contato.endereco)}`
    : '';
