# Vínculo Parlamentar (nome provisório) — versão comercial demonstrável

Versão demonstrável/vendável do Painel Parlamentar para o público mais
provável de adquirir o aplicativo, conforme o mapa por público e a
avaliação de produto de 30/12/2026: **assessorias militares/instituições**
(núcleo) e **consultorias/profissionais de relações institucionais**
(caminho mais rápido para os primeiros pagantes).

**Reformulada para apresentação (1.2), com mapa de Minas por região (1.3), sem vinculação institucional na frente (1.4) e com o filtro de regiões corrigido para as 13 regiões intermediárias do IBGE em toda a frente (1.5): mapa, diretório de parlamentares, ficha, municípios, gestão, auditoria e relatórios usam a mesma divisão, e a barra inferior traz “Regiões”, que leva direto ao mapa. Ainda não publicada nesta etapa.** O arquivo original de Patrick e a versão do piloto
em `~/workspace/painel-cbmmg/` não foram alterados.

## O que esta versão tem

- **Página apresentável por público:** abertura dizendo para quem é e qual dor resolve, busca por região como ação principal, leituras por público (assessoria, prefeitura, parlamentar, associação/consultoria), funcionalidades e planos com chamada para o piloto, antes do painel completo da demonstração.
- **Identidade de produto neutra:** nome de trabalho provisório
  **Vínculo Parlamentar**, marca genérica (pin territorial), tela de
  abertura apresentando a ferramenta para assessorias e profissionais.
  Nenhum brasão oficial é usado como marca do produto e nenhuma
  instituição aparece como padrão na frente: prefeitura, parlamentar
  e associação veem a região intermediária do IBGE como divisão em
  todos os filtros. Não há camada de renomeação de divisão antiga:
  a base incorporada já traz a região do IBGE de cada município.
  Restam apenas identificadores internos legados e invisíveis (ids
  de elementos e a chave de armazenamento da gestão no aparelho),
  mantidos para não perder registros de gestão já salvos; eles não
  aparecem na tela nem nos relatórios.
- **Configuração por cliente demonstrável:** `config.js` concentra
  instituição, estado, rótulo e lista das regiões do cliente, cor
  principal e planos-hipótese. O botão **Configurar cliente** permite
  testar a troca de identidade no navegador (salva só neste aparelho).
- **Mapa de Minas por região:** mapa clicável das 13 regiões
  intermediárias na seção “Comece pela região do estado” — tocar numa
  região abre a mesma leitura da lista (que continua como alternativa),
  com intensidade de cor pelos votos da região na base de demonstração,
  legenda e realce da região selecionada.
- **Busca e filtro por região do estado:** porta de entrada por uma das
  **13 regiões intermediárias do IBGE** em Minas Gerais, com o mesmo
  recorte no filtro do diretório de parlamentares (parlamentares com
  voto nos municípios da região), na ficha do parlamentar, na lista
  de municípios, no filtro e no resumo da gestão, na auditoria de
  cobertura e nos CSVs exportados (coluna `Regiao_IBGE`), com
  parlamentares com voto na região (ordenáveis por votos,
  participação, municípios com voto ou nome), municípios da região
  e gestão registrada filtrada pela região. Atalhos de leitura por
  público sobre a mesma base: **prefeitura** (município → parlamentares
  com vínculo pelo voto), **parlamentar** (posição e municípios fortes
  na região), **associação** (parlamentares da região dos associados) e
  **assessoria** (território pela região do estado).
- **Visão do público:** relacionamento territorial por região do estado,
  ficha do parlamentar, gestão de relacionamentos, demandas, projetos,
  emendas e entregas, e **Relatório para a chefia** exportável
  (imprimir/salvar em PDF ou baixar em HTML).
- **Apresentação comercial curta:** botão **Apresentação e planos** no
  painel e página própria `apresentacao.html` — dor que resolve,
  funcionalidades, planos-hipótese (Profissional R$ 9.600/ano,
  Institucional Essencial R$ 24.000/ano, Completo R$ 48.000/ano) e
  chamada para o piloto.
- **PWA instalável:** manifesto, ícones genéricos do produto, service
  worker offline após a primeira visita e convite de instalação sem
  trava de acesso, pronta para hospedar em HTTPS gratuito.

## Divisão regional e fonte

