/* Vínculo Parlamentar (demonstração) — instalacao como aplicativo (PWA).
   Sem trava de acesso: o painel abre normalmente no navegador;
   este script apenas convida a instalar e registra o service worker
   para abrir offline depois da primeira visita.
   Nenhum dado sai do aparelho por este script. */
(() => {
  'use strict';

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => { /* offline e opcional */ });
    });
  }

  const standalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (standalone) return; // ja instalado: nenhum convite

  const DISMISS_KEY = 'vinculo-parlamentar-instalar-dispensado-ate';
  try {
    const until = Number(localStorage.getItem(DISMISS_KEY) || 0);
    if (until && Date.now() < until) return;
  } catch (e) { /* armazenamento indisponivel: segue sem memoria */ }

  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let deferredPrompt = null;

  const banner = document.createElement('div');
  banner.id = 'pwa-install-banner';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Instalar o Vínculo Parlamentar');
  banner.style.cssText =
    'position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));' +
    'z-index:90;max-width:560px;margin:auto;background:#fff;border:1px solid #e3c3c8;' +
    'border-left:5px solid #8f1825;border-radius:14px;box-shadow:0 10px 30px rgba(30,20,25,.22);' +
    'padding:13px 14px;display:none;gap:12px;align-items:center;' +
    'font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#182538';
  banner.innerHTML =
    '<img src="icons/icon-192.png" alt="" width="46" height="46" style="border-radius:11px;flex:0 0 auto">' +
    '<div style="flex:1;min-width:0">' +
      '<strong style="display:block;font-size:14px">Instale o Vínculo Parlamentar</strong>' +
      '<span style="display:block;font-size:12px;color:#5e6875;line-height:1.4;margin-top:2px">' +
        'Tenha o painel na tela do celular e abra mesmo sem internet depois da primeira visita.</span>' +
    '</div>' +
    '<button type="button" id="pwa-install-btn" style="flex:0 0 auto;min-height:44px;border:0;' +
      'border-radius:10px;background:#8f1825;color:#fff;font-weight:700;padding:9px 14px;cursor:pointer">' +
      'Instalar</button>' +
    '<button type="button" id="pwa-install-close" aria-label="Fechar convite de instalação" ' +
      'style="flex:0 0 auto;min-width:44px;min-height:44px;border:0;background:transparent;' +
      'font-size:20px;color:#5e6875;cursor:pointer">×</button>';

  const help = document.createElement('div');
  help.id = 'pwa-install-help';
  help.setAttribute('role', 'dialog');
  help.setAttribute('aria-label', 'Como instalar o Vínculo Parlamentar');
  help.style.cssText =
    'position:fixed;inset:0;z-index:95;background:rgba(20,16,20,.55);display:none;' +
    'align-items:center;justify-content:center;padding:18px;' +
    'font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';
  help.innerHTML =
    '<div style="background:#fff;border-radius:16px;max-width:420px;width:100%;padding:20px;color:#182538">' +
      '<strong style="display:block;font-size:16px;margin-bottom:10px">Instalar o Vínculo Parlamentar</strong>' +
      '<ol style="margin:0 0 14px;padding-left:20px;font-size:14px;line-height:1.65">' +
        '<li>Toque em <strong>Compartilhar</strong> no Safari (quadrado com seta para cima).</li>' +
        '<li>Role a lista e toque em <strong>Adicionar à Tela de Início</strong>.</li>' +
        '<li>Toque em <strong>Adicionar</strong>, no canto superior direito.</li>' +
      '</ol>' +
      '<p style="font-size:12px;color:#5e6875;line-height:1.5;margin:0 0 14px">' +
        'O ícone do brasão fica na tela do celular. A gestão continua salva apenas neste aparelho.</p>' +
      '<button type="button" id="pwa-install-help-ok" style="width:100%;min-height:46px;border:0;' +
        'border-radius:10px;background:#8f1825;color:#fff;font-weight:700;cursor:pointer">Entendi</button>' +
    '</div>';

  function show() { banner.style.display = 'flex'; }
  function hide() { banner.style.display = 'none'; }

  document.addEventListener('DOMContentLoaded', () => {
    document.body.appendChild(banner);
    document.body.appendChild(help);

    document.getElementById('pwa-install-close').addEventListener('click', () => {
      hide();
      try { localStorage.setItem(DISMISS_KEY, String(Date.now() + 7 * 24 * 60 * 60 * 1000)); } catch (e) {}
    });
    document.getElementById('pwa-install-help-ok').addEventListener('click', () => {
      help.style.display = 'none';
    });
    help.addEventListener('click', (e) => { if (e.target === help) help.style.display = 'none'; });

    document.getElementById('pwa-install-btn').addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice.catch(() => null);
        deferredPrompt = null;
        if (choice && choice.outcome === 'accepted') hide();
      } else if (isIOS) {
        help.style.display = 'flex';
      }
    });

    // iPhone/iPad: o Safari nao oferece prompt; mostrar o convite com instrucao.
    if (isIOS) show();
  });

  // Android/Chrome/Edge: mostrar o convite quando o navegador oferecer a instalacao.
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    show();
  });
  window.addEventListener('appinstalled', () => { deferredPrompt = null; hide(); });
})();
