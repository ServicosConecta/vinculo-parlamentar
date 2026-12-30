# Vínculo Parlamentar (nome provisório) — versão comercial demonstrável

Versão demonstrável/vendável do Painel Parlamentar para o público mais
provável de adquirir o aplicativo, conforme o mapa por público e a
avaliação de produto de 30/12/2026: **assessorias militares/instituições**
(núcleo) e **consultorias/profissionais de relações institucionais**
(caminho mais rápido para os primeiros pagantes).

**Não publicada.** O arquivo original de Patrick e a versão do piloto
em `~/workspace/painel-cbmmg/` não foram alterados.

## O que esta versão tem

- **Identidade de produto neutra:** nome de trabalho provisório
  **Vínculo Parlamentar**, marca genérica (pin territorial), tela de
  abertura apresentando a ferramenta para assessorias e profissionais.
  Nenhum brasão oficial é usado como marca do produto; o CBMMG aparece
  apenas como instituição da base de exemplo.
- **Configuração por cliente demonstrável:** `config.js` concentra
  instituição, estado, rótulo e lista das regiões/comandos, cor
  principal e planos-hipótese. O botão **Configurar cliente** permite
  testar a troca de identidade no navegador (salva só neste aparelho).
- **Visão do público:** relacionamento territorial por região/comando,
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

## O que é demonstração (limites)

- **Base de exemplo de Minas Gerais:** 130 deputados, 853 municípios e
  6 COBs do CBMMG. Trocar instituição/estado/regiões na configuração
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
- `comercial.js` / `comercial.css` — abertura, apresentação, configuração e relatório
- `manifest.webmanifest`, `sw.js`, `pwa.js`, `icons/`, `favicon.ico`, `404.html` — PWA e hospedagem

Para testar: sirva a pasta em HTTPS ou servidor local
(`python3 -m http.server`) e abra `index.html` ou `apresentacao.html`.
