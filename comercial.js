/* Vínculo Parlamentar (nome provisório) — camada comercial demonstrável.
   Abertura do produto, apresentação/planos, configuração por cliente
   (identidade e rótulos) e relatório para a chefia.
   Não altera a base de dados (MG, homologada-2026.1) nem envia dado algum. */
(() => {
  'use strict';
  const base = window.PAINEL_CONFIG || {};
  const LS_KEY = 'vinculo-parlamentar-config-demo';
  const SS_KEY = 'vinculo-parlamentar-entrou';
  let override = {};
  try { override = JSON.parse(localStorage.getItem(LS_KEY) || '{}') || {}; } catch (e) { override = {}; }
  const cfg = {
    produto: Object.assign({}, base.produto),
    cliente: Object.assign({}, base.cliente, override.cliente || {}),
    demonstracao: base.demonstracao || {},
    planosHipotese: base.planosHipotese || []
  };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (v) => 'R$ ' + Number(v || 0).toLocaleString('pt-BR') + '/ano';
  const mark = '<svg width="34" height="34" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4c7 0 12 5 12 11.4C36 24 24 38 24 38S12 24 12 15.4C12 9 17 4 24 4z" fill="#c9a227"/><circle cx="24" cy="15.5" r="5" fill="#123a5f"/><rect x="10" y="40" width="28" height="3.4" rx="1.7" fill="#fff"/></svg>';

  function applyIdentity() {
    const c = cfg.cliente;
    document.title = cfg.produto.nome + ' · ' + c.instituicao + ' — demonstração';
    const name = document.querySelector('.headername');
    if (name) name.textContent = cfg.produto.nome;
    const sub = document.querySelector('.headersub');
    if (sub) sub.textContent = c.instituicao + ' · ' + c.estado + ' · demonstração';
    const kicker = document.querySelector('.preview-kicker');
    if (kicker) kicker.textContent = 'ASSESSORIAS E RELAÇÕES INSTITUCIONAIS · ' + String(c.estado || '').toUpperCase() + ' · BASE HOMOLOGADA COM O TSE';
    const root = document.documentElement.style;
    if (c.corPrimaria) root.setProperty('--red', c.corPrimaria);
    if (c.corSecundaria) root.setProperty('--red2', c.corSecundaria);
    const header = document.querySelector('header');
    if (header && c.corPrimaria && c.corSecundaria) {
      header.style.background = 'linear-gradient(115deg,' + c.corSecundaria + ',' + c.corPrimaria + ')';
    }
  }

  function overlay(html, label) {
    closeOverlay();
    const ov = document.createElement('div');
    ov.className = 'vp-overlay';
    ov.id = 'vp-overlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', label);
    ov.innerHTML = '<div class="vp-sheet">' + html + '</div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', (e) => { if (e.target === ov) closeOverlay(); });
    const first = ov.querySelector('button,a,input,textarea');
    if (first) first.focus();
    return ov;
  }
  function closeOverlay() {
    const ov = document.getElementById('vp-overlay');
    if (ov) ov.remove();
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeOverlay(); });

  const avisosHtml = () => '<div class="vp-warn"><strong>Demonstração.</strong> ' +
    (cfg.demonstracao.avisos || []).map(esc).join(' ') + '</div>';

  function goRegion() {
    const sec = document.getElementById('vp-regiao');
    if (!sec) return;
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const sel = sec.querySelector('#vp-region-select');
    if (sel) setTimeout(() => sel.focus({ preventScroll: true }), 450);
  }
  function goParlamentar() {
    const btn = document.querySelector('.navbtn[data-page="search"]');
    if (btn) btn.click();
    const alvo = document.querySelector('.directory-heading') || document.getElementById('searchName');
    if (alvo) setTimeout(() => alvo.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }
  function goMunicipio() {
    const btn = document.querySelector('.navbtn[data-page="cities"]');
    if (btn) btn.click();
    const alvo = document.getElementById('page-cities');
    if (alvo) setTimeout(() => alvo.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }
  function enterDemo() {
    try { sessionStorage.setItem(SS_KEY, '1'); } catch (e) {}
    closeOverlay();
  }

  /* Tela inicial (1.6): topo limpo, título direto, números em destaque
     e três caminhos com palavra, ligando às telas que já existem.
     A ressalva de nome provisório fica nos materiais comerciais
     (apresentação, banner e rodapé), fora da tela inicial. */
  const startStatsHtml =
    '<div class="vp-start-stats">' +
    '<div><b>130</b><span>deputados</span></div>' +
    '<div><b>853</b><span>municípios</span></div>' +
    '<div><b>13</b><span>regiões do IBGE em MG</span></div></div>';
  const startNoteHtml =
    '<p class="vp-start-note"><strong>Base homologada com o TSE</strong>, conferida em 01/01/2027 ' +
    '(versão homologada-2026.1). Gestão salva só neste aparelho, sem login. ' +
    'Não cadastre informação sigilosa.</p>';

  function openSplash() {
    const ov = overlay(
      '<div class="vp-logo"><span class="vp-mark">' + mark + '</span><span><b>' + esc(cfg.produto.nome) + '</b>' +
      '<small>Demonstração comercial 1.6</small></span></div>' +
      '<h1 class="vp-start-title">Quem tem voto no seu território</h1>' +
      '<p class="vp-start-lead">Veja os parlamentares com voto na sua região e no seu município — ' +
      'e acompanhe o que já foi pedido e o que foi entregue.</p>' +
      startStatsHtml +
      '<p class="vp-start-ask">Por onde você quer começar?</p>' +
      '<div class="vp-paths">' +
      '<button type="button" class="vp-path vp-path-main" id="vp-enter"><b>Buscar por região</b>' +
      '<span>Mapa das 13 regiões de Minas Gerais</span></button>' +
      '<button type="button" class="vp-path" id="vp-enter-person"><b>Buscar parlamentar</b>' +
      '<span>Diretório com os 130 deputados</span></button>' +
      '<button type="button" class="vp-path" id="vp-enter-city"><b>Buscar município</b>' +
      '<span>Quem tem voto na sua cidade</span></button></div>' +
      startNoteHtml +
      '<button type="button" class="vp-plans-link" id="vp-plans">Apresentação e planos</button>',
      'Abertura do produto');
    ov.querySelector('.vp-sheet').classList.add('vp-sheet-start');
    ov.querySelector('#vp-enter').addEventListener('click', () => { enterDemo(); goRegion(); });
    ov.querySelector('#vp-enter-person').addEventListener('click', () => { enterDemo(); goParlamentar(); });
    ov.querySelector('#vp-enter-city').addEventListener('click', () => { enterDemo(); goMunicipio(); });
    ov.querySelector('#vp-plans').addEventListener('click', openCommercial);
  }

  function openCommercial() {
    const planos = cfg.planosHipotese.map((p) =>
      '<div class="vp-card"><h3>' + esc(p.nome) + '</h3><p>' + esc(p.publico) + '</p>' +
      '<p class="vp-price">' + money(p.precoAno) + ' <small>hipótese a testar</small></p></div>').join('');
    const ov = overlay(
      '<button type="button" class="vp-close" id="vp-close" aria-label="Fechar">×</button>' +
      '<div class="vp-logo"><span class="vp-mark">' + mark + '</span><span><b>' + esc(cfg.produto.nome) + '</b>' +
      '<small>Nome provisório · apresentação comercial curta</small></span></div>' +
      '<p class="vp-kicker" style="margin-top:18px">Apresentação comercial</p>' +
      '<h1 style="font-size:24px">Relacionamento territorial sem depender da memória de quem está na função.</h1>' +
      '<h2>A dor que resolve</h2>' +
      '<p>A assessoria precisa saber quais parlamentares têm votação relevante em cada região do estado, o que já foi pedido a cada um, o que foi prometido, o que virou emenda e o que foi entregue. Hoje isso vive em planilhas, mensagens e memória de quem está na função — quando a equipe gira, a memória vai embora.</p>' +
      '<h2>Leituras por público, sobre a mesma base</h2><ul>' +
      '<li><strong>Assessoria/instituição:</strong> parlamentares por região do estado, demandas e entregas com histórico.</li>' +
      '<li><strong>Prefeitura:</strong> quem tem voto e vínculo potencial com o município.</li>' +
      '<li><strong>Parlamentar:</strong> onde está forte na região e quais municípios sustentam a votação.</li>' +
      '<li><strong>Associação/consultoria:</strong> pauta a partir dos parlamentares da região dos associados ou clientes.</li></ul>' +
      '<h2>O que a ferramenta entrega</h2><ul>' +
      '<li><strong>Busca por região do estado:</strong> escolha a região intermediária do IBGE e veja parlamentares com voto, municípios e gestão — leitura para prefeitura, parlamentar, associação e assessoria sobre a mesma base. O filtro de região do diretório, da ficha, dos municípios e da gestão usa as mesmas 13 regiões.</li>' +
      '<li><strong>Relacionamento territorial:</strong> votação de deputados estaduais e federais por município e por região do estado.</li>' +
      '<li><strong>Ficha do parlamentar:</strong> distribuição regional dos votos, municípios fortes e histórico registrado.</li>' +
      '<li><strong>Gestão completa:</strong> relacionamentos, demandas, projetos, emendas (indicação → empenho → pagamento → entrega) e entregas, com histórico.</li>' +
      '<li><strong>Relatório para a chefia:</strong> resumo exportável para chefia, diretoria ou cliente.</li>' +
      '<li><strong>Configuração por cliente:</strong> instituição, estado, regiões do cliente e identidade próprios; uso no celular como aplicativo instalável.</li></ul>' +
      '<h2>Planos (hipóteses a testar na validação)</h2><div class="vp-grid">' + planos + '</div>' +
      '<p>Licença anual com implantação configurada, treinamento e suporte. Valores de referência de mercado: instituições já pagam de R$ 32 mil a R$ 75 mil/ano por monitoramento legislativo genérico; aqui o recorte é territorial e de gestão da assessoria.</p>' +
      avisosHtml() +
      '<div class="vp-cta"><button type="button" id="vp-pilot">Quero participar do piloto</button>' +
      '<button type="button" class="vp-ghost" id="vp-demo">Ver a demonstração</button></div>' +
      '<p id="vp-pilot-note" style="display:none">Para o piloto, a instituição ou profissional entra com participantes nomeados, usa a ferramenta por algumas semanas e avalia utilidade e disposição a pagar. Contato comercial a definir pelo responsável do produto.</p>',
      'Apresentação comercial');
    ov.querySelector('#vp-close').addEventListener('click', closeOverlay);
    ov.querySelector('#vp-demo').addEventListener('click', () => {
      try { sessionStorage.setItem(SS_KEY, '1'); } catch (e) {}
      closeOverlay();
    });
    ov.querySelector('#vp-pilot').addEventListener('click', () => {
      ov.querySelector('#vp-pilot-note').style.display = 'block';
    });
  }

  function openConfig() {
    const c = cfg.cliente;
    const ov = overlay(
      '<button type="button" class="vp-close" id="vp-close" aria-label="Fechar">×</button>' +
      '<p class="vp-kicker">Configuração por cliente — demonstração</p>' +
      '<h1 style="font-size:23px">Como o painel fica com a identidade da sua instituição</h1>' +
      '<p>Edite e aplique: nome da instituição, estado, rótulo e lista das regiões do cliente e cor principal mudam na hora e ficam salvos só neste aparelho. Na implantação real, esses valores vão para o arquivo <strong>config.js</strong> do cliente.</p>' +
      '<form class="vp-form" id="vp-form">' +
      '<label for="vp-inst">Instituição</label><input id="vp-inst" value="' + esc(c.instituicao) + '">' +
      '<label for="vp-estado">Estado</label><input id="vp-estado" value="' + esc(c.estado) + '">' +
      '<label for="vp-rotulo">Rótulo das regiões</label><input id="vp-rotulo" value="' + esc(c.regioesRotulo) + '">' +
      '<label for="vp-regioes">Regiões do cliente (uma por linha)</label><textarea id="vp-regioes">' + esc((c.regioes || []).join('\n')) + '</textarea>' +
      '<label for="vp-cor">Cor principal</label><input id="vp-cor" type="color" value="' + esc(c.corPrimaria || '#123a5f') + '">' +
      '<div class="vp-cta"><button type="submit">Aplicar configuração</button>' +
      '<button type="button" class="vp-ghost" id="vp-reset">Voltar à configuração inicial</button></div></form>' +
      '<div class="vp-warn"><strong>Limite desta demonstração:</strong> a identidade e os rótulos mudam, mas a base de dados continua sendo a de Minas Gerais homologada com o TSE (versão homologada-2026.1). Outra instituição/estado exige carga de dados do TSE, homologação e login com banco compartilhado — previstos para a versão comercial.</div>',
      'Configurar cliente');
    ov.querySelector('#vp-close').addEventListener('click', closeOverlay);
    ov.querySelector('#vp-reset').addEventListener('click', () => {
      try { localStorage.removeItem(LS_KEY); } catch (e) {}
      location.reload();
    });
    ov.querySelector('#vp-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const cor = ov.querySelector('#vp-cor').value;
      cfg.cliente = Object.assign({}, cfg.cliente, {
        instituicao: ov.querySelector('#vp-inst').value.trim() || cfg.cliente.instituicao,
        estado: ov.querySelector('#vp-estado').value.trim() || cfg.cliente.estado,
        regioesRotulo: ov.querySelector('#vp-rotulo').value.trim() || cfg.cliente.regioesRotulo,
        regioes: ov.querySelector('#vp-regioes').value.split('\n').map((s) => s.trim()).filter(Boolean),
        corPrimaria: cor,
        corSecundaria: cor
      });
      try { localStorage.setItem(LS_KEY, JSON.stringify({ cliente: cfg.cliente })); } catch (err) {}
      applyIdentity();
      closeOverlay();
    });
  }

  function gestaoCounts() {
    const types = ['relacionamentos', 'demandas', 'projetos', 'emendas', 'entregas'];
    const counts = {};
    types.forEach((t) => { counts[t] = 0; });
    try {
      Object.keys(localStorage).filter((k) => k.indexOf('CBMMG_GESTAO_') === 0) /* chave interna legada: preserva a gestão já salva no aparelho; não aparece na tela */.forEach((k) => {
        const data = JSON.parse(localStorage.getItem(k) || '{}');
        types.forEach((t) => {
          const arr = data && data.records && data.records[t];
          if (Array.isArray(arr)) counts[t] = Math.max(counts[t], arr.length);
        });
      });
    } catch (e) { /* gestão indisponível: relatório sai zerado e marcado */ }
    return counts;
  }

  function openReport() {
    const c = cfg.cliente;
    const counts = gestaoCounts();
    const total = Object.keys(counts).reduce((a, k) => a + counts[k], 0);
    const hoje = new Date().toLocaleDateString('pt-BR');
    const regioes = (c.regioes || []).map((r) => '<li>' + esc(r) + '</li>').join('');
    const linhas = Object.keys(counts).map((k) =>
      '<tr><td>' + esc(k.charAt(0).toUpperCase() + k.slice(1)) + '</td><td>' + counts[k] + '</td></tr>').join('');
    const ov = overlay(
      '<button type="button" class="vp-close" id="vp-close" aria-label="Fechar">×</button>' +
      '<div class="vp-report" id="vp-report">' +
      '<div class="vp-logo"><span class="vp-mark">' + mark + '</span><span><b>' + esc(cfg.produto.nome) + '</b>' +
      '<small>Relatório para a chefia · ' + esc(hoje) + '</small></span></div>' +
      '<h2>' + esc(c.instituicao) + ' — ' + esc(c.estado) + '</h2>' +
      '<p>Resumo da atuação parlamentar territorial gerado a partir do painel. Base: ' + esc(cfg.demonstracao.baseExemplo || '') + '.</p>' +
      '<h2>' + esc(c.regioesRotulo || 'Regiões') + '</h2><ul>' + regioes + '</ul>' +
      '<h2>Gestão registrada neste aparelho</h2>' +
      (total === 0
        ? '<p><strong>Nenhum registro ainda</strong> — gestão de demonstração vazia. Na versão comercial, relacionamentos, demandas, projetos, emendas e entregas da equipe aparecem aqui, com login e banco compartilhado.</p>'
        : '<table><tr><th>Módulo</th><th>Registros</th></tr>' + linhas + '</table>') +
      avisosHtml() +
      '</div>' +
      '<div class="vp-cta"><button type="button" id="vp-print">Imprimir / salvar em PDF</button>' +
      '<button type="button" class="vp-ghost" id="vp-download">Baixar relatório (.html)</button></div>',
      'Relatório para a chefia');
    ov.querySelector('#vp-close').addEventListener('click', closeOverlay);
    ov.querySelector('#vp-print').addEventListener('click', () => window.print());
    ov.querySelector('#vp-download').addEventListener('click', () => {
      const html = '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Relatório — ' +
        esc(cfg.produto.nome) + '</title></head><body style="font-family:system-ui,Arial,sans-serif;max-width:820px;margin:24px auto;padding:0 16px">' +
        ov.querySelector('#vp-report').innerHTML + '</body></html>';
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
      a.download = 'relatorio-chefia-vinculo-parlamentar.html';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    });
  }


  /* Âncora de inserção: o painel não usa <main>; a home começa em
     .dashboard-grid. Sem esta âncora, toolbar e busca por região
     não eram inseridas na página. */
  function anchorEl() {
    return document.querySelector('main') ||
      document.querySelector('.dashboard-grid') ||
      document.querySelector('section.view');
  }
  function insertBeforeAnchor(el) {
    const a = anchorEl();
    if (a && a.parentNode) a.parentNode.insertBefore(el, a);
    else document.body.appendChild(el);
  }
  function section(id, inner) {
    const sec = document.createElement('section');
    sec.className = 'vp-section';
    sec.id = id;
    sec.innerHTML = '<div class="vp-section-card">' + inner + '</div>';
    insertBeforeAnchor(sec);
    return sec;
  }

  function heroSection() {
    const sec = document.createElement('section');
    sec.className = 'vp-hero';
    sec.setAttribute('aria-label', 'Apresentação do produto');
    sec.innerHTML =
      '<div class="vp-hero-card">' +
      '<p class="vp-kicker">Minas Gerais · base homologada com o TSE</p>' +
      '<h1>Quem tem voto no seu território</h1>' +
      '<p class="vp-lead">Votação por região e município, com demandas, emendas e entregas registradas — ' +
      'num lugar só, com relatório pronto para a chefia.</p>' +
      '<div class="vp-hero-stats">' +
      '<div><b>130</b><span>deputados</span></div>' +
      '<div><b>853</b><span>municípios</span></div>' +
      '<div><b>13</b><span>regiões do IBGE em MG</span></div></div>' +
      '<div class="vp-cta"><button type="button" id="vp-hero-region">Buscar por região</button>' +
      '<button type="button" class="vp-ghost" id="vp-hero-person">Buscar parlamentar</button>' +
      '<button type="button" class="vp-ghost" id="vp-hero-city">Buscar município</button></div>' +
      '<p class="vp-hero-note">Demonstração comercial 1.6. Base homologada com o TSE, conferida em 01/01/2027 ' +
      '(versão homologada-2026.1); gestão salva só neste aparelho, sem login. Não cadastre informação sigilosa. ' +
      '<button type="button" class="vp-hero-plans" id="vp-hero-plans">Apresentação e planos</button></p>' +
      '</div>';
    insertBeforeAnchor(sec);
    sec.querySelector('#vp-hero-region').addEventListener('click', goRegion);
    sec.querySelector('#vp-hero-person').addEventListener('click', goParlamentar);
    sec.querySelector('#vp-hero-city').addEventListener('click', goMunicipio);
    sec.querySelector('#vp-hero-plans').addEventListener('click', openCommercial);
  }

  function audienceSection() {
    const cards = [
      ['assessoria', 'Assessoria e instituição', 'Parlamentares por região do estado, com demandas, emendas e entregas registradas e relatório para a chefia.'],
      ['prefeitura', 'Prefeitura', 'Quem tem voto e vínculo potencial com o município, para começar a conversa com histórico.'],
      ['parlamentar', 'Parlamentar e gabinete', 'Onde a votação está forte na região e quais municípios sustentam o mandato.'],
      ['associacao', 'Associação e consultoria', 'Pauta montada a partir dos parlamentares da região dos associados ou dos clientes.']
    ];
    const sec = section('vp-publicos',
      '<p class="vp-kicker">Leituras por público</p>' +
      '<h2>A mesma base, pela dor de cada público</h2>' +
      '<p class="vp-sub">Escolha uma leitura: ela ajusta a busca por região acima. Voto registrado indica vínculo potencial; não comprova relação institucional nem emenda destinada.</p>' +
      '<div class="vp-aud-grid">' + cards.map((c) =>
        '<button type="button" class="vp-aud-card" data-aud-card="' + c[0] + '"><b>' + esc(c[1]) + '</b><span>' + esc(c[2]) + '</span><em>Ver esta leitura ›</em></button>').join('') + '</div>');
    sec.querySelectorAll('[data-aud-card]').forEach((btn) => btn.addEventListener('click', () => {
      const target = document.querySelector('#vp-regiao [data-aud="' + btn.getAttribute('data-aud-card') + '"]');
      if (target) target.click();
      goRegion();
    }));
  }

  function featuresSection() {
    const feats = [
      ['Busca por região do estado', 'As 13 regiões intermediárias do IBGE em MG: parlamentares com voto, municípios e gestão da região — o mesmo recorte no diretório, na ficha do parlamentar, nos municípios e na gestão.'],
      ['Ficha do parlamentar', 'Distribuição regional dos votos, municípios fortes, partido, esfera e situação eleitoral.'],
      ['Gestão com histórico', 'Relacionamentos, demandas, projetos, emendas e entregas registrados pela equipe.'],
      ['Emendas acompanhadas', 'Indicação, empenho, pagamento e entrega como etapas separadas, sem confundir promessa com entrega.'],
      ['Relatório para a chefia', 'Resumo exportável para chefia, diretoria, prefeito ou cliente, em PDF ou arquivo.'],
      ['Configurável por cliente', 'Instituição, estado, regiões do cliente e identidade próprios; uso no celular como aplicativo.']
    ];
    section('vp-funcionalidades',
      '<p class="vp-kicker">Funcionalidades</p>' +
      '<h2>O que a ferramenta entrega</h2>' +
      '<p class="vp-sub">Na demonstração, a gestão fica só neste aparelho e a base é a de Minas Gerais homologada com o TSE (versão homologada-2026.1). Login e banco compartilhado entram na versão comercial.</p>' +
      '<div class="vp-feat-grid">' + feats.map((f) =>
        '<div class="vp-feat"><h3>' + esc(f[0]) + '</h3><p>' + esc(f[1]) + '</p></div>').join('') + '</div>');
  }

  function plansSection() {
    const planos = cfg.planosHipotese.map((p, i) =>
      '<div class="vp-plan' + (i === 1 ? ' vp-plan-main' : '') + '"><h3>' + esc(p.nome) + '</h3><p>' + esc(p.publico) + '</p>' +
      '<p class="vp-price">' + money(p.precoAno) + ' <small>hipótese a testar</small></p></div>').join('');
    const sec = section('vp-planos',
      '<p class="vp-kicker">Apresentação e planos</p>' +
      '<h2>Licença anual, por instituição ou profissional</h2>' +
      '<p class="vp-sub">Valores-hipótese para validar com interlocutores reais, com implantação configurada, treinamento e suporte previstos na versão comercial. Nada é cobrado nesta demonstração.</p>' +
      '<div class="vp-plan-grid">' + planos + '</div>' +
      avisosHtml() +
      '<div class="vp-cta"><button type="button" id="vp-plans-pilot">Quero participar do piloto</button>' +
      '<a class="vp-ghost" href="apresentacao.html">Abrir apresentação completa</a></div>' +
      '<p class="vp-hint" id="vp-plans-note" style="display:none;margin-top:12px">No piloto, a instituição ou profissional entra com participantes nomeados, usa a ferramenta por algumas semanas e avalia utilidade e disposição a pagar. Contato comercial a definir pelo responsável do produto.</p>');
    sec.querySelector('#vp-plans-pilot').addEventListener('click', () => {
      sec.querySelector('#vp-plans-note').style.display = 'block';
    });
  }

  function panelDivider() {
    const div = document.createElement('div');
    div.className = 'vp-divider';
    div.innerHTML = '<b>Painel completo da demonstração</b>' +
      'Abaixo, a base de Minas Gerais como ela é: votação por região, diretório de parlamentares, municípios, gestão e dados. Fonte: TSE, conferido em 01/01/2027, versão homologada-2026.1.';
    insertBeforeAnchor(div);
  }

  /* ---------- Busca por região do estado ---------- */
  const REG = window.PAINEL_REGIOES || null;
  let DS = null;
  try { DS = JSON.parse(document.getElementById('dataset').textContent); } catch (e) { DS = null; }
  const fmt = (n) => Number(n || 0).toLocaleString('pt-BR');
  const pct = (a, b) => b ? (100 * a / b).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%' : '—';
  const titleCity = (s) => String(s || '').toLowerCase().replace(/(^|\s)([a-zà-ÿ])/g, (m, a, b) => a + b.toUpperCase())
    .replace(/\b(De|Do|Da|Dos|Das|E)\b/g, (m) => m.toLowerCase());
  const normTxt = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();

  // Agregados por região intermediária (IBGE), calculados da base incorporada.
  const regionData = (() => {
    if (!REG || !DS || !Array.isArray(DS.c) || !Array.isArray(DS.p) || !Array.isArray(DS.v)) return null;
    const codes = String(REG.municipioRegiao || '');
    if (codes.length !== DS.c.length) return null;
    const cityRegion = DS.c.map((c, i) => codes.charCodeAt(i) - 97);
    const regions = REG.regioes.map((r, ri) => ({
      id: r.id, nome: r.nome, idx: ri,
      cities: [], cityVotes: new Map(), cityVotesEsfera: { Estadual: new Map(), Federal: new Map() },
      personVotes: new Map(), personCities: new Map(),
      total: 0, totalEsfera: { Estadual: 0, Federal: 0 }
    }));
    DS.c.forEach((c, ci) => { regions[cityRegion[ci]].cities.push(ci); });
    DS.v.forEach((v) => {
      const ri = cityRegion[v[1]];
      if (ri == null || !regions[ri]) return;
      const r = regions[ri];
      r.total += v[2];
      const esfera = DS.p[v[0]] && DS.p[v[0]][2];
      if (r.totalEsfera[esfera] != null) r.totalEsfera[esfera] += v[2];
      r.cityVotes.set(v[1], (r.cityVotes.get(v[1]) || 0) + v[2]);
      if (r.cityVotesEsfera[esfera]) r.cityVotesEsfera[esfera].set(v[1], (r.cityVotesEsfera[esfera].get(v[1]) || 0) + v[2]);
      r.personVotes.set(v[0], (r.personVotes.get(v[0]) || 0) + v[2]);
      if (!r.personCities.has(v[0])) r.personCities.set(v[0], new Set());
      r.personCities.get(v[0]).add(v[1]);
    });
    return { cityRegion, regions, totalVotes: DS.v.reduce((a, v) => a + v[2], 0) };
  })();

  const AUDIENCES = {
    prefeitura: {
      label: 'Prefeitura',
      hint: 'Leitura da prefeitura: escolha a região e depois o município para ver quais parlamentares têm voto e vínculo potencial com a cidade — quem abordar e com que histórico começar a conversa.'
    },
    parlamentar: {
      label: 'Parlamentar',
      hint: 'Leitura do parlamentar/gabinete: escolha a região e o parlamentar para ver onde está forte, sua posição na região e os municípios que sustentam a votação.'
    },
    associacao: {
      label: 'Associação',
      hint: 'Leitura da associação: os parlamentares com votação na região dos associados são a pauta prioritária — ordene por votos na região e monte a agenda a partir deles.'
    },
    assessoria: {
      label: 'Assessoria',
      hint: 'Leitura da assessoria: relacionamento territorial pela região do estado, com demandas, emendas e entregas registradas.'
    }
  };

  function gestaoNaRegiao(region) {
    const types = ['relacionamentos', 'demandas', 'projetos', 'emendas', 'entregas'];
    const counts = {}; types.forEach((t) => { counts[t] = 0; });
    if (!regionData) return counts;
    const cityIdxByName = new Map(DS.c.map((c, i) => [normTxt(c[0]), i]));
    const inRegion = (name) => {
      const ci = cityIdxByName.get(normTxt(name));
      return ci != null && regionData.cityRegion[ci] === region.idx;
    };
    try {
      Object.keys(localStorage).filter((k) => k.indexOf('CBMMG_GESTAO_') === 0) /* chave interna legada: preserva a gestão já salva no aparelho; não aparece na tela */.forEach((k) => {
        const data = JSON.parse(localStorage.getItem(k) || '{}');
        const rec = (data && data.records) || {};
        const projectCity = new Map((rec.projetos || []).map((p) => [p.id, p.municipio]));
        types.forEach((t) => {
          const arr = Array.isArray(rec[t]) ? rec[t] : [];
          const n = arr.filter((x) => inRegion(x.municipio || projectCity.get(x.projetoId) || '')).length;
          counts[t] = Math.max(counts[t], n);
        });
      });
    } catch (e) { /* sem gestão acessível: contagens zeradas e marcadas na tela */ }
    return counts;
  }

  function regionPanel() {
    if (!anchorEl()) return;
    const sec = document.createElement('section');
    sec.className = 'vp-region';
    sec.id = 'vp-regiao';
    sec.setAttribute('aria-label', 'Busca por região do estado');
    if (!regionData) {
      sec.innerHTML = '<p class="vp-kicker">Busca por região</p><h2>Região do estado</h2>' +
        '<p>Não foi possível carregar a divisão regional nesta visita. Recarregue a página; os demais módulos do painel continuam disponíveis abaixo.</p>';
      insertBeforeAnchor(sec);
      return;
    }
    const options = regionData.regions.map((r) =>
      '<option value="' + r.idx + '">' + esc(r.nome) + ' — ' + fmt(r.cities.length) + ' municípios</option>').join('');
    sec.innerHTML =
      '<p class="vp-kicker">Busca por região · Minas Gerais</p>' +
      '<h2>Comece pela região do estado</h2>' +
      '<p>Escolha uma das <strong>13 regiões intermediárias do IBGE</strong> e veja os parlamentares com voto nela, ' +
      'os municípios e a gestão registrada. A mesma leitura serve para prefeitura, parlamentar, associação e assessoria. ' +
      'A divisão principal é a região do IBGE, igual para prefeitura, parlamentar, associação e assessoria.</p>' +
      '<div class="vp-map" id="vp-map"></div>' +
      '<div class="vp-aud" role="group" aria-label="Leitura por público">' +
      Object.keys(AUDIENCES).map((k) =>
        '<button type="button" data-aud="' + k + '"' + (k === 'assessoria' ? ' class="vp-on" aria-pressed="true"' : ' aria-pressed="false"') + '>' +
        esc(AUDIENCES[k].label) + '</button>').join('') + '</div>' +
      '<p class="vp-hint" id="vp-aud-hint">' + esc(AUDIENCES.assessoria.hint) + '</p>' +
      '<div class="vp-region-controls">' +
      '<label>Região intermediária (IBGE)<select id="vp-region-select"><option value="">Selecione a região…</option>' + options + '</select></label>' +
      '<label>Esfera<select id="vp-region-esfera"><option value="">Estaduais e federais</option><option>Estadual</option><option>Federal</option></select></label>' +
      '<label>Ordenar parlamentares<select id="vp-region-order">' +
      '<option value="votos">Mais votos na região</option><option value="participacao">Maior participação na região</option>' +
      '<option value="municipios">Mais municípios com voto</option><option value="nome">Nome</option></select></label></div>' +
      '<div id="vp-region-extra"></div>' +
      '<div id="vp-region-results"><p class="vp-hint">Selecione uma região para ver parlamentares, municípios e gestão. ' +
      'Base de Minas Gerais; Fonte: TSE, conferido em 01/01/2027, versão homologada-2026.1.</p></div>';
    insertBeforeAnchor(sec);

    let audience = 'assessoria';
    let shownPeople = 30;
    let shownCities = 30;
    const $ = (id) => sec.querySelector('#' + id);

    function personRows(region) {
      const esfera = $('vp-region-esfera').value;
      const order = $('vp-region-order').value;
      let rows = Array.from(region.personVotes.entries()).map(([pi, votes]) => {
        const p = DS.p[pi];
        return {
          pi, nome: p[1], esfera: p[2], partido: p[3], situacao: p[4], votes,
          cities: region.personCities.get(pi) ? region.personCities.get(pi).size : 0,
          share: region.totalEsfera[p[2]] ? votes / region.totalEsfera[p[2]] : 0
        };
      });
      if (esfera) rows = rows.filter((r) => r.esfera === esfera);
      const by = {
        votos: (a, b) => b.votes - a.votes,
        participacao: (a, b) => b.share - a.share,
        municipios: (a, b) => b.cities - a.cities || b.votes - a.votes,
        nome: (a, b) => a.nome.localeCompare(b.nome, 'pt-BR')
      };
      return rows.sort(by[order] || by.votos);
    }

    function extraHtml(region) {
      if (audience === 'prefeitura') {
        const cities = region.cities.slice().sort((a, b) => DS.c[a][0].localeCompare(DS.c[b][0], 'pt-BR'));
        return '<div class="vp-region-controls"><label>Município da região<select id="vp-region-city">' +
          '<option value="">Selecione o município…</option>' +
          cities.map((ci) => '<option value="' + ci + '">' + esc(titleCity(DS.c[ci][0])) + '</option>').join('') +
          '</select></label></div><div id="vp-region-city-result"></div>';
      }
      if (audience === 'parlamentar') {
        const esferaSel = $('vp-region-esfera').value;
        const people = Array.from(region.personVotes.keys())
          .filter((pi) => !esferaSel || DS.p[pi][2] === esferaSel)
          .sort((a, b) => DS.p[a][1].localeCompare(DS.p[b][1], 'pt-BR'));
        return '<div class="vp-region-controls"><label>Parlamentar<select id="vp-region-person">' +
          '<option value="">Selecione o parlamentar…</option>' +
          people.map((pi) => '<option value="' + pi + '">' + esc(DS.p[pi][1]) + ' (' + esc(DS.p[pi][3]) + ' · ' + esc(DS.p[pi][2]) + ')</option>').join('') +
          '</select></label></div><div id="vp-region-person-result"></div>';
      }
      return '';
    }

    function bindExtra(region) {
      const citySel = $('vp-region-city');
      if (citySel) citySel.addEventListener('change', () => {
        const box = $('vp-region-city-result');
        if (citySel.value === '') { box.innerHTML = ''; return; }
        const ci = Number(citySel.value);
        const esferaSel = $('vp-region-esfera').value;
        const rows = DS.v.filter((v) => v[1] === ci && (!esferaSel || DS.p[v[0]][2] === esferaSel))
          .map((v) => ({ p: DS.p[v[0]], votes: v[2] }))
          .sort((a, b) => b.votes - a.votes).slice(0, 15);
        box.innerHTML = '<h3>Parlamentares' + (esferaSel ? ' ' + (esferaSel === 'Estadual' ? 'estaduais' : 'federais') : '') + ' com voto em ' + esc(titleCity(DS.c[ci][0])) + '</h3>' +
          '<p class="vp-hint">Vínculo potencial pelo voto registrado na base homologada com o TSE (versão homologada-2026.1) — não comprova relação institucional nem emenda destinada ao município.</p>' +
          '<ol class="vp-rank">' + rows.map((r) =>
            '<li><span><strong>' + esc(r.p[1]) + '</strong> <small>' + esc(r.p[3]) + ' · ' + esc(r.p[2]) + '</small></span><b>' + fmt(r.votes) + ' votos</b></li>').join('') + '</ol>';
      });
      const personSel = $('vp-region-person');
      if (personSel) personSel.addEventListener('change', () => {
        const box = $('vp-region-person-result');
        if (personSel.value === '') { box.innerHTML = ''; return; }
        const pi = Number(personSel.value);
        const p = DS.p[pi];
        const ranked = Array.from(region.personVotes.entries())
          .filter(([i]) => DS.p[i][2] === p[2]).sort((a, b) => b[1] - a[1]);
        const pos = ranked.findIndex(([i]) => i === pi) + 1;
        const votes = region.personVotes.get(pi) || 0;
        const topCities = DS.v.filter((v) => v[0] === pi && regionData.cityRegion[v[1]] === region.idx)
          .sort((a, b) => b[2] - a[2]).slice(0, 10);
        box.innerHTML = '<h3>' + esc(p[1]) + ' na região ' + esc(region.nome) + '</h3>' +
          '<p><strong>' + fmt(votes) + ' votos</strong> (' + pct(votes, region.totalEsfera[p[2]]) + ' dos votos ' +
          esc(p[2].toLowerCase()) + 's da região na base) · <strong>' + pos + 'ª posição</strong> entre ' + fmt(ranked.length) +
          ' parlamentares da esfera com voto na região · voto em ' + fmt(region.personCities.get(pi).size) +
          ' de ' + fmt(region.cities.length) + ' municípios.</p>' +
          '<h4>Municípios que sustentam a votação</h4><ol class="vp-rank">' + topCities.map((v) =>
            '<li><span>' + esc(titleCity(DS.c[v[1]][0])) + '</span><b>' + fmt(v[2]) + ' votos</b></li>').join('') + '</ol>';
      });
    }

    /* Mapa de Minas por região (malha oficial do IBGE, ver mapa-mg.js):
       tocar numa região abre a mesma leitura da lista abaixo. */
    const MAP = window.PAINEL_MAPA_MG || null;
    const MAP_LABELS = {
      3101: ['Belo', 'Horizonte'], 3102: ['Montes Claros'], 3103: ['Teófilo Otoni'],
      3104: ['Governador', 'Valadares'], 3105: ['Ipatinga'], 3106: ['Juiz de', 'Fora'],
      3107: ['Barbacena'], 3108: ['Varginha'], 3109: ['Pouso', 'Alegre'],
      3110: ['Uberaba'], 3111: ['Uberlândia'], 3112: ['Patos de', 'Minas'], 3113: ['Divinópolis']
    };
    const MAP_LABEL_POS = { 3104: [818, 418], 3106: [752, 648], 3107: [622, 652] };
    let mapPaths = [];
    function updateMapSelection(val) {
      mapPaths.forEach((p) => {
        const on = val !== '' && Number(p.getAttribute('data-region-idx')) === Number(val);
        p.classList.toggle('vp-on', on);
        p.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (on) p.parentNode.appendChild(p); // realce por cima das vizinhas
      });
      const cap = $('vp-map-selected');
      if (cap) {
        cap.textContent = val === ''
          ? 'Toque numa região do mapa ou use a lista abaixo.'
          : 'Região selecionada: ' + regionData.regions[Number(val)].nome + '.';
      }
    }
    function buildMap() {
      const box = $('vp-map');
      if (!box || !MAP || !MAP.paths) return;
      const maxTotal = Math.max.apply(null, regionData.regions.map((r) => r.total)) || 1;
      const paths = regionData.regions.map((r) => {
        const d = MAP.paths[r.id];
        if (!d) return '';
        const intensity = 0.16 + 0.72 * Math.sqrt(r.total / maxTotal);
        return '<path d="' + d + '" data-region-idx="' + r.idx + '" tabindex="0" role="button" aria-pressed="false" ' +
          'aria-label="Região ' + esc(r.nome) + ', ' + fmt(r.cities.length) + ' municípios. Ativar para ver parlamentares, municípios e gestão." ' +
          'style="fill-opacity:' + intensity.toFixed(2) + '"><title>' + esc(r.nome) + ' — ' + fmt(r.cities.length) + ' municípios</title></path>';
      }).join('');
      const labels = regionData.regions.map((r) => {
        const pos = MAP_LABEL_POS[r.id] || (MAP.labels && MAP.labels[r.id]);
        if (!pos) return '';
        const lines = MAP_LABELS[r.id] || [r.nome];
        const y0 = pos[1] - (lines.length - 1) * 16;
        return '<text x="' + pos[0] + '" y="' + y0 + '">' +
          lines.map((l, i) => '<tspan x="' + pos[0] + '" dy="' + (i === 0 ? 0 : 32) + '">' + esc(l) + '</tspan>').join('') + '</text>';
      }).join('');
      box.innerHTML =
        '<svg viewBox="' + esc(MAP.viewBox) + '" role="group" aria-label="Mapa de Minas Gerais dividido nas 13 regiões intermediárias do IBGE">' +
        paths + labels + '</svg>' +
        '<div class="vp-map-legend"><span>Menos votos</span><i aria-hidden="true"></i><span>Mais votos na região</span></div>' +
        '<p class="vp-hint" id="vp-map-selected">Toque numa região do mapa ou use a lista abaixo.</p>' +
        '<p class="vp-hint">Intensidade da cor pelos votos de cada região na base homologada com o TSE (versão homologada-2026.1). ' +
        'Contornos: ' + esc(MAP.fonte) + '.</p>';
      mapPaths = Array.prototype.slice.call(box.querySelectorAll('path[data-region-idx]'));
      const choose = (idx) => {
        $('vp-region-select').value = String(idx);
        shownPeople = 30; shownCities = 30;
        render();
        const results = $('vp-region-results');
        if (results) results.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      mapPaths.forEach((p) => {
        p.addEventListener('click', () => choose(p.getAttribute('data-region-idx')));
        p.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(p.getAttribute('data-region-idx')); }
        });
      });
    }

    function render() {
      const val = $('vp-region-select').value;
      updateMapSelection(val);
      const extra = $('vp-region-extra');
      const box = $('vp-region-results');
      if (val === '') {
        extra.innerHTML = '';
        box.innerHTML = '<p class="vp-hint">Selecione uma região para ver parlamentares, municípios e gestão. ' +
          'Base de Minas Gerais; Fonte: TSE, conferido em 01/01/2027, versão homologada-2026.1.</p>';
        return;
      }
      const region = regionData.regions[Number(val)];
      extra.innerHTML = extraHtml(region);
      bindExtra(region);
      const rows = personRows(region);
      const esferaSel = $('vp-region-esfera').value;
      const votosFiltro = esferaSel ? region.totalEsfera[esferaSel] : region.total;
      const cityVotesFiltro = esferaSel ? region.cityVotesEsfera[esferaSel] : region.cityVotes;
      const gest = gestaoNaRegiao(region);
      const gestTotal = Object.keys(gest).reduce((a, k) => a + gest[k], 0);
      const cities = region.cities.slice()
        .sort((a, b) => (cityVotesFiltro.get(b) || 0) - (cityVotesFiltro.get(a) || 0));
      box.innerHTML =
        '<div class="vp-kpis">' +
        '<div><b>' + fmt(region.cities.length) + '</b><span>municípios</span></div>' +
        '<div><b>' + fmt(rows.length) + '</b><span>parlamentares' + (esferaSel ? ' ' + (esferaSel === 'Estadual' ? 'estaduais' : 'federais') : '') + ' com voto</span></div>' +
        '<div><b>' + fmt(votosFiltro) + '</b><span>votos' + (esferaSel ? ' ' + (esferaSel === 'Estadual' ? 'estaduais' : 'federais') : '') + ' na região (base)</span></div>' +
        '<div><b>' + pct(votosFiltro, regionData.totalVotes) + '</b><span>do total da base MG</span></div></div>' +
        '<h3>Parlamentares' + (esferaSel ? ' ' + (esferaSel === 'Estadual' ? 'estaduais' : 'federais') : '') + ' com voto na região ' + esc(region.nome) + '</h3>' +
        '<p class="vp-hint">Participação calculada sobre os votos da mesma esfera na região, somando apenas os 130 deputados da base homologada com o TSE (versão homologada-2026.1).</p>' +
        '<ol class="vp-rank">' + rows.slice(0, shownPeople).map((r) =>
          '<li><span><strong>' + esc(r.nome) + '</strong> <small>' + esc(r.partido) + ' · ' + esc(r.esfera) + ' · ' + esc(r.situacao) +
          ' · voto em ' + fmt(r.cities) + ' municípios</small></span><b>' + fmt(r.votes) + ' votos · ' + pct(r.votes, region.totalEsfera[r.esfera]) + '</b></li>').join('') + '</ol>' +
        (rows.length > shownPeople ? '<button type="button" class="vp-more" id="vp-more-people">Mostrar mais parlamentares (' + fmt(rows.length - shownPeople) + ' restantes)</button>' : '') +
        '<h3>Municípios da região</h3>' +
        '<ol class="vp-rank">' + cities.slice(0, shownCities).map((ci) =>
          '<li><span>' + esc(titleCity(DS.c[ci][0])) + ' <small>' + 'região do IBGE</small></span><b>' +
          fmt(cityVotesFiltro.get(ci) || 0) + ' votos</b></li>').join('') + '</ol>' +
        (cities.length > shownCities ? '<button type="button" class="vp-more" id="vp-more-cities">Mostrar mais municípios (' + fmt(cities.length - shownCities) + ' restantes)</button>' : '') +
        '<h3>Gestão registrada nesta região</h3>' +
        (gestTotal === 0
          ? '<p class="vp-hint">Nenhum registro de gestão com município desta região neste aparelho. A gestão da demonstração é local, sem login — não cadastre informação sigilosa.</p>'
          : '<p>' + Object.keys(gest).map((k) => esc(k.charAt(0).toUpperCase() + k.slice(1)) + ': <strong>' + fmt(gest[k]) + '</strong>').join(' · ') +
            '</p><p class="vp-hint">Contagem apenas dos registros com município informado nesta região, salvos neste aparelho.</p>') +
        '<p class="vp-hint">Divisão: ' + esc(REG.divisao) + '. Fonte do agrupamento: ' + esc(REG.fonte) +
        '. Fonte: TSE, conferido em 01/01/2027, versão homologada-2026.1.</p>';
      const mp = $('vp-more-people');
      if (mp) mp.addEventListener('click', () => { shownPeople += 30; render(); });
      const mc = $('vp-more-cities');
      if (mc) mc.addEventListener('click', () => { shownCities += 30; render(); });
    }

    sec.querySelectorAll('[data-aud]').forEach((btn) => btn.addEventListener('click', () => {
      audience = btn.getAttribute('data-aud');
      sec.querySelectorAll('[data-aud]').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('vp-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      $('vp-aud-hint').textContent = AUDIENCES[audience].hint;
      shownPeople = 30; shownCities = 30;
      render();
    }));
    ['vp-region-select', 'vp-region-esfera', 'vp-region-order'].forEach((id) =>
      $(id).addEventListener('change', () => { shownPeople = 30; shownCities = 30; render(); }));
    buildMap();
  }

  function toolbar() {
    const bar = document.createElement('nav');
    bar.className = 'vp-toolbar';
    bar.setAttribute('aria-label', 'Produto e demonstração');
    bar.innerHTML =
      '<button type="button" class="vp-main" id="vp-t-regiao">Buscar por região</button>' +
      '<button type="button" id="vp-t-comercial">Apresentação e planos</button>' +
      '<button type="button" id="vp-t-config">Configurar cliente</button>' +
      '<button type="button" id="vp-t-report">Relatório para a chefia</button>';
    insertBeforeAnchor(bar);
    bar.querySelector('#vp-t-regiao').addEventListener('click', goRegion);
    bar.querySelector('#vp-t-comercial').addEventListener('click', openCommercial);
    bar.querySelector('#vp-t-config').addEventListener('click', openConfig);
    bar.querySelector('#vp-t-report').addEventListener('click', openReport);
  }


  /* ---------- Frente comercial por região do IBGE ----------
     Diretório, ficha, municípios, gestão, auditoria e relatórios usam
     as 13 regiões intermediárias do IBGE (a base incorporada já traz
     a região de cada município). Não há camada de renomeação: o que
     aparece na tela é a divisão real usada nos filtros. Restam apenas
     identificadores internos legados (ids e chave de armazenamento da
     gestão), invisíveis, para não perder registros já salvos no
     aparelho. O painel-resumo da home sai da frente porque a porta de
     entrada é o mapa por região, logo acima. */
  function neutralizeFront() {
    const grid = document.getElementById('homeCobGrid');
    if (grid) {
      const panel = grid.closest('.panel') || grid.parentElement;
      if (panel) panel.style.display = 'none';
    }
  }
  function bottomNavRegions() {
    const btn = document.querySelector('.navbtn[data-page="cobs"]');
    if (!btn) return;
    btn.removeAttribute('data-page');
    btn.setAttribute('aria-label', 'Regiões — mapa de Minas por região');
    btn.innerHTML = '<b aria-hidden="true">🗺️</b>Regiões';
    btn.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      const home = document.querySelector('.navbtn[data-page="search"]');
      const sec = document.getElementById('vp-regiao');
      if (home && (!sec || sec.offsetParent === null)) home.click();
      document.querySelectorAll('.navbtn').forEach((b) => b.classList.toggle('on', b === btn));
      setTimeout(goRegion, 80);
    }, true);
    const sec = document.getElementById('vp-regiao');
    if (sec && 'IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            document.querySelectorAll('.navbtn').forEach((b) => b.classList.toggle('on', b === btn));
          } else if (btn.classList.contains('on')) {
            btn.classList.remove('on');
            const home = document.querySelector('.navbtn[data-page="search"]');
            if (home) home.classList.add('on');
          }
        });
      }, { rootMargin: '-30% 0px -55% 0px' }).observe(sec);
    }
  }

  applyIdentity();
  heroSection();
  toolbar();
  regionPanel();
  audienceSection();
  featuresSection();
  plansSection();
  panelDivider();
  neutralizeFront();
  bottomNavRegions();
  let entered = false;
  try { entered = sessionStorage.getItem(SS_KEY) === '1'; } catch (e) {}
  if (!entered && !location.hash) openSplash();
})();
