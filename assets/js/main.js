/* GS Celulares & Acessórios — interações */
(() => {
  'use strict';

  /* ---------- Ano no rodapé ---------- */
  document.querySelectorAll('[data-ano]').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ---------- Menu mobile ---------- */
  const menuBotao = document.querySelector('.menu-botao');
  const menu = document.getElementById('menu');
  if (menuBotao && menu) {
    const fechar = () => { menu.classList.remove('aberto'); menuBotao.setAttribute('aria-expanded', 'false'); };
    menuBotao.addEventListener('click', () => {
      const abrir = !menu.classList.contains('aberto');
      menu.classList.toggle('aberto', abrir);
      menuBotao.setAttribute('aria-expanded', String(abrir));
    });
    menu.addEventListener('click', e => { if (e.target.closest('a')) fechar(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') fechar(); });
  }

  /* ---------- Placa ABERTO / FECHADO (horário de Belo Horizonte) ---------- */
  // dia: 0 = domingo … 6 = sábado. [abre, fecha] em horas.
  const HORARIO = { 0: [8, 13], 1: [8, 20], 2: [8, 20], 3: [8, 20], 4: [8, 20], 5: [8, 20], 6: [8, 20] };
  const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

  function agoraEmBH() {
    const partes = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false
    }).formatToParts(new Date());
    const p = Object.fromEntries(partes.map(x => [x.type, x.value]));
    const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
    return { dia, hora: (parseInt(p.hour, 10) % 24) + parseInt(p.minute, 10) / 60 };
  }

  function atualizarPlaca() {
    const placa = document.querySelector('[data-placa]');
    if (!placa) return;
    const { dia, hora } = agoraEmBH();
    const [abre, fecha] = HORARIO[dia];
    const estado = placa.querySelector('[data-placa-estado]');
    const detalhe = placa.querySelector('[data-placa-detalhe]');

    if (hora >= abre && hora < fecha) {
      placa.dataset.estado = 'aberto';
      estado.textContent = 'Aberto agora';
      detalhe.textContent = `Hoje até as ${fecha}h`;
    } else {
      placa.dataset.estado = 'fechado';
      estado.textContent = 'Fechado agora';
      if (hora < abre) {
        detalhe.textContent = `Abre hoje às ${abre}h`;
      } else {
        const amanha = (dia + 1) % 7;
        detalhe.textContent = `Abre ${amanha === 0 ? 'domingo' : 'amanhã'} às ${HORARIO[amanha][0]}h`;
      }
    }

    document.querySelectorAll('.horarios tr[data-dias]').forEach(tr => {
      tr.classList.toggle('hoje', tr.dataset.dias.split(',').map(Number).includes(dia));
    });
  }
  atualizarPlaca();
  setInterval(atualizarPlaca, 60 * 1000);

  /* ---------- WhatsApp flutuante: some quando a fachada está visível ---------- */
  const flutuante = document.querySelector('.flutuante');
  const fachada = document.querySelector('.hero');
  if (flutuante && fachada && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => flutuante.classList.toggle('escondido', e.isIntersecting), { threshold: 0.35 })
      .observe(fachada);
  }

  /* ---------- Carrossel de depoimentos ---------- */
  const carrossel = document.querySelector('[data-carrossel]');
  if (carrossel) {
    const trilho = carrossel.querySelector('.carrossel__trilho');
    const originais = [...trilho.children];
    const total = originais.length;
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const INTERVALO = 5000;
    let indice = 0, timer = null, pausadoPeloUsuario = reduzir, visivelNaTela = true;

    // cópias no fim para o loop parecer contínuo
    originais.forEach(el => {
      const c = el.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.inert = true;
      trilho.appendChild(c);
    });

    const passo = () => {
      const card = trilho.children[0];
      const gap = parseFloat(getComputedStyle(trilho).columnGap) || 0;
      return card.getBoundingClientRect().width + gap;
    };
    const posicionar = (animar = true) => {
      trilho.classList.toggle('sem-transicao', !animar || reduzir);
      trilho.style.transform = `translateX(${-indice * passo()}px)`;
    };
    const ir = (novo) => {
      if (novo < 0) { indice = total; posicionar(false); void trilho.offsetWidth; novo = total - 1; }
      indice = novo;
      posicionar(true);
      if (reduzir && indice >= total) { indice = 0; posicionar(false); }
    };
    trilho.addEventListener('transitionend', e => {
      if (e.target === trilho && indice >= total) { indice -= total; posicionar(false); }
    });

    const parar = () => { clearInterval(timer); timer = null; };
    const rodar = () => {
      parar();
      if (!pausadoPeloUsuario && visivelNaTela && !document.hidden) timer = setInterval(() => ir(indice + 1), INTERVALO);
    };

    const btnPausa = carrossel.querySelector('[data-carrossel-pausa]');
    const atualizarPausa = () => {
      btnPausa.setAttribute('aria-pressed', String(pausadoPeloUsuario));
      btnPausa.setAttribute('aria-label', pausadoPeloUsuario ? 'Retomar depoimentos' : 'Pausar depoimentos');
      btnPausa.querySelector('use').setAttribute('href', pausadoPeloUsuario ? '#i-play' : '#i-pause');
    };
    btnPausa.addEventListener('click', () => { pausadoPeloUsuario = !pausadoPeloUsuario; atualizarPausa(); rodar(); });
    carrossel.querySelector('[data-carrossel-prox]').addEventListener('click', () => { ir(indice + 1); rodar(); });
    carrossel.querySelector('[data-carrossel-ant]').addEventListener('click', () => { ir(indice - 1); rodar(); });

    // pausa enquanto a pessoa lê (mouse em cima ou foco do teclado)
    carrossel.addEventListener('mouseenter', parar);
    carrossel.addEventListener('mouseleave', rodar);
    carrossel.addEventListener('focusin', parar);
    carrossel.addEventListener('focusout', e => { if (!carrossel.contains(e.relatedTarget)) rodar(); });

    // deslizar no celular
    let toqueX = null;
    trilho.addEventListener('touchstart', e => { toqueX = e.touches[0].clientX; parar(); }, { passive: true });
    trilho.addEventListener('touchend', e => {
      if (toqueX === null) return;
      const dx = e.changedTouches[0].clientX - toqueX;
      if (Math.abs(dx) > 40) ir(indice + (dx < 0 ? 1 : -1));
      toqueX = null; rodar();
    }, { passive: true });

    // só anda quando está visível na tela e a aba está aberta
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { visivelNaTela = e.isIntersecting; rodar(); }, { threshold: 0.3 }).observe(carrossel);
    }
    document.addEventListener('visibilitychange', rodar);
    window.addEventListener('resize', () => posicionar(false));

    atualizarPausa();
    posicionar(false);
    rodar();
  }

  /* ---------- Galeria com foto ampliada ---------- */
  const dialog = document.querySelector('.lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return; // sem suporte: os links abrem a foto normalmente

  // Uma lista única de fotos, na ordem de data-lightbox.
  const fotos = [];
  document.querySelectorAll('a[data-lightbox]').forEach(a => {
    const i = Number(a.dataset.lightbox);
    if (!fotos[i]) fotos[i] = { src: a.getAttribute('href'), alt: a.querySelector('img')?.alt || '' };
  });

  const img = dialog.querySelector('.lightbox__img');
  const legenda = dialog.querySelector('[data-lb-legenda]');
  const contador = dialog.querySelector('[data-lb-contador]');
  let atual = 0;
  let origem = null;

  function mostrar(i) {
    atual = (i + fotos.length) % fotos.length;
    const f = fotos[atual];
    img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
    img.src = f.src;
    img.alt = f.alt;
    legenda.textContent = f.alt;
    contador.textContent = `${atual + 1} / ${fotos.length}`;
    // pré-carrega a próxima
    const prox = new Image(); prox.src = fotos[(atual + 1) % fotos.length].src;
  }

  function abrir(i, gatilho) {
    origem = gatilho;
    mostrar(i);
    dialog.showModal();
    document.body.classList.add('travado');
  }

  dialog.addEventListener('close', () => {
    document.body.classList.remove('travado');
    if (origem) origem.focus({ preventScroll: true });
  });

  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-lightbox]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    abrir(Number(a.dataset.lightbox), a);
  });

  dialog.querySelector('[data-lb-fechar]').addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-lb-ant]').addEventListener('click', () => mostrar(atual - 1));
  dialog.querySelector('[data-lb-prox]').addEventListener('click', () => mostrar(atual + 1));
  // clicar fora da foto fecha
  dialog.addEventListener('click', e => { if (e.target === dialog || e.target.classList.contains('lightbox__palco')) dialog.close(); });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); mostrar(atual - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); mostrar(atual + 1); }
  });

  // deslizar no celular
  let x0 = null, y0 = null;
  dialog.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  dialog.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) mostrar(atual + (dx < 0 ? 1 : -1));
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) dialog.close();
    x0 = y0 = null;
  }, { passive: true });
})();