A busca por região usa as **regiões intermediárias do IBGE**
(Divisão Territorial Brasileira) — 13 em Minas Gerais: Belo Horizonte,
Montes Claros, Teófilo Otoni, Governador Valadares, Ipatinga,
Juiz de Fora, Barbacena, Varginha, Pouso Alegre, Uberaba, Uberlândia,
Patos de Minas e Divinópolis. O agrupamento município → região veio da
**API de Localidades do IBGE**, consultada em 30/12/2026
(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/MG/municipios?view=nivelado`;
documentação em `https://servicodados.ibge.gov.br/api/docs/localidades`),
casado com os 853 municípios da base por nome normalizado, com 5
variantes ortográficas casadas manualmente (detalhe em `regioes.js`).
Contagens conferidas: as 13 regiões somam os 853 municípios e os votos
regionais somam o total da base. Na base incorporada (`index.html`,
`dataset.c`), o segundo campo de cada município é o índice da região
intermediária, de 1 a 13, na ordem de `regioes.js`; é esse campo que
alimenta todos os filtros da frente comercial. A importação CSV aceita
a coluna opcional `Regiao_IBGE` (nome ou número de 1 a 13), conferida
com o cadastro do município. Os contornos do mapa vêm da **malha
oficial do IBGE (API de Malhas)**, qualidade mínima, consultada em
30/12/2026, uma requisição por região intermediária
(`https://servicodados.ibge.gov.br/api/v3/malhas/regioes-intermediarias/{codigo}?formato=application/vnd.geo+json&qualidade=minima`,
códigos 3101 a 3113; documentação em
`https://servicodados.ibge.gov.br/api/docs/malhas`), convertidos para
caminhos SVG leves em `mapa-mg.js` (projeção equirretangular com
correção de latitude e simplificação leve adicional). Contorno de
referência territorial, não é carta oficial. A região intermediária é a
divisão do estado, defensável para qualquer público. Em outro estado,
o agrupamento deve ser recarregado da mesma API na implantação.

## O que é demonstração (limites)

- **Base de exemplo de Minas Gerais:** 130 deputados, 853 municípios e
  13 regiões intermediárias do IBGE. Trocar instituição/estado/regiões na configuração
  muda identidade e rótulos, **não** a base de dados.
- **Votação não homologada com o TSE:** não usar como fonte oficial nem
  em apresentação externa como número definitivo.
- **Gestão vazia ou de exemplo, só neste aparelho:** sem login, sem
  banco compartilhado, sem backup automático. **Não cadastrar
  informação sigilosa.**
- **Nome e preços são provisórios/hipóteses** a validar com
  interlocutores reais; contato comercial ainda a definir.

## O que falta para vender

1. **Homologação da base com o TSE**, com fonte, data e versão exibidas,
   e rotina de atualização eleitoral e de bancada.
2. **Login, perfis, banco compartilhado e backup**, com dados segregados
   por cliente (inclusive multicliente para consultorias).
3. **Carga de dados por estado/instituição** para a configuração virar
   implantação de verdade, não só identidade.
4. **Jurídico e contábil:** titular e formato da empresa (Patrick não
   pode ter empresa em seu nome), compatibilidade com a função,
   conflito de interesse ao vender a instituições públicas, marca
   definitiva, contratos de licença/suporte e LGPD.
5. **Material de contratação:** descrição técnica do objeto, proposta
   padrão e documentos de habilitação para o processo do órgão.

## Arquivos

- `index.html` — painel demonstrável completo (base de exemplo MG)
- `apresentacao.html` — apresentação comercial curta, compartilhável
- `config.js` — configuração por cliente (editar por implantação)
- `regioes.js` — regiões intermediárias do IBGE e agrupamento dos 853 municípios (fonte no cabeçalho do arquivo)
- `mapa-mg.js` — contornos SVG das 13 regiões a partir da malha oficial do IBGE (fonte no cabeçalho do arquivo)
- `comercial.js` / `comercial.css` — abertura, busca por região, apresentação, configuração e relatório
- `manifest.webmanifest`, `sw.js`, `pwa.js`, `icons/`, `favicon.ico`, `404.html` — PWA e hospedagem

Para testar: sirva a pasta em HTTPS ou servidor local
(`python3 -m http.server`) e abra `index.html` ou `apresentacao.html`.
