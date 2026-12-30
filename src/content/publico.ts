import type { Project } from "@/content/site";

/** Texto público e curto de cada projeto. Os estudos de caso longos continuam em src/components para revisão. */
export const publico: Record<string, Partial<Project>> = {
  "file-organizer": {
    "scope": "CLI · Linux",
    "role": "Desenvolvimento da ferramenta",
    "context": "Organizar arquivos automaticamente traz o risco de sobrescrever ou mover algo sem querer. A ferramenta prioriza previsibilidade.",
    "approach": "CLI em Go que mostra o plano antes de agir e só move com confirmação. Tem detecção de duplicatas por SHA-256, desfazer, interface em terminal e execução agendada.",
    "outcome": "Funciona como ferramenta de linha de comando para Linux."
  },
  "prateleira": {
    "scope": "SaaS · aplicação web",
    "role": "Produto e engenharia",
    "context": "Um mercadinho precisa ligar o cadastro e o estoque à rotina de quem administra e de quem registra vendas.",
    "approach": "Next.js com PostgreSQL: estoque por lote e validade, papéis de equipe e ponto de venda com dinheiro, PIX e cartão.",
    "outcome": "Demonstração pública no ar. Emissão fiscal e TEF ainda não fazem parte do produto."
  },
  "enem-study": {
    "scope": "SaaS · web e Flutter · em desenvolvimento",
    "role": "Produto e engenharia",
    "context": "Preparar-se para o ENEM exige organizar materiais, lembrar o que já foi estudado e praticar questões.",
    "approach": "Flashcards com repetição espaçada, questões reais, simulados e acompanhamento de progresso, em Next.js e PostgreSQL.",
    "outcome": "Em desenvolvimento. Os recursos de IA ainda rodam em modo de demonstração."
  },
  "festas": {
    "scope": "SaaS · aplicação web",
    "role": "Produto e engenharia",
    "context": "Uma locadora de itens de festa precisa ligar o estoque ao que o cliente escolhe para cada data.",
    "approach": "Área administrativa, vitrine pública para pedidos por data, manutenção de peças e equipe, em Next.js e PostgreSQL.",
    "outcome": "Demonstração pública no ar, com dados fictícios."
  },
  "lingo": {
    "scope": "Protótipo · web e Flutter",
    "role": "Produto e engenharia",
    "context": "Aprender um idioma pede sessões curtas e uma forma de retomar o que foi estudado.",
    "approach": "Next.js e Flutter sobre uma API em Go com PostgreSQL, com lições, exercícios e revisão espaçada (FSRS).",
    "outcome": "Protótipo em evolução. Voz e IA podem operar em modo simulado."
  },
  "praxis": {
    "scope": "Produto · web e Flutter · em desenvolvimento",
    "role": "Produto e engenharia",
    "context": "Aprender a programar pede escrever código e voltar às habilidades que ainda não se consolidaram.",
    "approach": "Lições curtas, projetos guiados, revisão espaçada de habilidades e um mentor, em Next.js com Prisma.",
    "outcome": "Em desenvolvimento. A correção e o mentor ainda usam respostas simuladas."
  },
  "gaudivo": {
    "scope": "Produto web · em desenvolvimento",
    "role": "Produto e engenharia",
    "context": "Quem estuda idiomas para viajar, trabalhar ou fazer uma prova precisa começar por objetivos diferentes.",
    "approach": "O onboarding escolhe a trilha pelo objetivo; o tempo diário e o ritmo ajustam a sessão, e as respostas alimentam a revisão espaçada.",
    "outcome": "Em desenvolvimento; o cadastro ainda está fechado. Aplicativos móveis estão nos planos."
  },
  "scholar": {
    "scope": "Produto web e Flutter · em desenvolvimento",
    "role": "Produto e engenharia",
    "context": "Quem cria um curso precisa publicar uma trilha organizada e deixar o aluno conhecer parte dela antes de decidir.",
    "approach": "Área do professor para cursos, módulos e aulas; área do aluno com preview, progresso e notas no momento do vídeo.",
    "outcome": "Em desenvolvimento. A cobrança ainda não está ativa."
  },
  "consultorio-nutricional": {
    "scope": "Projeto para cliente · web",
    "role": "Engenharia de software",
    "context": "Um consultório precisa apresentar serviços e receber pedidos de horário sem depender de troca manual de mensagens.",
    "approach": "Site e backoffice em SvelteKit e PostgreSQL: serviços, disponibilidade, solicitações de agendamento e integração com mensagens.",
    "outcome": "Trabalho para cliente, apresentado sem marca nem telas."
  },
  "fitness-progress": {
    "scope": "Produto em laboratório · web e Flutter",
    "role": "Engenharia",
    "context": "Uma rotina de treino combina execução diária, histórico de carga, objetivos e sinais de progresso.",
    "approach": "Registro de treinos, recordes, metas e métricas em Next.js e Flutter, com orientação por IA em estudo.",
    "outcome": "Em laboratório.",
    "links": []
  },
  "nutritionist-saas": {
    "scope": "SaaS configurável · web · em laboratório",
    "role": "Engenharia",
    "context": "Profissionais de saúde precisam de uma página pública e de uma rotina administrativa ajustáveis sem mexer no código.",
    "approach": "Tema, horários, SEO e seções configuráveis por site, com agendamento e backoffice.",
    "outcome": "Em laboratório.",
    "title": "Nutritionist SaaS"
  },
  "valorant-wiki": {
    "scope": "Aplicação web · início",
    "role": "Projeto pessoal",
    "context": "Uma wiki de jogo precisa transformar dados variados em páginas fáceis de consultar.",
    "approach": "Estrutura em Next.js com rotas para personagens, mapas e armas.",
    "outcome": "No começo: a estrutura existe e o conteúdo ainda não.",
    "title": "Valorant Wiki",
    "summary": "Começo de uma wiki de Valorant, com rotas para personagens, mapas e armas.",
    "links": [
      {
        "label": "Repositório",
        "href": "https://github.com/woragis/valorant-wiki"
      }
    ]
  },
  "parties": {
    "scope": "API e aplicação web · em desenvolvimento",
    "role": "Engenharia",
    "context": "Operações de locação para eventos relacionam clientes e datas a itens, manutenção e pagamentos.",
    "approach": "Backend em Go com PostgreSQL e Redis, e interface em SvelteKit.",
    "outcome": "A API cobre os domínios principais; a interface ainda está no começo.",
    "title": "Parties",
    "links": []
  },
  "domains-finder": {
    "scope": "CLI e interface local",
    "role": "Projeto pessoal e desenvolvimento",
    "context": "Escolher o nome de um produto envolve explorar opções e conferir domínios.",
    "approach": "Ferramenta em Go que gera candidatos a partir de um briefing e consulta DNS e RDAP em paralelo.",
    "outcome": "Uso local. A consulta mostra o estado do momento e não garante disponibilidade."
  },
  "logo-generator": {
    "scope": "CLI local",
    "role": "Ferramenta pessoal",
    "context": "Uma imagem de marca precisa de vários cortes e tamanhos para favicon, navegação e PWA.",
    "approach": "CLI em Python que remove fundo, recorta e exporta os conjuntos de ícones.",
    "outcome": "Ferramenta de uso próprio."
  },
  "social-media-sentiment-analysis": {
    "scope": "Pipeline local · início",
    "role": "Projeto pessoal",
    "context": "Analisar publicações exige separar coleta, preparação do texto, estimativa de sentimento e agregação no tempo.",
    "approach": "Pipeline em Python com TextBlob e VADER, gerando visualizações e relatórios.",
    "outcome": "Estrutura inicial, sem dados publicados.",
    "title": "Social Media Sentiment Analysis"
  },
  "gameboy-emulator": {
    "scope": "Protótipo local · em estudo",
    "role": "Projeto pessoal",
    "context": "Um emulador reproduz o hardware em camadas: CPU, memória, vídeo, entrada e cartucho.",
    "approach": "Zig e SDL2, com componentes iniciais de CPU, memória, leitura de ROM e framebuffer.",
    "outcome": "Projeto de estudo; ainda não executa jogos.",
    "title": "Game Boy Emulator"
  },
  "pokemon-center": {
    "scope": "Ecossistema de fã · em desenvolvimento",
    "role": "Projeto pessoal",
    "context": "Ferramentas para consultar dados de Pokémon e montar times.",
    "approach": "Um montador de times e outros experimentos sobre os dados do jogo.",
    "outcome": "Em desenvolvimento. Projeto de fã, sem vínculo com os donos da marca.",
    "title": "Pokémon Center",
    "summary": "Ferramentas de fã para explorar dados de Pokémon e montar times.",
    "stack": [
      "Next.js",
      "Go",
      "PostgreSQL"
    ],
    "links": [
      {
        "label": "Abrir Poke-Chief",
        "href": "https://pokechief.jezreel.dev"
      }
    ]
  },
  "mario": {
    "scope": "Protótipo local · em estudo",
    "role": "Projeto pessoal",
    "context": "Um jogo de plataforma combina mapa, movimento, colisões e câmera.",
    "approach": "Pygame com mapa em tiles e módulos de jogador, gravidade e câmera.",
    "outcome": "Experimento de estudo; a jogabilidade ainda não está completa.",
    "title": "Plataforma 2D em Pygame"
  },
  "financial-market-trend-analyzer": {
    "scope": "Análise offline · em estudo",
    "role": "Projeto pessoal",
    "context": "Séries de mercado precisam ser preparadas e avaliadas com separação no tempo antes de qualquer conclusão.",
    "approach": "Python com yfinance, indicadores técnicos, correlações e classificadores comparados em divisão sequencial.",
    "outcome": "Projeto de estudo; não é recomendação de investimento.",
    "title": "Financial Market Trend Analyzer"
  },
  "anime-ai-chat": {
    "scope": "Ideia em estudo",
    "role": "Exploração de produto",
    "context": "Um chat temático precisa de um propósito e de uma identidade própria para ir além do genérico.",
    "approach": "A ideia está em fase de definição de público e de caso de uso, com personagens originais.",
    "outcome": "Ainda é uma ideia, sem aplicação.",
    "title": "Anime AI Chat",
    "links": []
  },
  "fighting-teacher": {
    "scope": "Ideia em estudo",
    "role": "Exploração de produto",
    "context": "Ensinar uma arte marcial começa por entender quem aprende e como pratica.",
    "approach": "A ideia está em fase de escolha da modalidade e do público.",
    "outcome": "Ainda é uma ideia, sem aplicação.",
    "title": "Fighting Teacher",
    "links": []
  },
  "search": {
    "scope": "Scripts e CLIs",
    "role": "Projeto pessoal e automação",
    "context": "Pesquisar referências repete sempre as mesmas buscas e a organização dos resultados.",
    "approach": "Cinco ferramentas em Node.js e Python para tendências, imagens, vídeos, música e listas.",
    "outcome": "Caixa de ferramentas de uso próprio."
  },
  "testmaster": {
    "scope": "Aplicação web · MVP",
    "role": "Produto e engenharia",
    "context": "Transformar um PDF de estudo em uma sessão de revisão.",
    "approach": "SvelteKit com upload de PDF, geração de flashcards por IA, modo de estudo e exportação.",
    "outcome": "Demonstração somente leitura no ar."
  },
  "dotfiles-arch-linux": {
    "scope": "Configuração pessoal",
    "role": "Autor e mantenedor",
    "context": "Um ambiente Linux depende de várias camadas, e sem versionamento é difícil recuperar uma configuração.",
    "approach": "Cada ferramenta em seu repositório, reunidas por submódulos do Git.",
    "outcome": "Coleção pública de configurações pessoais."
  }
};
