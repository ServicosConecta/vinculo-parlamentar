/* Vínculo Parlamentar (nome provisório) — camada comercial demonstrável.
   Abertura do produto, apresentação/planos, configuração por cliente
   (identidade e rótulos) e relatório para a chefia.
   Não altera a base de dados de exemplo nem envia dado algum. */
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
    if (kicker) kicker.textContent = 'ASSESSORIAS E RELAÇÕES INSTITUCIONAIS · ' + String(c.estado || '').toUpperCase() + ' (BASE DE EXEMPLO)';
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

  function openSplash() {
    const ov = overlay(
      '<div class="vp-logo"><span class="vp-mark">' + mark + '</span><span><b>' + esc(cfg.produto.nome) + '</b>' +
      '<small>Nome provisório do produto · ' + esc(cfg.produto.versao || '') + '</small></span></div>' +
      '<p class="vp-kicker" style="margin-top:20px">Para assessorias militares, instituições e profissionais de relações institucionais</p>' +
      '<h1>Quem tem voto no seu território, o que já foi pedido e o que foi entregue — num lugar só.</h1>' +
      '<p>' + esc(cfg.produto.slogan || '') + '. Leitura territorial da votação por região/comando, ficha do parlamentar e gestão de relacionamentos, demandas, projetos, emendas e entregas, com relatório pronto para a chefia.</p>' +
      '<span class="vp-badge">Base de exemplo: ' + esc(cfg.demonstracao.baseExemplo || '') + '</span>' +
      '<span class="vp-badge">Configurável por instituição e estado</span>' +
      '<span class="vp-badge">Funciona no celular e no computador</span>' +
      avisosHtml() +
      '<div class="vp-cta"><button type="button" id="vp-enter">Entrar na demonstração</button>' +
      '<button type="button" class="vp-ghost" id="vp-plans">Ver apresentação e planos</button></div>',
      'Abertura do produto');
    ov.querySelector('#vp-enter').addEventListener('click', () => {
      try { sessionStorage.setItem(SS_KEY, '1'); } catch (e) {}
      closeOverlay();
    });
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
      '<h2>A dor que resolve</h2>' +
      '<p>A assessoria precisa saber quais parlamentares têm votação relevante em cada região/comando, o que já foi pedido a cada um, o que foi prometido, o que virou emenda e o que foi entregue. Hoje isso vive em planilhas, mensagens e memória de quem está na função — quando a equipe gira, a memória vai embora.</p>' +
      '<h2>O que a ferramenta entrega</h2><ul>' +
      '<li><strong>Relacionamento territorial:</strong> votação de deputados estaduais e federais por município e por região/comando da instituição.</li>' +
      '<li><strong>Ficha do parlamentar:</strong> distribuição regional dos votos, municípios fortes e histórico registrado.</li>' +
      '<li><strong>Gestão completa:</strong> relacionamentos, demandas, projetos, emendas (indicação → empenho → pagamento → entrega) e entregas, com histórico.</li>' +
      '<li><strong>Relatório para a chefia:</strong> resumo exportável para comando, diretoria ou cliente.</li>' +
      '<li><strong>Configuração por cliente:</strong> instituição, estado, regiões/comandos e identidade próprios; uso no celular como aplicativo instalável.</li></ul>' +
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
      '<p>Edite e aplique: nome da instituição, estado, rótulo e lista das regiões/comandos e cor principal mudam na hora e ficam salvos só neste aparelho. Na implantação real, esses valores vão para o arquivo <strong>config.js</strong> do cliente.</p>' +
      '<form class="vp-form" id="vp-form">' +
      '<label for="vp-inst">Instituição</label><input id="vp-inst" value="' + esc(c.instituicao) + '">' +
      '<label for="vp-estado">Estado</label><input id="vp-estado" value="' + esc(c.estado) + '">' +
      '<label for="vp-rotulo">Rótulo das regiões</label><input id="vp-rotulo" value="' + esc(c.regioesRotulo) + '">' +
      '<label for="vp-regioes">Regiões/comandos (uma por linha)</label><textarea id="vp-regioes">' + esc((c.regioes || []).join('\n')) + '</textarea>' +
      '<label for="vp-cor">Cor principal</label><input id="vp-cor" type="color" value="' + esc(c.corPrimaria || '#123a5f') + '">' +
      '<div class="vp-cta"><button type="submit">Aplicar configuração</button>' +
      '<button type="button" class="vp-ghost" id="vp-reset">Voltar ao exemplo</button></div></form>' +
      '<div class="vp-warn"><strong>Limite desta demonstração:</strong> a identidade e os rótulos mudam, mas a base de dados continua sendo a de exemplo de Minas Gerais. Outra instituição/estado exige carga de dados do TSE, homologação e login com banco compartilhado — previstos para a versão comercial.</div>',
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
      Object.keys(localStorage).filter((k) => k.indexOf('CBMMG_GESTAO_') === 0).forEach((k) => {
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
      '<p>Resumo da atuação parlamentar territorial gerado a partir do painel. Base de exemplo: ' + esc(cfg.demonstracao.baseExemplo || '') + '.</p>' +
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

  function toolbar() {
    const bar = document.createElement('nav');
    bar.className = 'vp-toolbar';
    bar.setAttribute('aria-label', 'Produto e demonstração');
    bar.innerHTML =
      '<button type="button" class="vp-main" id="vp-t-comercial">Apresentação e planos</button>' +
      '<button type="button" id="vp-t-config">Configurar cliente</button>' +
      '<button type="button" id="vp-t-report">Relatório para a chefia</button>';
    const main = document.querySelector('main');
    if (main && main.parentNode) main.parentNode.insertBefore(bar, main);
    bar.querySelector('#vp-t-comercial').addEventListener('click', openCommercial);
    bar.querySelector('#vp-t-config').addEventListener('click', openConfig);
    bar.querySelector('#vp-t-report').addEventListener('click', openReport);
  }

  applyIdentity();
  toolbar();
  let entered = false;
  try { entered = sessionStorage.getItem(SS_KEY) === '1'; } catch (e) {}
  if (!entered && !location.hash) openSplash();
})();
