// Conteúdo do bingo. Cada mito tem:
//   tema     -> id de um dos TEMAS abaixo (define a cor da carta)
//   mito     -> a frase que circula por aí (frente da carta, curta)
//   real     -> a resposta curta (verso da carta, até ~140 caracteres)
//   detalhe  -> texto ampliado, em HTML simples (<p>), mostrado em "Ler mais"
//   refs     -> fontes citadas no texto ampliado
// A ordem da lista é a ordem das casas na cartela (da esquerda para a direita, de cima para baixo).

window.TEMAS = [
  { id: "nuvem",  nome: "Nuvem",          cor: "c1" },
  { id: "dados",  nome: "Dados",          cor: "c2" },
  { id: "ia",     nome: "IA",             cor: "c3" },
  { id: "infra",  nome: "Infraestrutura", cor: "c4" },
  { id: "estado", nome: "Estado",         cor: "c5" },
  { id: "eco",    nome: "Economia",       cor: "c6" }
];

const R = {
  eurostack: { titulo: "Bria, Timmers e Gernone. EuroStack: a European alternative for digital sovereignty. Bertelsmann Stiftung, 2025", url: "https://www.bertelsmann-stiftung.de/en/publications/publication/did/eurostack-a-european-alternative-for-digital-sovereignty" },
  eurostackAiNow: { titulo: "Francesca Bria. European Digital Independence: Building the EuroStack. AI Now Institute, 2024", url: "https://ainowinstitute.org/publication/x-european-digital-independence-building-the-eurostack" },
  octoverse: { titulo: "GitHub. Octoverse 2024: AI leads Python to top language as the number of global developers surges", url: "https://github.blog/news-insights/octoverse/octoverse-2024/" },
  brasscom: { titulo: "Brasscom. Relatório Perspectivas do Mercado de Trabalho do Macrossetor TIC, maio de 2026", url: "https://brasscom.org.br/wp-content/uploads/2026/07/Relatorio-Pespectivas-do-Mercado-de-Trabalho-Apresentacao-v9.pdf" },
  nuvemGov: { titulo: "Convergência Digital. Governo lança nuvem soberana com Serpro e Dataprev sem abrir mão das big techs, 10/06/2025", url: "https://convergenciadigital.com.br/governo/governo-lanca-nuvem-soberana-com-serpro-e-dataprev-sem-abrir-mao-das-big-techs/" },
  serproNuvem: { titulo: "Serpro. Serpro lança Nuvem de Governo, 2023", url: "https://serpro.gov.br/menu/noticias/noticias-2023/serpro-lanca-nuvem-de-governo" },
  cloudAct: { titulo: "Departamento de Justiça dos EUA. CLOUD Act Resources", url: "https://www.justice.gov/criminal/cloud-act-resources" },
  cma: { titulo: "Competition and Markets Authority (Reino Unido). CMA announces package of actions on business software and cloud services, 31/03/2026", url: "https://www.gov.uk/government/news/cma-announces-package-of-actions-on-business-software-and-cloud-services" },
  dec8777: { titulo: "Decreto nº 8.777/2016. Institui a Política de Dados Abertos do Poder Executivo federal", url: "https://planalto.gov.br/ccivil_03/_Ato2015-2018/2016/Decreto/D8777.htm" },
  lai: { titulo: "Lei nº 12.527/2011. Lei de Acesso à Informação", url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm" },
  lgpd: { titulo: "Lei nº 13.709/2018. Lei Geral de Proteção de Dados Pessoais (LGPD)", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" },
  edp: { titulo: "data.europa.eu. The Economic Impact of Open Data: Opportunities for value creation in Europe, 2020", url: "https://data.europa.eu/en/publications/open-data-impact" },
  anpd: { titulo: "ANPD. Transferência internacional de dados (Resolução CD/ANPD nº 19/2024)", url: "https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados/international-affairs" },
  sabia: { titulo: "Pires, Abonizio, Almeida e Nogueira. Sabiá: Portuguese Large Language Models. arXiv, 2023", url: "https://arxiv.org/abs/2304.07880" },
  pbia: { titulo: "Teletime. Plano de Inteligência Artificial prevê R$ 23 bi para a tecnologia no Brasil, 30/07/2024", url: "https://teletime.com.br/30/07/2024/plano-de-inteligencia-artificial-preve-r-23-bi-para-a-tecnologia-no-brasil/" },
  pbiaExame: { titulo: "Exame. Plano brasileiro de IA prevê R$ 23 bi, supercomputador e sistema para o SUS", url: "https://exame.com/inteligencia-artificial/plano-brasileiro-de-ia-preve-r-23-bi-supercomputador-e-sistema-para-o-sus" },
  pl2338: { titulo: "Agência Senado. Marco da Inteligência Artificial é aprovado em Plenário e vai à Câmara, dezembro de 2024", url: "https://www12.senado.leg.br/noticias/videos/2024/12/marco-da-inteligencia-artificial-e-aprovado-em-plenario-e-vai-a-camara" },
  ixbr: { titulo: "Teletime. IX.br bate recorde de 55 Tbps, 22/07/2026", url: "https://teletime.com.br/22/07/2026/ix-br-recorde-55-tbps-brasil/" },
  ellalink: { titulo: "Teletime. União Europeia inaugura cabo submarino EllaLink entre Brasil e Portugal, 01/06/2021", url: "https://teletime.com.br/01/06/2021/uniao-europeia-inaugura-cabo-submarino-ellalink-entre-brasil-e-portugal/" },
  stf: { titulo: "Sovereign Tech Agency (Alemanha). Investing in the infrastructure of the 21st century", url: "https://www.sovereign.tech" },
  ecOss: { titulo: "Comissão Europeia. Open source software strategy 2020-2023", url: "https://commission.europa.eu/departments/informatics/open-source-software-strategy_en" },
  sh: { titulo: "The Register. Germany's northernmost state ditches Windows, 04/04/2024", url: "https://www.theregister.com/2024/04/04/germanys_northernmost_state_ditches_windows/" },
  lei14133: { titulo: "TCU. Licitações e Contratos: art. 26 da Lei nº 14.133/2021 (margem de preferência)", url: "https://licitacoesecontratos.tcu.gov.br/801-2/" },
  spb: { titulo: "Governo Digital. Software Público Brasileiro", url: "https://www.gov.br/governodigital/pt-br/plataformas-e-servicos-digitais/software-publico" },
  pixScielo: { titulo: "Schapiro, Mouallem e Dantas. PIX: explaining a state-owned Fintech. Revista de Economia Política, 2023", url: "https://www.scielo.br/j/rep/a/nyNzzZP7CXyPHvJgmMQV6Xw/" },
  pixRedHat: { titulo: "Red Hat. Estudo de caso: Banco Central do Brasil (material do fornecedor), 2020", url: "https://www.redhat.com/rhdc/managed-files/rh-central-bank-of-brazil-case-study-f26354pr-202012-a4-ptbr.pdf" },
  pixBC: { titulo: "Banco Central do Brasil. What is Pix?", url: "https://bcb.gov.br/en/financialstability/pix_en" },
  pixGestao: { titulo: "Banco Central do Brasil. Relatório de Gestão do Pix 2026", url: "https://www.bcb.gov.br/content/estabilidadefinanceira/pix/relatorio_de_gestao_pix/relatorio_gestao_pix_2026.pdf" },
  pl2338Camara: { titulo: "Congresso em Foco. Relatório sobre regulação da IA deve ser votado na Câmara em maio, 26/04/2026", url: "https://www.congressoemfoco.com.br/noticia/118309/relatorio-sobre-regulacao-da-ia-deve-ser-votado-na-camara-em-maio" },
  leiRS: { titulo: "Serpro. STF julga constitucional norma que prioriza contratação de soluções livres (Lei estadual 11.871/RS), 27/04/2015", url: "https://www.serpro.gov.br/menu/noticias/noticias-antigas/noticias-2015/stf-julga-constitucional-norma-que-prioriza-contratacao-de-solucoes-livres" },
  spbCiclo: { titulo: "Pereira, Araujo e Santos. Análise do Ciclo de Vida e da Colaboração no Ecossistema do Portal do Software Público Brasileiro. SBSI, 2019", url: "https://sol.sbc.org.br/index.php/sbsi/article/view/13932" },
  flossEstados: { titulo: "Flávio Lisboa. Use and Production of FLOSS in Brazilian States: a Wider Survey. Latinoware, 2024", url: "https://sol.sbc.org.br/index.php/latinoware/article/view/31543" },
  slBrasilia: { titulo: "Flávio Lisboa. Por que o software livre morreu em Brasília. Baguete, 02/03/2026", url: "https://www.baguete.com.br/noticias/porque-o-software-livre-morreu-em-brasilia" },
  cisa: { titulo: "CISA (agência de cibersegurança dos EUA). Open Source Software Security Roadmap, 2023", url: "https://www.cisa.gov/resources-tools/resources/cisa-open-source-software-security-roadmap" },
  dma: { titulo: "Regulamento (UE) 2022/1925. Digital Markets Act (Lei dos Mercados Digitais)", url: "https://eur-lex.europa.eu/eli/reg/2022/1925/oj/eng" },
  pl4675: { titulo: "Agência Câmara. Projeto permite processos no Cade para proteger concorrência em mercados digitais (PL 4675/2025), 26/09/2025", url: "https://www.camara.leg.br/noticias/1204382-projeto-permite-processos-no-cade-para-proteger-concorrencia-em-mercados-digitais" },
  carta: { titulo: "Rede pela Soberania Digital. Quatro anos para definir o futuro do Brasil: Carta Pública à Transição do Governo Lula 2027-2030, novembro de 2026", url: "https://carta.soberania.digital/" },
  decalogo: { titulo: "Rede pela Soberania Digital. Decálogo para Soberania Digital: Eleições 2026", url: "https://decalogo.soberania.digital/" },
  nosso: { titulo: "Nosso Digital. Agenda comum da sociedade civil para o futuro digital (síntese), outubro de 2026", url: "https://nossodigital.org/wp-content/uploads/2026/10/Nosso-Digital-Sintese-Agenda.pdf" },
  nosso4: { titulo: "Nosso Digital. Caderno 4: Pesquisa, desenvolvimento e inovação; economia, trabalho, ecossistemas abertos e mercados digitais, outubro de 2026", url: "https://nossodigital.org/wp-content/uploads/2026/10/Caderno-4-Agenda-Nosso-Digital-Pesquisa-Desenvolvimento-Inovacao.pdf" },
  gastoUsp: { titulo: "Jornal da USP. Setor público gasta bilhões com tecnologia estrangeira ao invés de investir em ciência nacional, 14/07/2025", url: "https://jornal.usp.br/?p=908509" },
  eduVigiada: { titulo: "Filipe Saraiva. Capitalismo de vigilância infiltra-se no ensino público (dados do projeto Educação Vigiada). Outras Palavras, 28/07/2020", url: "https://outraspalavras.net/tecnologiaemdisputa/capitalismo-de-vigilancia-infiltra-se-no-ensino-publico/" },
  lc182: { titulo: "Lei Complementar nº 182/2021. Marco Legal das Startups (Contrato Público para Solução Inovadora)", url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp182.htm" }
};

window.MITOS = [
  // linha 1
  {
    tema: "infra",
    mito: "O Brasil não tem gente capaz de desenvolver software.",
    real: "O Brasil tem uma das maiores comunidades de desenvolvedores do mundo: mais de 5,4 milhões de pessoas só no GitHub.",
    detalhe: "<p>Segundo o relatório Octoverse 2024, do GitHub, o Brasil está entre as maiores comunidades de desenvolvedores da plataforma, com mais de 5,4 milhões de pessoas e crescimento de 27% em um ano. O país aparece entre os dez maiores nas projeções até 2028.</p><p>Além da comunidade de software livre, o Estado brasileiro tem empresas públicas de tecnologia, como Serpro e Dataprev, que operam sistemas críticos há décadas. O desafio não é a falta de capacidade, e sim dar escala, demanda e financiamento contínuo a quem já desenvolve aqui.</p>",
    refs: [R.octoverse, R.serproNuvem]
  },
  {
    tema: "nuvem",
    mito: "Nunca vamos dar conta da capacidade de processamento sem as big techs.",
    real: "Hoje dependemos delas, sim. Mas dá para começar pelos sistemas críticos e estratégicos, e isso já está acontecendo.",
    detalhe: "<p>É verdade que a maior parte da capacidade de nuvem usada no Brasil está nas mãos de poucas empresas estrangeiras. Mas soberania não exige trocar tudo de uma vez: o caminho é começar pelo que é crítico.</p><p>Em 2025, o Ministério da Gestão abriu os catálogos da Nuvem de Governo, operada por Serpro e Dataprev, com mais de R$ 1 bilhão investido e capacidade para mais de 250 órgãos federais guardarem dados sensíveis, como dados fiscais e bancários. Os órgãos devem priorizar essa solução.</p><p>O contraponto honesto: essa nuvem ainda usa equipamentos e contratos com AWS, Google, Huawei e Oracle instalados nos data centers das estatais. É um passo intermediário. Para avançar, o país precisa investir em capacidade própria de forma contínua.</p><p>Organizações da sociedade civil propõem um plano de migração progressiva dos dados e serviços críticos, com cronograma e metas anuais, e infraestruturas públicas, comunitárias e federadas operadas por empresas públicas, universidades e redes comunitárias.</p>",
    refs: [R.nuvemGov, R.serproNuvem, R.decalogo, R.carta]
  },
  {
    tema: "dados",
    mito: "Dados abertos é dar nosso ouro de mão beijada.",
    real: "Dados públicos abertos alimentam inovação nacional, pesquisa, jornalismo e controle social.",
    detalhe: "<p>Dados públicos são produzidos com dinheiro público e, abertos, viram matéria-prima para empresas brasileiras, universidades, imprensa e sociedade civil. É isso que preveem a Lei de Acesso à Informação e a Política de Dados Abertos do Poder Executivo federal (Decreto 8.777/2016).</p><p>Na Europa, um estudo do portal oficial de dados da União Europeia estimou o mercado de dados abertos em € 184 bilhões, com projeção de até € 334 bilhões em 2025.</p><p>Quem tem mais a perder com dados fechados são justamente as empresas e pesquisadores locais, que não têm os enormes acervos privados das grandes plataformas. Abrir dados públicos, com proteção aos dados pessoais, é uma forma de equilibrar o jogo.</p>",
    refs: [R.lai, R.dec8777, R.edp]
  },
  {
    tema: "estado",
    mito: "O Estado não sabe construir tecnologia.",
    real: "O Pix foi criado e é operado pelo Banco Central. Em 2025, já era usado por 148 milhões de pessoas.",
    detalhe: "<p>O Pix é uma infraestrutura pública de pagamentos criada, operada e regulada pelo Banco Central. O projeto começou em 2018 e foi lançado em novembro de 2020. Em 2021, já era o meio de pagamento mais usado do país em número de transações.</p><p>A base técnica usa tecnologias de código aberto, como Apache Kafka e Kubernetes, contratadas com suporte da Red Hat, segundo estudo de caso publicado pela própria fornecedora.</p><p>Em dezembro de 2025, 148 milhões de pessoas fizeram ou receberam ao menos um Pix, cerca de 86% da população adulta, segundo o Banco Central. Em 2025, o sistema movimentou mais de R$ 35 trilhões. É a prova de que o Estado brasileiro pode construir tecnologia de ponta, de uso massivo e gratuita para as pessoas.</p>",
    refs: [R.pixScielo, R.pixGestao, R.pixRedHat]
  },
  {
    tema: "ia",
    mito: "IA brasileira é impossível: não dá para competir com as gigantes.",
    real: "Não é preciso vencer uma corrida de tamanho: modelos treinados em português já superam os estrangeiros na nossa língua.",
    detalhe: "<p>Pesquisadores brasileiros mostraram, com a família de modelos Sabiá, que treinar modelos existentes com textos em português, usando 3% ou menos do orçamento original de treinamento, gerou resultados melhores que modelos multilíngues em 14 testes em português. O maior deles ficou no nível do GPT-3.5-turbo.</p><p>Os autores concluíram que a maior parte do ganho vem do conhecimento sobre o contexto local, e não só do domínio da língua. Isso importa: segundo a EuroStack, cerca de 70% dos modelos fundacionais de IA usados no mundo vêm dos Estados Unidos. Leis, instituições, cultura e problemas brasileiros pedem modelos que conheçam o Brasil.</p><p>O contraponto: modelos de ponta exigem muito poder computacional, e o Brasil ainda precisa investir em infraestrutura e dados de qualidade. Mas IA soberana não significa construir tudo do zero, e sim ter capacidade própria para o que é estratégico. A Carta pela Soberania Digital inclui a IA brasileira, a infraestrutura federada e a indústria nacional de chips entre as tecnologias estratégicas em que o país deve investir.</p>",
    refs: [R.sabia, R.eurostack, R.pbia, R.carta]
  },
  // linha 2
  {
    tema: "eco",
    mito: "Soberania digital é protecionismo: é fechar o país.",
    real: "Soberania é ter capacidade de escolha. A proposta é uma pilha tecnológica aberta e interoperável, não um muro.",
    detalhe: "<p>A proposta EuroStack, coordenada por Francesca Bria, defende uma infraestrutura digital europeia em camadas (chips, redes, nuvem, software, dados e IA) baseada em padrões abertos, código aberto e federação entre fornecedores.</p><p>A ideia não é proibir tecnologia estrangeira, mas evitar que um país fique sem alternativa quando um fornecedor muda preço, regra ou política. Ter opções próprias também melhora a posição de negociação com quem vem de fora.</p><p>No Brasil, a agenda Nosso Digital, construída por mais de 64 organizações, segue a mesma linha: propõe usar encomendas públicas para estimular IA nacional, sistemas abertos e data centers sustentáveis \"sem recorrer a reserva de mercado ou barreiras protecionistas\".</p>",
    refs: [R.eurostack, R.eurostackAiNow, R.nosso4]
  },
  {
    tema: "infra",
    mito: "Não temos mão de obra para isso.",
    real: "O Brasil formou cerca de 111 mil pessoas em cursos superiores de TIC em 2024. O gargalo é levar essa gente ao emprego formal.",
    detalhe: "<p>Por anos se falou em \"apagão\" de profissionais de tecnologia. O relatório mais recente da Brasscom (maio de 2026) mostra outro quadro: foram 110.960 formados em cursos superiores de TIC em 2024, contra 69.750 em 2022, além de 12.930 formados na rede federal técnica.</p><p>A conclusão do próprio relatório é que \"não falta gente, nem vaga\": o problema está na passagem da formação para o emprego formal, já que mais da metade do crescimento recente do setor foi em trabalho informal ou como MEI.</p><p>O desafio, então, é criar demanda qualificada e estável, inclusive pelo poder público, para reter esses talentos no país.</p>",
    refs: [R.brasscom]
  },
  {
    tema: "nuvem",
    mito: "Se o servidor está no Brasil, o dado está protegido pela lei brasileira.",
    real: "Não necessariamente. Uma lei dos EUA permite pedir dados a empresas americanas onde quer que estejam.",
    detalhe: "<p>O CLOUD Act, aprovado nos Estados Unidos em 2018, criou regras para que autoridades obtenham provas eletrônicas mantidas por empresas americanas \"onde quer que estejam localizadas\".</p><p>Por isso, a localização física do data center não basta. Importa também quem controla o serviço e a qual jurisdição essa empresa responde. É por esse motivo que debates sobre nuvem soberana falam em controle e governança, e não só em endereço.</p>",
    refs: [R.cloudAct, R.eurostack]
  },
  {
    tema: "dados",
    mito: "Nossos dados já estão todos lá fora. Não adianta mais nada.",
    real: "Adianta. A transferência internacional de dados pessoais tem regras no Brasil, e elas podem ser exigidas.",
    detalhe: "<p>A LGPD só permite enviar dados pessoais para fora do país em situações específicas. Em 2024, a ANPD publicou a Resolução nº 19, que detalha esses mecanismos: decisões de adequação, cláusulas contratuais padrão e normas corporativas globais, entre outros.</p><p>Isso não resolve tudo, mas mostra que o cenário não está perdido: há instrumentos legais para exigir transparência e garantias de quem trata dados de brasileiros.</p>",
    refs: [R.lgpd, R.anpd]
  },
  {
    tema: "estado",
    mito: "O governo é obrigado a comprar sempre o mais barato.",
    real: "Não. A lei de licitações permite preferência para produtos nacionais e tecnologia feita no país.",
    detalhe: "<p>A Lei nº 14.133/2021 (art. 26) permite margem de preferência de até 10% para bens e serviços nacionais e de até 20% quando resultam de desenvolvimento tecnológico e inovação feitos no Brasil.</p><p>Para sistemas estratégicos de tecnologia da informação e comunicação, a lei vai além: a licitação pode ser restrita a bens e serviços com tecnologia desenvolvida no país (§ 7º).</p><p>O poder de compra do Estado é uma das ferramentas mais fortes de política industrial. A proposta EuroStack, por exemplo, defende que compras públicas europeias priorizem soluções europeias por padrão.</p>",
    refs: [R.lei14133, R.eurostack]
  },
  // linha 3 (a casa do meio é livre)
  {
    tema: "ia",
    mito: "O Brasil não tem plano nenhum para inteligência artificial.",
    real: "Tem um plano de R$ 23 bilhões até 2028. Mas ainda falta a regulação e uma aposta clara em tecnologias abertas.",
    detalhe: "<p>O Plano Brasileiro de Inteligência Artificial (PBIA), apresentado pelo MCTI em 2024, prevê cerca de R$ 23 bilhões em investimentos até 2028, divididos em cinco eixos: infraestrutura, formação, serviços públicos, inovação empresarial e regulação. Entre as ações está um supercomputador de R$ 1,8 bilhão.</p><p>O contraponto: plano não é execução, e a regulação segue pendente. O marco legal da IA (PL 2338/2023) foi aprovado pelo Senado em dezembro de 2024, mas segue em análise na comissão especial da Câmara.</p><p>Também importa em que tipo de IA o país aposta. A agenda Nosso Digital propõe incentivar modelos abertos, que possam ser auditados e adaptados, para que o Brasil desenvolva soluções nacionais a partir deles em vez de alugar sistemas fechados.</p>",
    refs: [R.pbia, R.pbiaExame, R.pl2338Camara, R.nosso4]
  },
  {
    tema: "eco",
    mito: "Não dá para regular as big techs: elas simplesmente vão embora.",
    real: "A União Europeia regula as grandes plataformas desde 2022, e elas continuam lá. O Brasil discute regras parecidas.",
    detalhe: "<p>A Lei dos Mercados Digitais da União Europeia (Digital Markets Act, 2022) impõe obrigações às grandes plataformas, chamadas de \"gatekeepers\", como interoperabilidade e proibição de favorecer os próprios produtos.</p><p>No Brasil, o governo enviou ao Congresso em 2025 o PL 4675/2025, que permite ao Cade designar plataformas de \"relevância sistêmica\" e impor deveres como portabilidade de dados e acesso justo, com uma nova Superintendência de Mercados Digitais.</p><p>A aprovação do projeto é uma das propostas da agenda Nosso Digital.</p><p>Mercados do tamanho do europeu e do brasileiro são grandes demais para serem abandonados.</p>",
    refs: [R.dma, R.pl4675, R.nosso4]
  },
  // (casa livre no centro)
  {
    tema: "infra",
    mito: "Toda a nossa internet depende de passar pelos Estados Unidos.",
    real: "O maior ponto de troca de tráfego do mundo em volume fica em São Paulo, e já há cabo direto para a Europa.",
    detalhe: "<p>O IX.br, gerido pelo NIC.br, é o sistema brasileiro de pontos de troca de tráfego. Em junho de 2026, bateu o recorde de 55 Tbps, e a unidade de São Paulo é a maior do mundo em volume de tráfego. Isso significa que boa parte do tráfego entre redes brasileiras fica aqui dentro.</p><p>Desde 2021, o cabo submarino EllaLink liga Fortaleza a Sines, em Portugal, sem passar pelos EUA.</p><p>O contraponto: muito do conteúdo que acessamos ainda está em servidores de poucas empresas estrangeiras. Infraestrutura de rede forte é a base, mas não basta sozinha.</p>",
    refs: [R.ixbr, R.ellalink]
  },
  {
    tema: "nuvem",
    mito: "Nuvem estrangeira é sempre mais barata e fácil de trocar.",
    real: "Entrar é fácil, sair é caro. O regulador britânico encontrou taxas de saída e barreiras que prendem clientes.",
    detalhe: "<p>A autoridade de concorrência do Reino Unido (CMA) concluiu em 2025 uma investigação sobre o mercado de nuvem e encontrou problemas: taxas cobradas para retirar dados (egress fees), barreiras de interoperabilidade e o licenciamento de software da Microsoft, que reduzem a concorrência e dificultam a troca de fornecedor.</p><p>Esse aprisionamento (lock-in) é um custo escondido. Contratos públicos de nuvem devem prever portabilidade e saída desde o início. O Decálogo para Soberania Digital, da Rede pela Soberania Digital, propõe justamente vedar contratos de nuvem que impeçam portabilidade ou auditoria.</p>",
    refs: [R.cma, R.decalogo]
  },
  // linha 4
  {
    tema: "estado",
    mito: "Estados e municípios não têm nada a ver com soberania digital.",
    real: "Têm, e muito: compram tecnologia todos os dias. Fortalecer o software público é fortalecer estados e municípios.",
    detalhe: "<p>Estados e municípios compram muita tecnologia, e as regras de margem de preferência da Lei nº 14.133/2021 valem para todos os entes. Há precedente forte: a lei estadual 11.871, do Rio Grande do Sul, manda priorizar sistemas abertos nas compras públicas, e o STF a considerou constitucional por unanimidade em 2015.</p><p>O contraponto: o Portal do Software Público Brasileiro, criado para compartilhar soluções livres entre órgãos públicos, foi perdendo força. Um estudo de 2019 já apontava que o portal estava na fase final de seu ciclo de vida, e as políticas federais de incentivo ao software livre foram desmontadas a partir de 2016. Retomá-lo exige investimento forte, e o Decálogo para Soberania Digital pede justamente essa retomada.</p><p>Uma pesquisa de 2024 mapeou, via Lei de Acesso à Informação, o uso e a produção de software livre nos 26 estados e no Distrito Federal. Lá fora, o estado alemão de Schleswig-Holstein anunciou em 2024 a migração de cerca de 30 mil computadores para Linux e LibreOffice, citando soberania digital.</p>",
    refs: [R.lei14133, R.leiRS, R.spbCiclo, R.slBrasilia, R.flossEstados, R.decalogo, R.sh]
  },
  {
    tema: "dados",
    mito: "Proteger dados pessoais e abrir dados públicos são coisas opostas.",
    real: "São complementares: a LGPD protege as pessoas, e a transparência fiscaliza o Estado.",
    detalhe: "<p>A LGPD (Lei 13.709/2018) protege dados pessoais. A Lei de Acesso à Informação (Lei 12.527/2011) garante transparência sobre o que o Estado faz. Uma não anula a outra.</p><p>Boas políticas de dados abertos publicam informações sobre contratos, orçamentos, serviços e políticas públicas, e anonimizam ou deixam de fora o que identifica pessoas.</p>",
    refs: [R.lgpd, R.lai, R.dec8777]
  },
  {
    tema: "eco",
    mito: "Basta ser tecnologia nacional para ser soberano.",
    real: "Não basta: código fechado prende igual, seja daqui ou de fora. Soberania pede software livre e padrões abertos.",
    detalhe: "<p>Trocar uma licença estrangeira por um sistema nacional fechado pode só mudar o endereço da dependência. Se o código não pode ser auditado, adaptado ou mantido por outra empresa, o poder público continua refém de um único fornecedor, que ainda pode ser vendido a um grupo estrangeiro. A EuroStack lembra casos como a ARM e a DeepMind, empresas europeias estratégicas compradas por grupos de fora.</p><p>Por isso, organizações da sociedade civil defendem o princípio \"dinheiro público, código público\": tecnologia paga com recursos públicos deve ter licença livre, padrões abertos, interoperabilidade e documentação. A agenda Nosso Digital propõe financiamento permanente para tecnologias livres e incentivo a algoritmos abertos e nacionais, que possam ser auditados e adaptados.</p><p>Investir em software livre é investir em capacidade que fica no país: conhecimento, comunidades e empresas que podem dar suporte a qualquer órgão, sem aprisionamento.</p>",
    refs: [R.decalogo, R.nosso, R.eurostack]
  },
  {
    tema: "eco",
    mito: "Compra pública não muda mercado nenhum.",
    real: "Muda. O Estado é um dos maiores compradores de tecnologia, e a lei já permite contratar inovação.",
    detalhe: "<p>O Marco Legal das Startups (Lei Complementar 182/2021) criou o Contrato Público para Solução Inovadora (CPSI), que permite ao poder público testar e contratar soluções que ainda não existem prontas no mercado.</p><p>A proposta EuroStack coloca as compras públicas no centro da estratégia europeia: comprar soluções europeias por padrão e criar um fundo soberano de tecnologia, começando com € 10 bilhões, dentro de um investimento total proposto de € 300 bilhões em dez anos.</p><p>Aqui, a sociedade civil resume a ideia em um princípio: dinheiro público, código público. Tecnologia paga com recursos públicos deve ter licença livre, padrões abertos e código auditável. A agenda Nosso Digital também propõe usar as compras públicas para promover interoperabilidade, software livre e produção nacional.</p>",
    refs: [R.lc182, R.eurostack, R.decalogo, R.nosso]
  },
  {
    tema: "infra",
    mito: "Software livre é inseguro e ninguém mantém.",
    real: "Código aberto pode ser auditado por qualquer pessoa. Ele sustenta a internet e o Pix, e há países financiando sua manutenção.",
    detalhe: "<p>Segurança não vem de esconder o código. Software livre pode ser inspecionado por qualquer pessoa, inclusive por equipes do próprio governo, o que permite encontrar e corrigir falhas e verificar que não há funções escondidas. Com software fechado, é preciso confiar no fornecedor. É por isso que a sociedade civil pede código auditável em tudo o que é pago com dinheiro público.</p><p>Isso não significa que software livre seja seguro automaticamente. Casos como a falha Log4Shell mostraram que componentes abertos muito usados precisam de cuidado contínuo, e a agência de cibersegurança dos EUA (CISA) lançou em 2023 um plano para fortalecer a segurança desse ecossistema.</p><p>A resposta é investir em manutenção. A Alemanha criou em 2022 o Sovereign Tech Fund, hoje Sovereign Tech Agency, para financiar componentes abertos dos quais toda a infraestrutura digital depende. A Comissão Europeia tem estratégia própria de software livre. No Brasil, o Pix roda sobre tecnologias abertas como Apache Kafka e Kubernetes, e a agenda Nosso Digital propõe financiamento permanente para tecnologias livres.</p>",
    refs: [R.cisa, R.stf, R.ecOss, R.pixRedHat, R.nosso, R.decalogo]
  },
  // linha 5
  {
    tema: "nuvem",
    mito: "Só três empresas no mundo sabem fazer nuvem. Não há alternativa.",
    real: "A concentração é real: na Europa, três empresas dos EUA têm quase 70% do mercado. Por isso a Europa está reagindo.",
    detalhe: "<p>Segundo a EuroStack, Amazon, Microsoft e Google dominam quase 70% do mercado europeu de infraestrutura de nuvem, enquanto o maior provedor europeu tem apenas 2%.</p><p>A resposta proposta não é copiar as gigantes, mas montar uma nuvem soberana federada, com padrões abertos, interoperabilidade e compras públicas que deem escala a fornecedores locais. Concentração de mercado é resultado de escolhas, e escolhas podem mudar.</p>",
    refs: [R.eurostack]
  },
  {
    tema: "estado",
    mito: "Só o Brasil se preocupa com isso. O resto do mundo está tranquilo.",
    real: "A Europa debate e investe pesado em soberania digital, com leis, fundos e propostas como a EuroStack.",
    detalhe: "<p>A União Europeia aprovou a Lei dos Mercados Digitais (2022) para abrir mercados dominados por grandes plataformas. A Alemanha financia software livre com sua Sovereign Tech Agency. E a proposta EuroStack, apresentada em 2025, sugere € 300 bilhões em dez anos para construir uma infraestrutura digital europeia.</p><p>O próprio relatório da EuroStack lembra que mais de 80% das tecnologias digitais usadas na Europa são importadas. Se a Europa se preocupa, o Brasil tem ainda mais motivos.</p>",
    refs: [R.dma, R.stf, R.eurostack]
  },
  {
    tema: "dados",
    mito: "Ferramenta gratuita de big tech na escola e na universidade não custa nada.",
    real: "O preço são os dados. Mais de 70% das instituições públicas de ensino mapeadas usavam Google ou Microsoft.",
    detalhe: "<p>O projeto Educação Vigiada, criado por pesquisadores da UFPA, da UnB e de organizações da sociedade civil, mapeou universidades, institutos federais e secretarias de educação e encontrou mais de 70% delas usando e-mail, armazenamento e ferramentas de Google ou Microsoft.</p><p>Esses serviços costumam chegar sem custo de licença, mas trazem dependência e coleta de dados da comunidade acadêmica, além do risco de mudanças unilaterais nas condições de uso.</p><p>O Decálogo para Soberania Digital propõe vedar a substituição da infraestrutura própria das universidades públicas por plataformas \"gratuitas\" que capturam dados, e garantir infraestrutura pública para ensino e pesquisa.</p>",
    refs: [R.eduVigiada, R.decalogo]
  },
  {
    tema: "ia",
    mito: "Regular a inteligência artificial vai matar a inovação.",
    real: "Regras claras dão segurança para quem desenvolve e para quem usa. O Senado já aprovou um marco para a IA.",
    detalhe: "<p>Em dezembro de 2024, o Senado aprovou o PL 2338/2023, que cria regras para o desenvolvimento e o uso de inteligência artificial no Brasil, com obrigações proporcionais ao risco de cada aplicação. O texto seguiu para a Câmara.</p><p>O Plano Brasileiro de IA também tem um eixo dedicado a regulação e governança. Regras previsíveis ajudam empresas nacionais a competir e protegem direitos de quem é afetado pelos sistemas.</p><p>Como lembra a agenda Nosso Digital, sistemas de IA já decidem sobre crédito, emprego e segurança pública. Por isso precisam prestar contas.</p>",
    refs: [R.pl2338, R.pbiaExame, R.nosso]
  },
  {
    tema: "eco",
    mito: "Depender de tecnologia de fora não custa nada.",
    real: "Custa caro: o setor público gastou ao menos R$ 23 bilhões com tecnologia estrangeira desde 2014.",
    detalhe: "<p>Um estudo de pesquisadores da USP, da UnB e da FGV estimou que União, estados e municípios gastaram no mínimo R$ 23 bilhões entre 2014 e 2025 com licenças, nuvem e outros produtos de tecnologia de empresas estrangeiras. Só entre junho de 2024 e junho de 2025 foram R$ 10,35 bilhões. Microsoft, Oracle, Google e Red Hat lideram a lista.</p><p>É dinheiro público que poderia financiar pesquisa, empresas e cooperativas brasileiras. A Carta pela Soberania Digital pede que o dinheiro público deixe de financiar o poder das big techs e passe a priorizar arranjos tecnológicos nacionais.</p><p>A Europa vive dilema parecido: segundo a EuroStack, mais de 80% das tecnologias digitais usadas lá são importadas.</p>",
    refs: [R.gastoUsp, R.carta, R.eurostack]
  }
];
