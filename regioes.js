/* Vínculo Parlamentar (nome provisório) — regiões de Minas Gerais.
   Divisão usada na busca por região: REGIÕES INTERMEDIÁRIAS do IBGE
   (Divisão Territorial Brasileira), 13 regiões em Minas Gerais.
   Fonte do agrupamento município -> região intermediária:
   API de Localidades do IBGE, consultada em 30/12/2026:
   https://servicodados.ibge.gov.br/api/v1/localidades/estados/MG/municipios?view=nivelado
   Casamento com os 853 municípios da base de Minas Gerais por nome
   normalizado (sem acento/caixa); 5 variantes ortográficas da base
   foram casadas manualmente com o nome oficial do IBGE:
   "Barao de Monte Alto" = Barão do Monte Alto; "Dona Eusebia" =
   Dona Euzébia; "Pingo d'Agua" = Pingo-d'Água; "Sao Thome das
   Letras" = São Tomé das Letras; "Sem Peixe" = Sem-Peixe.
   A API grafava a região 3106 como "Juíz de Fora"; exibimos a
   grafia usual "Juiz de Fora".
   Esta é a divisão usada em toda a frente comercial: mapa, busca
   por região, filtro do diretório de parlamentares, ficha,
   municípios, gestão, auditoria e relatórios. Na base incorporada
   (index.html, dataset.c), o segundo campo de cada município é o
   índice desta região, de 1 a 13, nesta mesma ordem.
   Base de MG homologada com o TSE (versão homologada-2026.1, conferido em 01/01/2027);
   demonstração com gestão salva só no aparelho, sem login. */
window.PAINEL_REGIOES = {
  divisao: 'Regiões intermediárias do IBGE (Minas Gerais)',
  fonte: 'IBGE, API de Localidades (Divisão Territorial Brasileira), consulta em 30/12/2026',
  fonteUrl: 'https://servicodados.ibge.gov.br/api/docs/localidades',
  regioes: [
    { id: 3101, nome: "Belo Horizonte", municipios: 74 },
    { id: 3102, nome: "Montes Claros", municipios: 86 },
    { id: 3103, nome: "Teófilo Otoni", municipios: 86 },
    { id: 3104, nome: "Governador Valadares", municipios: 58 },
    { id: 3105, nome: "Ipatinga", municipios: 44 },
    { id: 3106, nome: "Juiz de Fora", municipios: 146 },
    { id: 3107, nome: "Barbacena", municipios: 49 },
    { id: 3108, nome: "Varginha", municipios: 82 },
    { id: 3109, nome: "Pouso Alegre", municipios: 80 },
    { id: 3110, nome: "Uberaba", municipios: 29 },
    { id: 3111, nome: "Uberlândia", municipios: 24 },
    { id: 3112, nome: "Patos de Minas", municipios: 34 },
    { id: 3113, nome: "Divinópolis", municipios: 61 }
  ],
  /* Uma letra por município, na mesma ordem da base incorporada
     (dataset.c): 'a' = primeira região da lista acima, e assim
     por diante até 'm' = décima terceira. */
  municipioRegiao: [
    'kmffecjhccdiiifhgcdhhffgefcfifcgefafckffklmjhmhfclfcaiamciafgfgefaegcbcaffmhfbmfhaeihmlbiibflbeiaiae',
    'lblhaickaaffimiihchikbhhjjhhfkhdfgchakdbhfcggfecicahmimlhmjhhigkhfagcbimdkffcbfghbmfdjchgjifamiibaig',
    'ajgdiahbahadlecfgmimecchbgimlidbacihjfggcfeffddmchcledfifgdmfhkfhdbegfafbiifmkffihfccadafamlhacbbccd',
    'djcbjadbbdfidcdbkdhfbhfflhflfkiegjbbhaihbammhheibkheaaefekikadabbmcicfcahiidcjmimhmgcdkhjhachiebdbbm',
    'bgcfbaciceelbccdbafbhbclmbgllafigfbhmcfffjbfbhmchgcbbffdfmiadafeimfcdadfbfbalmcdfecibffbamahbkbhkchi',
    'bbmaaiffhdcelighbdeacjbhmaccbfbimfmffgiacbcbmmffcmmlhiaimfahbllffdcdcffmfibjaffmmjhecfefgmmebmjgiifb',
    'fmhjhifmfbcbfciigkhjfaclamgaeffgdglbahafcfgmflbeffdgffkfbcadjbcaefggbfdbcjafacdigfedijkhfafghfeaghff',
    'ccmbaafhgeedbmjffddlmechlhbibbgfdebbdfahadmicedfifhdfbhifedmhaihghgidafifficgdgficmlchbicacfiffdifbf',
    'jmadfceglfiifhahdkcifbejkcljlflehbhlbblbcjeaffciddffi'
  ].join('')
};
