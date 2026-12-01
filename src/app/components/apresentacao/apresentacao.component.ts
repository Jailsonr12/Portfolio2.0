import { Component } from '@angular/core';

// Estrutura de um projeto exibido na lista
export interface Projeto {
  title: string;
  img: string;
  tipo: string;        // Senior Sistemas, Pessoal, Desafio técnico, Curso, Freelance
  ano: string;
  resumo: string;      // uma ou duas frases: o que é
  destaques: string[]; // o que eu fiz e o que isso mostra
  tecnologias: string[];
  git?: string;
  link?: string;
  rota?: string;     // página interna com a prova do projeto
  nota?: string;     // texto no lugar de "Repositório privado" quando não há link
}

@Component({
  selector: 'app-apresentacao',
  templateUrl: './apresentacao.component.html',
  styleUrls: ['./apresentacao.component.scss']
})
export class ApresentacaoComponent {

  projetos: Projeto[] = [
    {
      title: 'Simulador Ronda X',
      img: './assets/simulador_ronda_x.png',
      tipo: 'Senior Sistemas',
      ano: '2025 – 2026',
      resumo: 'Simula a SDK de dispositivos de acesso (leitor facial, leitora de crachá) e confere sozinho se o driver do fabricante conversa certo com o GRS, sem depender do equipamento físico.',
      destaques: [
        'Cobre os 43 endpoints da SDK com 40 cenários de teste.',
        'Na primeira homologação achou 4 defeitos no driver do fabricante. Ganho estimado de 70% no tempo de homologação.',
        'Ideia minha, de quando eu era QA. Com IA de apoio, saiu em 2 meses e meio, contra 10 estimados à mão.',
        'Apresentado na agenda interna "Acelerando o Futuro: IA na Tecnologia e Desenvolvimento".',
      ],
      tecnologias: ['Java', 'Spring Boot', 'WebSocket', 'APIs REST', 'Maven'],
      nota: 'Ferramenta interna',
    },
    {
      title: 'Jajá News IA',
      img: './assets/jaja_news_ia.png',
      tipo: 'Pessoal',
      ano: '2025 – 2026',
      resumo: 'Pesquisa notícias com IA rodando na minha máquina e transforma em vídeos curtos verticais, com fonte em cada afirmação.',
      destaques: [
        'Pipeline que salva o estado de cada etapa: se algo falha, retoma de onde parou.',
        'Cada chamada à IA fica registrada (prompt, modelo, entrada e saída) para auditar depois.',
        'Narração, legendas por palavra, imagens e vídeo final gerados localmente, sem serviço pago.',
      ],
      tecnologias: ['Java 25', 'Spring Boot', 'PostgreSQL', 'Docker', 'Ollama', 'Whisper', 'FFmpeg'],
      rota: '/jaja-news',
    },
    {
      title: 'Jajá Estuda',
      img: './assets/jaja_estuda.png',
      tipo: 'Pessoal',
      ano: '2026',
      resumo: 'Escola particular com IA para quem tem dislexia ou TDAH. Nasceu da minha própria forma de estudar.',
      destaques: [
        'A IA entrevista a pessoa, lê o edital e monta o plano buscando fonte oficial primeiro.',
        'O simulado vira revisão a partir dos erros. Evolução sem ranking, ofensiva ou vidas.',
        'Banco sem porta exposta, migração separada do backend e proxy de saída com lista fechada de sites.',
        'Em breve em jajaestuda.com.br.',
      ],
      tecnologias: ['Java 25', 'Spring Boot', 'PostgreSQL', 'TypeScript', 'Docker Compose', 'Ollama', 'nginx'],
    },
    {
      title: 'Jajá Ofertas',
      img: './assets/jaja_ofertas.png',
      tipo: 'Pessoal',
      ano: '2026',
      resumo: 'Canal de ofertas no Telegram que roda sozinho: busca ofertas nas APIs oficiais de afiliado (Shopee, AliExpress e Lomadee), confere o desconto e publica.',
      destaques: [
        'O desconto é provado pelo histórico de preço próprio (mediana de 30 dias), não pelo "preço de" da loja.',
        'Sem histórico ainda, o post diz que o desconto é o que a loja informa. Todo post avisa que o link é de afiliado.',
        'Cada loja é um adaptador separado. Um teste de arquitetura (Spring Modulith) quebra o build se um módulo usar a parte interna de outro.',
        'Roda numa VPS com Docker. Os testes sobem um PostgreSQL de verdade.',
      ],
      tecnologias: ['Java 25', 'Spring Boot 4', 'Spring Modulith', 'PostgreSQL', 'Docker', 'API do Telegram'],
      link: 'https://t.me/jajaofertas',
    },
    {
      title: 'HoverTraduz',
      img: './assets/hovertraduz.png',
      tipo: 'Pessoal',
      ano: '2026',
      resumo: 'Extensão Chrome que traduz texto ao passar o mouse e mostra o preço convertido ao lado, sem mexer na página.',
      destaques: [
        'Resolve uma dor minha: ler e comparar preços em sites em outros idiomas.',
        'Cache de tradução em IndexedDB por 7 dias e cotação guardada por 30 minutos, para não repetir chamadas.',
        'Publicada na Chrome Web Store, com política de privacidade aqui no site.',
      ],
      tecnologias: ['JavaScript', 'Manifest V3', 'IndexedDB', 'APIs de tradução e câmbio'],
      link: 'https://chromewebstore.google.com/detail/hovertraduz-tradutor-inte/dappbocijfhabmngepdkdmfodfblledg',
    },
    {
      title: 'Hotel API',
      img: './assets/hotel_api_senior.png',
      tipo: 'Desafio técnico',
      ano: '2025',
      resumo: 'API REST de hóspedes e check-ins de hotel, entregue como desafio técnico para a Senior Sistemas.',
      destaques: [
        'Cálculo de diárias com regra para fim de semana, saída tardia e adicional de garagem.',
        'Documentada com Swagger e banco em Docker: sobe com um comando.',
      ],
      tecnologias: ['Java 21', 'Spring Boot 3', 'Spring Data JPA', 'PostgreSQL', 'Docker', 'Swagger'],
      git: 'https://github.com/Jailsonr12/hotel-api',
    },
    {
      title: 'No Limite Multas',
      img: './assets/no_limite_multas.png',
      tipo: 'Freelance',
      ano: '2024',
      resumo: 'Site institucional de uma empresa de recursos de multas, com chamada direta para o WhatsApp.',
      destaques: [
        'Página leve e responsiva, publicada na Vercel.',
      ],
      tecnologias: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://no-limite-multas-project.vercel.app',
    },
    {
      title: 'efood',
      img: './assets/efood.png',
      tipo: 'Curso',
      ano: '2026',
      resumo: 'Delivery de restaurantes com carrinho e checkout. Projeto final do curso Fullstack da EBAC.',
      destaques: [
        'Estado do carrinho com Redux Toolkit e formulário de pagamento validado.',
        'Publicado na Vercel.',
      ],
      tecnologias: ['React', 'TypeScript', 'Redux Toolkit', 'Styled Components'],
      git: 'https://github.com/Jailsonr12/efood',
      link: 'https://efood-psi-lemon.vercel.app',
    },
    {
      title: 'Zelo BR',
      img: './assets/zelo_br.png',
      tipo: 'Curso',
      ano: '2022',
      resumo: 'Ouvidoria online para a prefeitura de Blumenau. Projeto final do +Devs2Blu 2022, feito em equipe.',
      destaques: [
        'Fiz praticamente todo o front em Angular, incluindo os modais, e organizei o trabalho do time.',
        'Layout no Figma, modelagem do banco e API em C#/.NET feitos em equipe. Apresentado em vídeo para a banca.',
      ],
      tecnologias: ['C#', '.NET', 'Angular', 'TypeScript', 'MySQL'],
      git: 'https://github.com/more-devs-2-blu/code-go?tab=readme-ov-file',
      link: 'https://www.youtube.com/watch?v=_BxGygkm3Lc&t=6s',
    },
  ];
}
