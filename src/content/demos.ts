/** Projetos com gravação em public/demos/<slug>/ (clip.mp4, tour.mp4, poster.webp). */
export const demos: Record<string, { note: string }> = {
  prateleira: { note: "O app em uso, do caixa ao estoque. Gravado em ambiente local, com dados fictícios." },
  festas: { note: "Do pedido do cliente à manutenção das peças. Gravado em ambiente local, com dados fictícios." },
  lingo: { note: "Sessão do dia, lição, revisão espaçada, trilhas, decks e progresso. Gravado em ambiente local com dados de exemplo." },
  praxis: { note: "Lição com código, revisão espaçada, projeto guiado, mentor e progresso. Gravado em ambiente local com dados de exemplo; a correção e o mentor usam respostas simuladas." },
  "enem-study": { note: "Cartões, questões reais do ENEM, simulado e progresso. Gravado em ambiente local; os recursos de IA não aparecem." },
  scholar: { note: "Trilha, aula com notas no momento do vídeo, painel, planos e área do professor. Gravado em ambiente local; o vídeo da aula é um exemplo próprio e os recursos de IA não aparecem." },
  gaudivo: { note: "Personalização da trilha, lição com correção, revisão espaçada, plano e preços. Gravado em ambiente local com dados de exemplo; o cadastro segue fechado na demonstração pública." },
  weatherly: { note: "Busca, previsão, radar, cidades favoritas, alertas e unidades, com dados reais do dia da gravação." },
  "treino-pessoal": { note: "Plano da semana, ficha dos exercícios, registro de séries com descanso e gráficos de evolução. Dados de exemplo, não são medidas reais." },
};
