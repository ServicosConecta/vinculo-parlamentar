/* ============================================================
   VÍNCULO PARLAMENTAR (nome provisório) — configuração do cliente
   ------------------------------------------------------------
   Este é o arquivo de configuração por cliente da demonstração.
   Para implantar em outra instituição, edite os valores abaixo:
   instituição, estado, rótulo e lista das regiões e a
   cor principal. A tela "Configurar cliente" do painel também
   permite testar essas trocas no navegador (ficam salvas só
   neste aparelho e prevalecem sobre este arquivo).

   ATENÇÃO — limite da demonstração: trocar instituição, estado
   e regiões aqui muda a identidade e os rótulos exibidos, mas a
   BASE DE DADOS continua sendo a de exemplo (Minas Gerais,
   130 deputados, 853 municípios, 13 regiões intermediárias do
   IBGE em todos os filtros, na ficha, na gestão e nos relatórios).
   Carregar a
   base de outro estado/instituição exige a carga de dados do
   TSE e a homologação previstas para a versão comercial.
   ============================================================ */
window.PAINEL_CONFIG = {
  produto: {
    nome: 'Vínculo Parlamentar',
    nomeProvisorio: true,
    slogan: 'Relacionamento territorial e gestão parlamentar para assessorias e profissionais de relações institucionais',
    versao: 'Demonstração comercial 1.5 · 30/12/2026'
  },
  cliente: {
    instituicao: 'Instituição demonstrativa',
    estado: 'Minas Gerais',
    uf: 'MG',
    regioesRotulo: 'Regiões intermediárias do IBGE (Minas Gerais)',
    regioes: [
      'Belo Horizonte',
      'Montes Claros',
      'Teófilo Otoni',
      'Governador Valadares',
      'Ipatinga',
      'Juiz de Fora',
      'Barbacena',
      'Varginha',
      'Pouso Alegre',
      'Uberaba',
      'Uberlândia',
      'Patos de Minas',
      'Divinópolis'
    ],
    corPrimaria: '#123a5f',
    corSecundaria: '#0d2c49'
  },
  demonstracao: {
    ativa: true,
    baseExemplo: 'Minas Gerais — 130 deputados, 853 municípios e 13 regiões intermediárias do IBGE',
    avisos: [
      'Votação de demonstração, não homologada com o TSE: não usar como fonte oficial.',
      'Gestão vazia ou com registros de exemplo neste aparelho, sem login e sem banco compartilhado.',
      'Não cadastre informação sigilosa nesta demonstração.'
    ]
  },
  planosHipotese: [
    { nome: 'Profissional', publico: 'Consultor, autônomo ou associação pequena', precoAno: 9600 },
    { nome: 'Institucional Essencial', publico: 'Assessoria de corporação ou órgão, 1 estado', precoAno: 24000 },
    { nome: 'Institucional Completo', publico: 'Gestão completa, relatórios e suporte prioritário', precoAno: 48000 }
  ]
};
