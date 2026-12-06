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
  octoverse: { titulo: "GitHub. Octoverse: Commits, pushes, reach new highs in 2026 as developers build with agents, 28/10/2026", url: "https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/" },
  brasscom: { titulo: "Brasscom. Relatório Perspectivas do Mercado de Trabalho do Macrossetor TIC, maio de 2026", url: "https://brasscom.org.br/wp-content/uploads/2026/07/Relatorio-Pespectivas-do-Mercado-de-Trabalho-Apresentacao-v9.pdf" },
  nuvemGov: { titulo: "Convergência Digital. Governo lança nuvem soberana com Serpro e Dataprev sem abrir mão das big techs, 10/06/2025", url: "https://convergenciadigital.com.br/governo/governo-lanca-nuvem-soberana-com-serpro-e-dataprev-sem-abrir-mao-das-big-techs/" },
  serproNuvem: { titulo: "Serpro. Serpro lança Nuvem de Governo, 2023", url: "https://serpro.gov.br/menu/noticias/noticias-2023/serpro-lanca-nuvem-de-governo" },
  nuvemBrSerpro: { titulo: "Serpro. Serpro leva critérios de soberania e a experiência da Nuvem de Governo à Nuvem Brasileira, 21/08/2026", url: "https://www.serpro.gov.br/menu/noticias/noticias-2026/serpro-soberania-na-nuvem" },
  nuvemBrCorreio: { titulo: "Correio Braziliense. Governo avança na criação da 'nuvem brasileira', 23/08/2026", url: "https://www.correiobraziliense.com.br/economia/2026/08/7485341-nuvem-nacional-alternativa-propria.html" },
  nuvemBrOlhar: { titulo: "Olhar Digital. Governo brasileiro quer nuvem própria com controle sobre código e dados, 15/09/2026", url: "https://olhardigital.com.br/2026/09/15/pro/governo-brasileiro-quer-nuvem-propria-com-controle-sobre-codigo-e-dados/" },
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
  nucleoGoogle: { titulo: "Jeniffer Mendonça. Como o Google entrou de graça nas universidades públicas brasileiras e elas passaram a pagar milhões por seus serviços. Núcleo, 02/12/2026", url: "https://nucleo.jor.br/especiais/2026/12/02/como-o-google-entrou-de-graca-nas-universidades-publicas-brasileiras-e-elas-passaram-a-pagar-milhoes-por-seus-servicos/" },
  fiocruz: { titulo: "Sophia Vieira. Microsoft corta 98% do armazenamento de dados da Fiocruz. Outra Saúde (Outras Palavras), com base em reportagem do Núcleo, 20/03/2026", url: "https://outraspalavras.net/outrasaude/microsoft-corta-98-do-armazenamento-de-dados-fiocruz/" },
  ufjf: { titulo: "Olhar Digital. Google: do limite de dados em universidades à multa de quase R$ 1 milhão, 21/03/2024", url: "https://olhardigital.com.br/2024/03/21/pro/do-limite-de-dados-em-universidades-a-multa-de-quase-um-milhao-de-reais-ao-google/" },
  upi: { titulo: "CSIS. Ten Years of UPI: Implications of India's Digital Public Infrastructure for Data Protection, 01/05/2026", url: "https://www.csis.org/blogs/strategic-technologies-blog/ten-years-upi-implications-indias-digital-public-infrastructure" },
  dinamarca: { titulo: "Computing. Denmark's Digital Ministry shifts from Microsoft to LibreOffice in push for sovereignty and savings, 09/07/2025", url: "https://www.computing.co.uk/news/2025/denmark-digital-ministry-drops-microsoft" },
  tpi: { titulo: "EJIL: Talk!. Justice recoded: why it matters that the International Criminal Court embraced open source software and ditched Microsoft, 20/11/2025", url: "https://www.ejiltalk.org/justice-recoded-why-it-matters-that-the-international-criminal-court-embraced-open-source-software-and-ditched-microsoft/" },
  govbr: { titulo: "Agência Gov. Gov.br alcança a marca de 175 milhões de usuários, 24/03/2026", url: "https://agenciagov.ebc.com.br/noticias/202603/gov-br-alcanca-a-marca-de-175-milhoes-de-usuarios" },
  g20dpi: { titulo: "PNUD. G20 Digital Ministers Recognize Digital Public Infrastructure as an Accelerator of the SDGs, 19/08/2023", url: "https://www.undp.org/node/414761" },
  lc182: { titulo: "Lei Complementar nº 182/2021. Marco Legal das Startups (Contrato Público para Solução Inovadora)", url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp182.htm" },
  sabia3: { titulo: "Abonizio et al. Sabiá-3 Technical Report. arXiv, 2024 (revisão de 2025)", url: "https://arxiv.org/abs/2410.12049" },
  cbers: { titulo: "Revista Pesquisa FAPESP. A popularização das imagens de satélite, edição 106, dezembro de 2004", url: "https://revistapesquisa.fapesp.br/a-popularizacao-das-imagens-de-satelite/" },
  terrabrasilis: { titulo: "INPE. TerraBrasilis: dados abertos do PRODES e do DETER", url: "https://terrabrasilis.dpi.inpe.br/" },
  cpiDeter: { titulo: "Climate Policy Initiative / PUC-Rio. Conjunto de evidências sobre políticas de combate ao desmatamento (inclui Assunção, Gandour e Rocha, DETERring Deforestation in the Amazon, 2019)", url: "https://www.climatepolicyinitiative.org/pt-br/dataviz/conjunto-de-evidencias/" },
  landsat: { titulo: "Zhu et al. Benefits of the free and open Landsat data policy. Remote Sensing of Environment, 2019", url: "https://doi.org/10.1016/j.rse.2019.02.016" },
  apple: { titulo: "Euronews. Apple Intelligence rules out 2024 EU launch over antitrust laws, 25/06/2024", url: "https://www.euronews.com/business/2024/06/25/apple-intelligence-rules-out-2020-eu-launch-over-antitrust-laws" },
  magalu: { titulo: "Serpro. Serpro participa do lançamento da Magalu Cloud, 12/12/2023", url: "https://serpro.gov.br/menu/noticias/noticias-2023/serpro-lancamento-magalu-cloud" },
  fiocruzEtec: { titulo: "A Gazeta. Fiocruz divulga contrato de encomenda tecnológica para vacina, 29/10/2020", url: "https://www.agazeta.com.br/brasil/fiocruz-divulga-contrato-de-encomenda-tecnologica-para-vacina-1020" },
  cloudActWP: { titulo: "Departamento de Justiça dos EUA. Promoting Public Safety, Privacy, and the Rule of Law Around the World: The Purpose and Impact of the CLOUD Act (white paper), abril de 2019", url: "https://www.justice.gov/opa/press-release/file/1153446/download" },
  lei14133Planalto: { titulo: "Lei nº 14.133/2021. Lei de Licitações e Contratos Administrativos", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm" },
  dec11890: { titulo: "Decreto nº 11.890/2024. Regulamenta a margem de preferência do art. 26 da Lei nº 14.133/2021", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/d11890.htm" },
  anpdOrcamento: { titulo: "Convergência Digital. ANPD: sem dinheiro, agência pede orçamento urgente para ampliar quadro e atender ECA Digital, 04/11/2025", url: "https://convergenciadigital.com.br/governo/anpd-sem-dinheiro-agencia-pede-orcamento-urgente-para-ampliar-quadro-e-atender-eca-digital/" },
  pbiaFndct: { titulo: "Mobile Time. FNDCT terá nova linha de investimento para IA, 29/05/2025", url: "https://www.mobiletime.com.br/noticias/29/05/2025/fndct-ia-brasil/" },
  pbiaMcti: { titulo: "Mobile Time. PBIA precisa democratizar o acesso à IA, defende diretor do MCTI, 17/09/2025", url: "https://www.mobiletime.com.br/dow-jones/17/09/2025/pbia-mcti/" },
  aiAct: { titulo: "Regulamento (UE) 2024/1689. AI Act (Regulamento da Inteligência Artificial)", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng" },
  transparencia: { titulo: "Controladoria-Geral da União. Portal da Transparência do Governo Federal", url: "https://portaldatransparencia.gov.br/" },
  contratosPdf: { titulo: "Estudo \"Contratos, Códigos e Controle\" (USP, UnB e FGV), PDF completo em cópia hospedada pelo portal Biodiversidadla", url: "https://cdn.biodiversidadla.org/content/download/187169/1349307/file/Contratos%2C%20C%C3%B3digos%20e%20Controle.pdf" }
};

window.MITOS = [
  // linha 1
  {
    tema: "infra",
    mito: "O Brasil não tem gente nem empresas capazes de desenvolver tecnologia.",
    real: "Tem 10,2 milhões de devs no GitHub, a 4ª maior comunidade do mundo. O que falta é demanda e emprego formal.",
    detalhe: "<p>Segundo o relatório Octoverse 2026, do GitHub, o Brasil tem 10,2 milhões de desenvolvedores na plataforma e é a quarta maior comunidade do mundo. Só neste ano, foram 3,28 milhões de novos desenvolvedores brasileiros, o terceiro maior crescimento entre todos os países. O Brasil também é o quarto país que mais envia contribuições para repositórios públicos, onde fica a maior parte dos projetos de software livre.</p><p>A formação também cresce. O relatório mais recente da Brasscom (maio de 2026) contou 110.960 formados em cursos superiores de TIC em 2024, contra 69.750 em 2022, além de 12.930 formados na rede federal técnica. A conclusão do próprio relatório é que \"não falta gente, nem vaga\": o gargalo está na passagem da formação para o emprego formal, já que mais da metade do crescimento recente do setor foi em trabalho informal ou como MEI.</p><p>O Estado ainda tem empresas públicas de tecnologia, como Serpro e Dataprev, que operam sistemas críticos há décadas. O desafio não é falta de capacidade, e sim criar demanda qualificada e estável para reter esses talentos no país. E há diversas formas de o país induzir esse ecossistema digital: compras públicas que priorizem soluções nacionais e abertas, encomendas tecnológicas, investimento em pesquisa e desenvolvimento e financiamento permanente a tecnologias livres, como propõe a agenda Nosso Digital.</p>",
    refs: [R.octoverse, R.brasscom, R.serproNuvem, R.nosso4]
  },
  {
    tema: "nuvem",
    mito: "Nunca vamos dar conta da capacidade de processamento sem as big techs.",
    real: "Hoje dependemos delas, sim. Mas dá para começar pelos sistemas críticos e estratégicos, e isso já começou.",
    detalhe: "<p>É verdade que a maior parte da capacidade de nuvem usada no Brasil está nas mãos de poucas empresas estrangeiras. Mas soberania não exige trocar tudo de uma vez: o caminho é começar pelo que é crítico.</p><p>O primeiro passo foi a Nuvem de Governo, operada por Serpro e Dataprev, com mais de R$ 1 bilhão investido e capacidade para mais de 250 órgãos federais guardarem dados sensíveis. O limite: ela ainda usa equipamentos e contratos com AWS, Google, Huawei e Oracle instalados nos data centers das estatais. Os dados ficam no Brasil, mas parte da tecnologia e dos contratos continua presa a empresas de fora.</p><p>O passo seguinte é a Nuvem Brasileira, anunciada pelo governo federal em agosto de 2026 e conduzida por Ministério da Gestão, Serpro, BNDES e ABDI. A meta vai além do endereço dos dados: o país quer controlar o código, a operação e a jurisdição da infraestrutura. O modelo preferido é uma parceria entre o Serpro e empresas de capital majoritariamente nacional, com o governo como comprador inicial e a possibilidade de atender também o setor privado. \"Nossa maior preocupação é a jurisdição ser brasileira\", disse a ministra Esther Dweck, que admitiu usar tecnologia desenvolvida fora desde que o código seja totalmente aberto. A consulta ao mercado reuniu 270 participantes de 70 instituições.</p><p>O contraponto: a Nuvem Brasileira ainda precisa sair do papel. O edital para escolher os parceiros estava previsto para o fim de 2026, e o desenvolvimento deve levar cerca de dois anos depois da escolha dos parceiros. Especialistas lembram que esse tipo de infraestrutura custa bilhões, só se paga com volume de uso e continuará dependendo de equipamentos importados. Por isso, a sociedade civil pede um plano de migração progressiva dos sistemas críticos, com metas anuais, e que o nome \"soberana\" seja reservado a nuvens em que o país de fato controle a tecnologia.</p>",
    refs: [R.nuvemGov, R.nuvemBrSerpro, R.nuvemBrCorreio, R.nuvemBrOlhar, R.carta]
  },
  {
    tema: "dados",
    mito: "Dados abertos é dar nosso ouro de mão beijada.",
    real: "Dados públicos abertos alimentam inovação nacional, pesquisa, jornalismo e controle social.",
    detalhe: "<p>Dados públicos são produzidos com dinheiro público e, abertos, viram matéria-prima para empresas brasileiras, universidades, imprensa e sociedade civil. É isso que preveem a Lei de Acesso à Informação e a Política de Dados Abertos do Poder Executivo federal (Decreto 8.777/2016).</p><p>O exemplo brasileiro mais forte vem do INPE. Em 2004, o instituto passou a distribuir de graça, pela internet, as imagens do satélite sino-brasileiro CBERS. Em quatro meses, foram cerca de 40 mil imagens entregues a universidades, empresas, órgãos públicos e produtores rurais, contra cerca de 3 mil por ano quando eram vendidas. Os dados de desmatamento do PRODES e do DETER também são abertos e sustentam a fiscalização, a pesquisa, o jornalismo e o monitoramento feito pela sociedade civil. Pesquisadores da PUC-Rio estimaram que, sem o monitoramento por satélite e a fiscalização, a área desmatada na Amazônia entre 2007 e 2016 teria sido quase cinco vezes maior.</p><p>Os Estados Unidos seguiram caminho parecido em 2008, ao liberar gratuitamente as imagens do Landsat: os downloads dispararam, os usos se multiplicaram no governo, nas empresas e na sociedade civil, e a política inspirou o programa europeu Copernicus.</p><p>Na Europa, um estudo do portal oficial de dados da União Europeia estimou o mercado de dados abertos em € 184 bilhões em 2019, com projeção de até € 334 bilhões em 2025.</p><p>Quem tem mais a perder com dados fechados são as empresas e pesquisadores locais, que não têm os enormes acervos privados das grandes plataformas. Abrir dados públicos, com proteção aos dados pessoais, é uma forma de equilibrar o jogo.</p>",
    refs: [R.lai, R.dec8777, R.cbers, R.terrabrasilis, R.cpiDeter, R.landsat, R.edp]
  },
  {
    tema: "estado",
    mito: "O Estado não sabe construir tecnologia.",
    real: "O Pix foi criado e é operado pelo Banco Central. Em 2025, já era usado por 148 milhões de pessoas.",
    detalhe: "<p>O Pix é uma infraestrutura pública de pagamentos criada, operada e regulada pelo Banco Central. O projeto começou em 2018 e foi lançado em novembro de 2020. Em 2021, já era o meio de pagamento mais usado do país em número de transações.</p><p>Em dezembro de 2025, 148 milhões de pessoas fizeram ou receberam ao menos um Pix, cerca de 86% da população adulta, segundo o Banco Central. Em 2025, o sistema movimentou mais de R$ 35 trilhões.</p><p>O contraponto: o Estado também tem sistemas lentos, caros e que falham. O Pix deu certo por razões que podem ser repetidas: uma equipe técnica própria e estável, um mandato claro, padrões abertos e poder de regular o mercado. É a prova de que o Estado brasileiro pode construir tecnologia de ponta quando investe em capacidade própria.</p>",
    refs: [R.pixScielo, R.pixGestao, R.pixBC]
  },
  {
    tema: "ia",
    mito: "IA brasileira é impossível: não dá para competir com as gigantes.",
    real: "Não é preciso vencer uma corrida de tamanho: modelos treinados em português já rivalizam com os de ponta.",
    detalhe: "<p>Pesquisadores brasileiros mostraram, com a família de modelos Sabiá, que continuar o treinamento de modelos abertos estrangeiros (como o LLaMA) com textos em português, usando 3% ou menos do orçamento original, gerou resultados melhores que modelos multilíngues de tamanho parecido em 14 testes em português.</p><p>A geração seguinte foi além. Segundo o relatório técnico do Sabiá-3, o modelo tem desempenho médio equivalente ao de modelos de ponta em tarefas em português e sobre o Brasil, com custo por token três a quatro vezes menor. Os autores atribuem boa parte do ganho ao conhecimento sobre o contexto local: leis, instituições, cultura e problemas brasileiros.</p><p>O contraponto: modelos de ponta exigem muito poder computacional, e o Brasil ainda precisa investir em infraestrutura e dados de qualidade. Mas IA soberana não significa construir tudo do zero, e sim ter capacidade própria para o que é estratégico. A Carta pela Soberania Digital inclui a IA brasileira, a infraestrutura federada e a indústria nacional de chips entre as tecnologias em que o país deve investir.</p>",
    refs: [R.sabia, R.sabia3, R.carta]
  },
  // linha 2
  {
    tema: "eco",
    mito: "Soberania digital é protecionismo: é fechar o país.",
    real: "Soberania é ter capacidade de escolha. A proposta é uma pilha tecnológica aberta e interoperável, não um muro.",
    detalhe: "<p>A proposta EuroStack, coordenada por Francesca Bria, defende uma infraestrutura digital europeia em camadas (chips, redes, nuvem, software, dados e IA) baseada em padrões abertos, código aberto e federação entre fornecedores.</p><p>A ideia não é proibir tecnologia estrangeira, mas evitar que um país fique sem alternativa quando um fornecedor muda preço, regra ou política. Ter opções próprias também melhora a posição de negociação com quem vem de fora.</p><p>A Nuvem de Governo brasileira mostra isso na prática: usa tecnologia de empresas estrangeiras, mas instalada nos data centers de Serpro e Dataprev e sob controle de estatais brasileiras. Soberania tem a ver com quem controla, não com fechar fronteiras.</p><p>A agenda Nosso Digital, construída por mais de 64 organizações, segue a mesma linha: propõe usar encomendas públicas para estimular IA nacional, sistemas abertos e data centers sustentáveis \"sem recorrer a reserva de mercado ou barreiras protecionistas\".</p>",
    refs: [R.eurostack, R.eurostackAiNow, R.nuvemGov, R.nosso4]
  },
  {
    tema: "infra",
    mito: "Infraestrutura digital é coisa de empresa privada. O Estado só precisa contratar.",
    real: "Identidade, pagamentos e troca de dados são infraestrutura pública, como estradas. Veja o gov.br e o Pix.",
    detalhe: "<p>Assim como estradas e redes de energia, alguns sistemas digitais são a base sobre a qual todo o resto funciona: identidade digital, pagamentos e troca de dados entre órgãos e empresas. Em 2023, os ministros digitais do G20 descreveram essa infraestrutura pública digital como sistemas compartilhados, seguros, interoperáveis e baseados em padrões abertos, com governança voltada ao interesse público.</p><p>O Brasil tem exemplos fortes. O gov.br chegou a 175 milhões de contas em março de 2026, com mais de 4.600 serviços federais e 8.700 serviços estaduais e municipais. O Pix, do Banco Central, mostrou que uma infraestrutura pública e aberta pode conviver com bancos e fintechs, que oferecem seus serviços sobre ela. A Índia seguiu o mesmo caminho com a IndiaStack, mas o Brasil pode fazer ainda melhor, seguindo padrões de direitos humanos e participação social.</p><p>O contraponto: ser público não basta. Se essas infraestruturas forem montadas sobre componentes fechados ou nuvens sob outra jurisdição, a dependência só muda de lugar. Por isso, a sociedade civil pede infraestruturas públicas com tecnologias livres e governança democrática. Além de serem transparentes e auditáveis, elas permitem que a sociedade civil e empresas que atuem com software livre participem dessa construção e evolução da tecnologia. E também podem ser apropriadas por estados e municípios, além de objeto de cooperação internacional.</p>",
    refs: [R.g20dpi, R.govbr, R.pixScielo, R.upi, R.decalogo]
  },
  {
    tema: "nuvem",
    mito: "Se o servidor está no Brasil, o dado está protegido pela lei brasileira.",
    real: "Não necessariamente. Uma lei dos EUA permite pedir dados a empresas americanas onde quer que estejam.",
    detalhe: "<p>O CLOUD Act, aprovado nos Estados Unidos em 2018, deixou claro que empresas sob jurisdição americana devem entregar dados que estejam sob seu controle quando houver ordem judicial, \"independentemente de estarem localizados dentro ou fora dos Estados Unidos\", segundo o próprio Departamento de Justiça.</p><p>A lei prevê que a empresa conteste a ordem quando houver conflito com a lei de outro país, e os tribunais americanos então pesam os interesses envolvidos. Ou seja, a questão é disputada, e a última palavra fica com um juiz dos EUA, não com a lei brasileira.</p><p>Por isso, a localização física do data center não basta. Importa também quem controla o serviço e a qual jurisdição essa empresa responde. É por esse motivo que debates sobre nuvem soberana falam em controle e governança, e não só em endereço.</p>",
    refs: [R.cloudActWP, R.cloudAct]
  },
  {
    tema: "dados",
    mito: "Nossos dados já estão todos lá fora. Não adianta mais nada.",
    real: "Adianta. A transferência internacional de dados pessoais tem regras no Brasil, e elas podem ser exigidas.",
    detalhe: "<p>A LGPD só permite enviar dados pessoais para fora do país em situações específicas. Em 2024, a ANPD publicou a Resolução nº 19, que detalha esses mecanismos: decisões de adequação, cláusulas contratuais padrão e normas corporativas globais, entre outros. Em 2026, a ANPD reconheceu a União Europeia como destino com proteção adequada (Resolução nº 32/2026).</p><p>O contraponto: regra só funciona com fiscalização. Em outubro de 2025, a ANPD pediu R$ 38,9 milhões para manter suas atividades e cumprir novas obrigações legais, enquanto o orçamento previsto para 2026 era de R$ 15,6 milhões. A agência tinha 216 servidores e colaboradores para fiscalizar um país inteiro.</p><p>Isso não resolve tudo, mas mostra que o cenário não está perdido: há instrumentos legais para exigir transparência e garantias de quem trata dados de brasileiros. Falta dar à autoridade estrutura para usá-los.</p>",
    refs: [R.lgpd, R.anpd, R.anpdOrcamento]
  },
  {
    tema: "estado",
    mito: "O governo é obrigado a comprar sempre o mais barato.",
    real: "Não. A lei de licitações permite preferência para produtos nacionais e tecnologia feita no país.",
    detalhe: "<p>A Lei nº 14.133/2021 (art. 26) permite margem de preferência de até 10% para bens e serviços nacionais e de até 20% quando resultam de desenvolvimento tecnológico e inovação feitos no Brasil. O Decreto nº 11.890/2024 regulamentou o uso dessas margens, que precisam ser definidas para cada tipo de produto ou serviço.</p><p>Para sistemas estratégicos de tecnologia da informação e comunicação, a lei vai além: a licitação pode ser restrita a bens e serviços com tecnologia desenvolvida no país (§ 7º).</p><p>O contraponto: a ferramenta existe, mas não se usa sozinha. Depende de decisão política, de regulamentação por setor e de órgãos com capacidade técnica para especificar o que querem comprar. O poder de compra do Estado é uma das ferramentas mais fortes de política industrial, e ainda é pouco explorado em tecnologia.</p>",
    refs: [R.lei14133Planalto, R.lei14133, R.dec11890]
  },
  // linha 3 (a casa do meio é livre)
  {
    tema: "ia",
    mito: "O plano brasileiro de IA é só papel: o dinheiro não sai.",
    real: "O plano prevê R$ 23 bilhões, e parte já está em execução. Mas falta transparência sobre os gastos e regulação.",
    detalhe: "<p>O Plano Brasileiro de Inteligência Artificial (PBIA), apresentado pelo MCTI em 2024, prevê cerca de R$ 23 bilhões em investimentos até 2028, divididos em cinco eixos: infraestrutura, formação, serviços públicos, inovação empresarial e regulação. Entre as ações está um supercomputador de R$ 1,8 bilhão.</p><p>Mais da metade do valor, R$ 12,7 bilhões, é crédito via Finep e BNDES, e em 2025 o FNDCT aprovou uma linha própria para IA. O MCTI afirma que grande parte dos recursos já está sendo aplicada, mas não há um painel público que mostre quanto foi gasto e em quê.</p><p>O contraponto, então, tem fundamento: plano não é execução, e a regulação também segue pendente. O marco legal da IA (PL 2338/2023) foi aprovado pelo Senado em dezembro de 2024, mas segue em análise na comissão especial da Câmara. Também importa em que tipo de IA o país aposta: a agenda Nosso Digital propõe incentivar modelos abertos, que possam ser auditados e adaptados, em vez de alugar sistemas fechados.</p>",
    refs: [R.pbia, R.pbiaFndct, R.pbiaMcti, R.pl2338Camara, R.nosso4]
  },
  {
    tema: "eco",
    mito: "Não dá para regular as big techs: elas simplesmente vão embora.",
    real: "A União Europeia regula as grandes plataformas desde 2022, e elas continuam lá. O Brasil discute regras parecidas.",
    detalhe: "<p>A Lei dos Mercados Digitais da União Europeia (Digital Markets Act, 2022) impõe obrigações às grandes plataformas, chamadas de \"gatekeepers\", como interoperabilidade e proibição de favorecer os próprios produtos.</p><p>O contraponto: as empresas reagem. Em 2024, a Apple adiou o lançamento de seus recursos de IA na União Europeia, citando as regras da DMA. Mas adiar um produto é muito diferente de ir embora: as grandes plataformas seguem operando no mercado europeu. Mercados do tamanho do europeu e do brasileiro são grandes demais para serem abandonados.</p><p>No Brasil, o governo enviou ao Congresso em 2025 o PL 4675/2025, que permite ao Cade designar plataformas de \"relevância sistêmica\" e impor deveres como portabilidade de dados e acesso justo, com uma nova Superintendência de Mercados Digitais. A aprovação do projeto é uma das propostas da agenda Nosso Digital.</p>",
    refs: [R.dma, R.apple, R.pl4675, R.nosso4]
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
    mito: "Nuvem estrangeira é sempre mais barata.",
    real: "Entrar é barato; sair, caro. O regulador britânico achou taxas de saída e regras de licença que prendem clientes.",
    detalhe: "<p>A autoridade de concorrência do Reino Unido (CMA) investigou o mercado de nuvem e encontrou problemas: taxas cobradas para retirar os dados de um provedor, barreiras técnicas de interoperabilidade e regras de licenciamento de software da Microsoft que encarecem o uso de nuvens concorrentes. Tudo isso dificulta a troca de fornecedor.</p><p>O preço de entrada, portanto, conta só parte da história. Quando o cliente fica preso (o chamado lock-in), o fornecedor ganha poder para mudar condições e reajustar preços, como mostra o caso da Fiocruz no card sobre ferramentas de big tech na universidade.</p><p>Alternativa nacional não precisa ser mais cara. Na apresentação da Nuvem de Governo, o governo afirmou que os preços são compatíveis com os de mercado. Contratos públicos de nuvem devem prever portabilidade e saída desde o início, e o Decálogo para Soberania Digital propõe vedar contratos que impeçam portabilidade ou auditoria.</p>",
    refs: [R.cma, R.nuvemGov, R.decalogo]
  },
  // linha 4
  {
    tema: "estado",
    mito: "Estados e municípios não têm nada a ver com soberania digital.",
    real: "Têm, e muito: compram tecnologia todos os dias. Fortalecer o software público é fortalecer estados e municípios.",
    detalhe: "<p>Estados e municípios compram muita tecnologia, e as regras de margem de preferência da Lei nº 14.133/2021 valem para todos os entes. Há precedente forte: a lei estadual 11.871, do Rio Grande do Sul, manda priorizar sistemas abertos nas compras públicas, e o STF a considerou constitucional por unanimidade em 2015.</p><p>O contraponto: o Portal do Software Público Brasileiro, criado para compartilhar soluções livres entre órgãos públicos, foi perdendo força. Um estudo de 2019 já apontava que o portal estava na fase final de seu ciclo de vida, e as políticas federais de incentivo ao software livre foram desmontadas a partir de 2016. Retomá-lo exige investimento forte, e o Decálogo para Soberania Digital pede justamente essa retomada.</p><p>Lá fora, há exemplos de governos regionais liderando: o estado alemão de Schleswig-Holstein anunciou em 2024 a migração de cerca de 30 mil computadores para Linux e LibreOffice, citando soberania digital.</p>",
    refs: [R.lei14133, R.leiRS, R.spbCiclo, R.slBrasilia, R.decalogo, R.sh]
  },
  {
    tema: "dados",
    mito: "Proteger dados pessoais e abrir dados públicos são coisas opostas.",
    real: "São complementares: a LGPD protege as pessoas, e a transparência fiscaliza o Estado.",
    detalhe: "<p>A LGPD (Lei 13.709/2018) protege dados pessoais. A Lei de Acesso à Informação (Lei 12.527/2011) garante transparência sobre o que o Estado faz. Uma não anula a outra.</p><p>Boas políticas de dados abertos publicam informações sobre contratos, orçamentos, serviços e políticas públicas, e anonimizam ou deixam de fora o que identifica pessoas. O Portal da Transparência do governo federal, por exemplo, publica gastos, contratos e convênios sem expor a vida privada de cidadãos.</p><p>As duas coisas são parte da soberania digital: decidir quem pode usar os dados das pessoas, e garantir que a sociedade possa ver, por exemplo, quanto o Estado gasta com tecnologia e com quais empresas.</p>",
    refs: [R.lgpd, R.lai, R.dec8777, R.transparencia]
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
    real: "Muda. Foi uma encomenda tecnológica que trouxe para a Fiocruz a tecnologia da vacina contra a covid.",
    detalhe: "<p>O setor público brasileiro gastou mais de R$ 10 bilhões em um único ano (de junho de 2024 a junho de 2025) com tecnologia de empresas estrangeiras. Um comprador desse tamanho não é neutro: o que ele escolhe comprar molda o mercado.</p><p>Há exemplo recente de compra pública usada para ganhar capacidade. Em 2020, a Fiocruz assinou com a AstraZeneca um contrato de encomenda tecnológica para a vacina contra a covid-19: 100,4 milhões de doses a US$ 3,16 cada, com transferência integral da tecnologia para Bio-Manguinhos. O país não comprou só um produto, comprou o conhecimento para produzi-lo.</p><p>A lei já permite fazer o mesmo em tecnologia digital. O Marco Legal das Startups (Lei Complementar 182/2021) criou o Contrato Público para Solução Inovadora (CPSI), que permite ao poder público testar e contratar soluções que ainda não existem prontas no mercado. A agenda Nosso Digital propõe usar as compras públicas para promover interoperabilidade, software livre e produção nacional.</p>",
    refs: [R.gastoUsp, R.fiocruzEtec, R.lc182, R.nosso]
  },
  {
    tema: "infra",
    mito: "Software livre é inseguro e ninguém mantém.",
    real: "Código aberto pode ser auditado por qualquer um. O Pix usa tecnologia aberta, e há países financiando sua manutenção.",
    detalhe: "<p>Segurança não vem de esconder o código. Software livre pode ser inspecionado por qualquer pessoa, inclusive por equipes do próprio governo, o que permite encontrar e corrigir falhas e verificar que não há funções escondidas. Com software fechado, é preciso confiar no fornecedor.</p><p>Isso não significa que software livre seja seguro automaticamente. Casos como a falha Log4Shell mostraram que componentes abertos muito usados precisam de cuidado contínuo, e a agência de cibersegurança dos EUA (CISA) lançou em 2023 um plano para fortalecer a segurança desse ecossistema.</p><p>A resposta é investir em manutenção. A Alemanha criou em 2022 o Sovereign Tech Fund, hoje Sovereign Tech Agency, para financiar componentes abertos dos quais toda a infraestrutura digital depende. A Comissão Europeia tem estratégia própria de software livre. No Brasil, o Pix roda sobre tecnologias abertas como Apache Kafka e Kubernetes, segundo estudo de caso da fornecedora Red Hat, e a agenda Nosso Digital propõe financiamento permanente para tecnologias livres.</p>",
    refs: [R.cisa, R.stf, R.ecOss, R.pixRedHat, R.nosso]
  },
  // linha 5
  {
    tema: "nuvem",
    mito: "Só três empresas no mundo sabem fazer nuvem. Não há alternativa.",
    real: "A concentração é real, mas há alternativas: o Brasil já tem nuvem de governo e até nuvem comercial nacional.",
    detalhe: "<p>Segundo a EuroStack, Amazon, Microsoft e Google dominam quase 70% do mercado europeu de infraestrutura de nuvem, enquanto o maior provedor europeu tem apenas 2%. A concentração é real.</p><p>Mas há alternativas sendo construídas. No Brasil, Serpro e Dataprev operam a Nuvem de Governo para dados sensíveis de órgãos federais. No mercado privado, a Magalu Cloud foi lançada em dezembro de 2023 como uma nuvem de grande escala 100% brasileira.</p><p>O contraponto: essas opções ainda são pequenas perto das gigantes. A resposta proposta não é copiá-las, mas montar uma nuvem soberana federada, com padrões abertos, interoperabilidade e compras públicas que deem escala a fornecedores locais. Concentração de mercado é resultado de escolhas, e escolhas podem mudar.</p>",
    refs: [R.eurostack, R.serproNuvem, R.magalu]
  },
  {
    tema: "estado",
    mito: "Soberania digital é modismo. Logo passa.",
    real: "Não é moda: da Índia à Dinamarca, governos e tribunais internacionais estão reduzindo a dependência de big techs.",
    detalhe: "<p>A Índia construiu sua própria infraestrutura pública digital, a IndiaStack, que reúne identidade digital, dados e o sistema de pagamentos UPI. O projeto completou dez anos: só em fevereiro de 2026, o UPI processou 16,6 bilhões de transações, e o país exige que dados sensíveis fiquem em servidores nacionais.</p><p>Em 2025, o Ministério da Digitalização da Dinamarca começou a trocar o Microsoft Office pelo LibreOffice. A ministra disse que o país nunca deve depender tanto de tão poucos a ponto de não poder agir livremente. Copenhague e Aarhus anunciaram planos parecidos.</p><p>O Tribunal Penal Internacional decidiu trocar o pacote da Microsoft pelo openDesk, de código aberto, depois de sofrer sanções do governo dos EUA em 2025. Não é uma tendência passageira: é a resposta a riscos concretos de depender de fornecedores sujeitos a outra jurisdição.</p>",
    refs: [R.upi, R.dinamarca, R.tpi]
  },
  {
    tema: "dados",
    mito: "Ferramenta de big tech na escola e na universidade sai barata.",
    real: "Entrou de graça. Hoje 25 universidades federais pagam ao Google: R$ 35,8 milhões em seis anos.",
    detalhe: "<p>O projeto Educação Vigiada, criado por pesquisadores da UFPA, da UnB e de organizações da sociedade civil, mapeou universidades, institutos federais e secretarias de educação e encontrou mais de 70% delas usando e-mail, armazenamento e ferramentas de Google ou Microsoft.</p><p>O Google entrou de graça, com a promessa de armazenamento ilimitado. Hoje, seus serviços estão em 65 das 69 universidades federais (94%), segundo levantamento do Núcleo publicado em dezembro de 2026. Quarenta usam a versão gratuita e 25 passaram a pagar, somando R$ 35,8 milhões em seis anos. Em 21 desses casos, a contratação foi feita por intermédio da RNP, organização ligada ao MCTI.</p><p>O padrão se repete: a ferramenta chega de graça, a instituição migra tudo para ela e, depois, as condições mudam. Em 2021, o Google anunciou um limite de 100 terabytes por instituição. Na UFJF, as 14 mil contas gratuitas abertas desde 2007 ocupavam cerca de 700 terabytes. O Procon de Juiz de Fora multou a empresa em R$ 964 mil por propaganda enganosa, mas a multa foi anulada pela Justiça mineira em 2026 (o Procon recorre). As contas foram encerradas no fim de 2024, alunos e ex-alunos perderam anos de trabalho acadêmico, e a universidade passou a pagar pelas licenças.</p><p>Na Fiocruz, a Microsoft reduziu o espaço disponível de 30 petabytes para 730 terabytes, um corte de quase 98%. Ao mesmo tempo, o contrato de licenças subiu de R$ 8,6 milhões em 2024 para R$ 11,6 milhões em 2025, segundo reportagem do Núcleo. Dados de pesquisa em saúde pública ficam à mercê da estratégia comercial de uma empresa estrangeira.</p><p>Há alternativa. O Centro de Computação Científica e Software Livre da UFPR mantém um data center próprio de 1 petabyte, dez vezes o limite que o Google impôs a cada universidade, com e-mail próprio e ferramentas livres como Nextcloud e Matrix. O grupo testa com cinco mil estudantes um piloto para substituir os serviços contratados da Microsoft.</p><p>O Decálogo para Soberania Digital propõe vedar a substituição da infraestrutura própria das universidades públicas por plataformas \"gratuitas\" que capturam dados, e garantir infraestrutura pública para ensino e pesquisa.</p>",
    refs: [R.eduVigiada, R.nucleoGoogle, R.fiocruz, R.decalogo]
  },
  {
    tema: "ia",
    mito: "Regular a inteligência artificial vai matar a inovação.",
    real: "Regras claras dão segurança para quem desenvolve e para quem usa. A Europa já regula, e o Senado aprovou um marco.",
    detalhe: "<p>A União Europeia aprovou em 2024 o AI Act, primeira lei ampla sobre inteligência artificial, com obrigações que crescem conforme o risco de cada uso e aplicação gradual ao longo de vários anos.</p><p>No Brasil, o Senado aprovou em dezembro de 2024 o PL 2338/2023, que segue a mesma lógica de obrigações proporcionais ao risco. O texto segue em análise na comissão especial da Câmara.</p><p>Regras previsíveis ajudam empresas nacionais a competir em condições iguais com as estrangeiras e protegem direitos de quem é afetado pelos sistemas. Como lembra a agenda Nosso Digital, sistemas de IA já decidem sobre crédito, emprego e segurança pública. Por isso precisam prestar contas.</p>",
    refs: [R.aiAct, R.pl2338, R.pl2338Camara, R.nosso]
  },
  {
    tema: "eco",
    mito: "Depender de tecnologia de fora não custa nada.",
    real: "Custa caro: o setor público gastou ao menos R$ 23 bilhões com tecnologia estrangeira desde 2014.",
    detalhe: "<p>Um estudo de pesquisadores da USP, da UnB e da FGV, intitulado \"Contratos, Códigos e Controle\", estimou que União, estados e municípios gastaram no mínimo R$ 23 bilhões entre 2014 e 2025 com licenças, nuvem e outros produtos de tecnologia de empresas estrangeiras. Só entre junho de 2024 e junho de 2025 foram R$ 10,35 bilhões. Microsoft, Oracle, Google e Red Hat lideram a lista.</p><p>É dinheiro público que poderia financiar pesquisa, empresas e cooperativas brasileiras. A Carta pela Soberania Digital pede que o dinheiro público deixe de financiar o poder das big techs e passe a priorizar arranjos tecnológicos nacionais.</p><p>A Europa vive dilema parecido: segundo a EuroStack, mais de 80% das tecnologias digitais usadas lá são importadas.</p>",
    refs: [R.gastoUsp, R.contratosPdf, R.carta, R.eurostack]
  }
];
