import type { Article } from "@/content/site";

export const artigosDonoDaVenda: Article[] = [
  {
    "slug": "dono-da-venda-baixa-de-estoque-por-validade",
    "title": "O lote que vence primeiro sai primeiro: a baixa de estoque do Dono da Venda",
    "category": "Engenharia · Estoque",
    "summary": "Como uma venda desconta o estoque lote a lote, guarda o custo daquele momento e como um teste mostrou que ela vendia o mesmo produto duas vezes.",
    "publishedAt": "2026-12-30",
    "readingTime": "3 min",
    "projectSlugs": [
      "prateleira"
    ],
    "content": [],
    "cover": {
      "src": "/articles/dono-da-venda/painel.jpg",
      "alt": "Painel do Dono da Venda com vendas do dia, estoque baixo e produtos perto de vencer",
      "width": 1280,
      "height": 720
    },
    "story": [
      {
        "type": "paragraphs",
        "paragraphs": [
          "Num mercadinho, \"tenho 18 iogurtes\" é meia informação. A outra metade é quando cada um deles vence. Por isso o estoque do Dono da Venda não é um número no produto: é a soma de lotes, cada um com quantidade, custo e validade.",
          "A consequência aparece na venda. De qual lote sai a unidade vendida?"
        ],
        "id": "b1"
      },
      {
        "type": "heading",
        "title": "Fifo no nome, validade na ordem",
        "id": "b2"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "A função se chama `debitLotsFifo`, mas não segue a ordem de chegada. Ela ordena primeiro pela validade, e a data de entrada só desempata. Lotes sem validade vão para o fim da fila, e lotes vencidos são pulados."
        ],
        "id": "b3"
      },
      {
        "type": "code",
        "language": "ts",
        "code": "const lots = await tx.lot.findMany({\n  where: { productId, quantity: { gt: 0 } },\n  orderBy: [{ expiresAt: { sort: \"asc\", nulls: \"last\" } }, { createdAt: \"asc\" }],\n});\n\nfor (const lot of lots) {\n  if (remaining <= 0) break;\n  if (isExpired(lot.expiresAt)) continue;\n  const take = Math.min(lot.quantity, remaining);\n  await tx.lot.update({ where: { id: lot.id }, data: { quantity: { decrement: take } } });\n  costAcc += lot.costCents * take;\n  remaining -= take;\n}",
        "id": "b4"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Se os lotes vendáveis acabarem antes de completar a quantidade, a função lança \"Estoque insuficiente\"."
        ],
        "id": "b5"
      },
      {
        "type": "heading",
        "title": "Tudo ou nada",
        "id": "b6"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Essa exceção acontece dentro de uma transação do Prisma. Um carrinho com três produtos, em que o terceiro não tem estoque, não deixa os dois primeiros descontados: a venda inteira é desfeita.",
          "Na mesma transação, o preço vem do banco. O navegador envia só o identificador do produto e a quantidade, então alterar o preço na tela não altera o valor cobrado."
        ],
        "id": "b7"
      },
      {
        "type": "heading",
        "title": "O custo congelado na venda",
        "id": "b8"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Uma venda pode pegar unidades de dois lotes comprados a preços diferentes. A função devolve o custo médio ponderado do que foi retirado, e esse valor é gravado no item vendido, ao lado do preço.",
          "Sem isso, a margem de uma venda antiga mudaria quando o fornecedor mudasse o preço."
        ],
        "id": "b9"
      },
      {
        "type": "heading",
        "title": "A venda simultânea que passava",
        "id": "b10"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "A primeira versão lia o lote, calculava e gravava `quantity: lot.quantity - take`, tudo dentro da transação. Parecia suficiente. Escrevi um teste com 10 unidades em estoque e 8 vendas de 3 unidades ao mesmo tempo. Só 3 deveriam passar. Passaram as 8.",
          "No nível de isolamento padrão do PostgreSQL, várias transações leem a mesma quantidade antes de qualquer uma gravar, e cada gravação sobrescreve a anterior. A correção é travar os lotes do produto antes de ler:"
        ],
        "id": "b11"
      },
      {
        "type": "code",
        "language": "ts",
        "code": "await tx.$queryRaw`SELECT \"id\" FROM \"Lot\" WHERE \"productId\" = ${productId} ORDER BY \"id\" FOR UPDATE`;",
        "id": "b12"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "A segunda venda espera a primeira terminar e então lê o saldo novo.",
          "Travar traz um risco: um carrinho trava o arroz e espera o feijão, enquanto outro trava o feijão e espera o arroz. Por isso os itens de toda venda são ordenados pelo identificador do produto antes da baixa, e um segundo teste envia os carrinhos em ordem contrária."
        ],
        "id": "b13"
      },
      {
        "type": "heading",
        "title": "O que é \"vencido\"",
        "id": "b14"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "A validade é uma data sem hora, gravada como meia-noite UTC. Comparada direto com o relógio do servidor, o produto \"venceria\" na noite anterior no Brasil. A comparação usa a data de hoje no fuso de São Paulo, e o produto vale até o fim do dia.",
          "A lição para mim: uma transação protege contra a venda pela metade, não contra a venda simultânea. E só um teste contra um PostgreSQL de verdade mostrou isso.",
          "Acesso da demonstração: dono@donodavenda.app · senha demo1234"
        ],
        "id": "b15"
      }
    ],
    "references": [
      {
        "label": "Abrir a demonstração",
        "href": "https://donodavenda.jezreel.dev"
      },
      {
        "label": "Vídeo e detalhes do projeto",
        "href": "https://jezreel.dev/projetos/prateleira"
      },
      {
        "label": "Código no GitHub",
        "href": "https://github.com/BrynarAI/saas-prateleira"
      }
    ],
    "selected": true,
    "published": true,
    "sourceLabel": "Série Dono da Venda"
  },
  {
    "slug": "produto-vencendo-na-prateleira",
    "title": "Produto vencendo na prateleira: como enxergar antes de perder",
    "category": "Varejo · Estoque",
    "summary": "Registre cada compra com a validade, venda pelo caixa e veja no painel o que está acabando ou perto de vencer.",
    "publishedAt": "2026-12-30",
    "readingTime": "2 min",
    "projectSlugs": [
      "prateleira"
    ],
    "content": [],
    "cover": {
      "src": "/articles/dono-da-venda/painel.jpg",
      "alt": "Painel com vendas do dia, produtos com estoque baixo e produtos vencendo em 7 dias",
      "width": 1280,
      "height": 720
    },
    "story": [
      {
        "type": "paragraphs",
        "paragraphs": [
          "Você descobre que o iogurte venceu quando o cliente traz de volta, ou quando vai arrumar a prateleira. Nos dois casos o dinheiro já foi.",
          "O Dono da Venda é um sistema para mercadinhos que está em desenvolvimento. Ele parte de uma ideia simples: se cada compra entra com a sua validade, o sistema pode avisar antes."
        ],
        "id": "b1"
      },
      {
        "type": "heading",
        "title": "1. Chegou mercadoria, registre a entrada",
        "id": "b2"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Você escolhe o produto, a quantidade, a validade e, se quiser, quanto pagou. Cada entrada vira um lote. O mesmo leite comprado em duas semanas diferentes aparece como dois lotes."
        ],
        "id": "b3"
      },
      {
        "type": "image",
        "image": {
          "src": "/articles/dono-da-venda/lotes.jpg",
          "alt": "Tela de entrada de lote",
          "width": 1280,
          "height": 720
        },
        "id": "b4"
      },
      {
        "type": "heading",
        "title": "2. Venda pelo caixa",
        "id": "b5"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Toque nos produtos ou busque pelo nome e escolha dinheiro, PIX ou cartão. O estoque baixa na hora, começando pelo lote que vence antes. Produto vencido o caixa não vende."
        ],
        "id": "b6"
      },
      {
        "type": "image",
        "image": {
          "src": "/articles/dono-da-venda/caixa.jpg",
          "alt": "Tela do caixa com o carrinho",
          "width": 1280,
          "height": 720
        },
        "id": "b7"
      },
      {
        "type": "heading",
        "title": "3. Abra o painel de manhã",
        "id": "b8"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Ele mostra quanto vendeu no dia em cada forma de pagamento, o que está abaixo do estoque mínimo que você definiu e o que vence nos próximos 7 dias. É a lista do que repor e do que colocar em promoção. Se algo já venceu, aparece em destaque para você retirar da prateleira."
        ],
        "id": "b9"
      },
      {
        "type": "image",
        "image": {
          "src": "/articles/dono-da-venda/vencidos.png",
          "alt": "Alerta de produtos vencidos no painel",
          "width": 1280,
          "height": 720
        },
        "id": "b10"
      },
      {
        "type": "heading",
        "title": "Cada pessoa com o seu acesso",
        "id": "b11"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "O dono vê tudo. Quem está no caixa entra com a própria conta e não mexe em produtos, lotes ou equipe. E cada venda fica registrada com o nome de quem vendeu."
        ],
        "id": "b12"
      },
      {
        "type": "image",
        "image": {
          "src": "/articles/dono-da-venda/equipe.jpg",
          "alt": "Tela da equipe",
          "width": 1280,
          "height": 720
        },
        "id": "b13"
      },
      {
        "type": "heading",
        "title": "O que ele ainda não faz",
        "id": "b14"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "• Não emite nota fiscal.",
          "• Não conversa com a maquininha nem gera cobrança PIX: registra como o cliente pagou.",
          "• Não registra o descarte: o lote vencido continua no alerta, porque ainda não há um botão de baixa por perda."
        ],
        "id": "b15"
      },
      {
        "type": "heading",
        "title": "Experimente",
        "id": "b16"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "A demonstração abre no navegador, com dados fictícios. Ela é só para olhar: nada do que você fizer é salvo.",
          "Acesso da demonstração: dono@donodavenda.app · senha demo1234"
        ],
        "id": "b17"
      }
    ],
    "references": [
      {
        "label": "Abrir a demonstração",
        "href": "https://donodavenda.jezreel.dev"
      },
      {
        "label": "Vídeo e detalhes do projeto",
        "href": "https://jezreel.dev/projetos/prateleira"
      }
    ],
    "selected": true,
    "published": true,
    "sourceLabel": "Série Dono da Venda"
  },
  {
    "slug": "dono-da-venda-decisoes-de-um-saas",
    "title": "Dono da Venda: as decisões por trás de um SaaS para mercadinhos",
    "category": "Portfólio · Produto",
    "summary": "Modelagem de estoque, papéis de equipe, uma demonstração pública protegida e um defeito provado com teste antes de ser corrigido.",
    "publishedAt": "2026-12-30",
    "readingTime": "2 min",
    "projectSlugs": [
      "prateleira"
    ],
    "content": [],
    "cover": {
      "src": "/articles/dono-da-venda/painel.jpg",
      "alt": "Painel do Dono da Venda",
      "width": 1280,
      "height": 720
    },
    "story": [
      {
        "type": "paragraphs",
        "paragraphs": [
          "Uma tela de cadastro e uma tela de vendas não mostram muito. O que mostra como alguém trabalha são as decisões em volta delas. Estas são quatro do Dono da Venda, um SaaS de gestão para mercadinhos em Next.js, PostgreSQL e Prisma."
        ],
        "id": "b1"
      },
      {
        "type": "heading",
        "title": "1. Modelar o problema antes da tela",
        "id": "b2"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Validade não é um atributo do produto, é de cada compra. O estoque é formado por lotes, e a venda consome primeiro o que vence antes. O custo daquele momento fica gravado no item vendido, para a margem não mudar depois."
        ],
        "id": "b3"
      },
      {
        "type": "heading",
        "title": "2. Permissão verificada no servidor",
        "id": "b4"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Há três papéis: dono, gerente e caixa. Esconder um item do menu não basta, então as páginas e ações restritas conferem o papel no servidor. No caixa, o preço também vem do banco, não do navegador."
        ],
        "id": "b5"
      },
      {
        "type": "heading",
        "title": "3. Demonstração pública protegida no banco",
        "id": "b6"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Qualquer pessoa pode entrar na demonstração, então os dados precisam estar protegidos. Em vez de desabilitar botões um a um, a proteção fica na camada de acesso ao banco: nesse modo, só operações de leitura chegam ao banco. Uma tela nova já nasce com essa proteção."
        ],
        "id": "b7"
      },
      {
        "type": "heading",
        "title": "4. Provar o defeito antes de corrigir",
        "id": "b8"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "Revisando a baixa de estoque, desconfiei que duas vendas ao mesmo tempo poderiam usar a mesma unidade. Antes de mexer, escrevi o teste contra um PostgreSQL de verdade: 10 unidades, 8 vendas simultâneas de 3. As 8 foram aceitas. Depois da correção, passam 3 e sobra 1 unidade.",
          "O mesmo trabalho fechou a venda de lote vencido e removeu uma função sem uso que ficava exposta e alterava o plano de assinatura sem checar quem chamava."
        ],
        "id": "b9"
      },
      {
        "type": "heading",
        "title": "O estado hoje",
        "id": "b10"
      },
      {
        "type": "paragraphs",
        "paragraphs": [
          "O projeto está em desenvolvimento. Não emite nota fiscal e não integra com maquininha. A cobrança da assinatura usa Stripe."
        ],
        "id": "b11"
      }
    ],
    "references": [
      {
        "label": "Abrir a demonstração",
        "href": "https://donodavenda.jezreel.dev"
      },
      {
        "label": "Código no GitHub",
        "href": "https://github.com/BrynarAI/saas-prateleira"
      },
      {
        "label": "Vídeo e detalhes do projeto",
        "href": "https://jezreel.dev/projetos/prateleira"
      }
    ],
    "selected": true,
    "published": true,
    "sourceLabel": "Série Dono da Venda"
  }
];
