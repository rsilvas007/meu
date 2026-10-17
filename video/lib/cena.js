/* Infra comum das cenas.
   Cada cena cria `const cena = Cena({ duracao })`, monta a timeline em `cena.tl` (pausada)
   e registra efeitos de texto que dependem do tempo (digitação, cursor, contadores) com
   cena.digitar / cena.cursor / cena.contar. Tudo é função do tempo, então
   window.__seek(t) gera exatamente o mesmo quadro na prévia e no render. */
(function () {
  window.Cena = function ({ id, duracao }) {
    // Duração e deixas vêm de lib/tempos.js (gerado do áudio real); `duracao` é só o valor de reserva.
    const tempos = (window.TEMPOS || {})[id] || {};
    duracao = tempos.dur || duracao;
    const deixas = tempos.deixas || {};
    const tl = gsap.timeline({ paused: true });
    const desenhos = [];
    const api = {
      tl, duracao,
      /* Segundos desde o início da cena em que a voz diz a deixa `nome` (ou `padrao` se não houver áudio). */
      deixa(nome, padrao) { return nome in deixas ? deixas[nome] : padrao; },
      /* Digita `texto` em `el` a partir de `inicio`, a `cps` caracteres por segundo.
         Retorna o instante em que termina. */
      digitar(el, texto, inicio, cps = 35) {
        const fim = inicio + texto.length / cps;
        desenhos.push((t) => {
          const n = t <= inicio ? 0 : t >= fim ? texto.length : Math.floor((t - inicio) * cps);
          if (el.__n !== n) { el.textContent = texto.slice(0, n); el.__n = n; }
        });
        return fim;
      },
      /* Cursor: sólido enquanto digita (entre `digitandoDe` e `digitandoAte`), pisca 2x/s fora disso. */
      cursor(el, digitandoDe = -1, digitandoAte = -1, visivelDe = 0, visivelAte = Infinity) {
        desenhos.push((t) => {
          let on = t >= visivelDe && t < visivelAte;
          if (on && !(t >= digitandoDe && t <= digitandoAte)) on = Math.floor(t * 2.2) % 2 === 0;
          el.style.visibility = on ? 'visible' : 'hidden';
        });
      },
      /* Contador inteiro de `de` a `ate` entre `inicio` e `inicio+dur`, com easing power2.out. */
      contar(el, de, ate, inicio, dur, fmt = (v) => String(v)) {
        const ease = gsap.parseEase('power2.out');
        desenhos.push((t) => {
          const p = Math.min(1, Math.max(0, (t - inicio) / dur));
          el.textContent = fmt(Math.round(de + (ate - de) * ease(p)));
        });
      },
      /* Digitação que preserva a marcação de `el` (cores de código, marca-texto): cada caractere
         vira um <span> e vai ficando visível. O cursor (opcional) acompanha o último caractere.
         Retorna o instante em que termina. */
      digitarRico(el, inicio, cps = 35, cursorEl = null) {
        const chars = [];
        const embrulhar = (no) => {
          [...no.childNodes].forEach((f) => {
            if (f.nodeType === 3) {
              const frag = document.createDocumentFragment();
              for (const c of f.textContent) {
                const sp = document.createElement('span'); sp.textContent = c; sp.style.visibility = 'hidden';
                frag.appendChild(sp); chars.push(sp);
              }
              f.replaceWith(frag);
            } else if (f !== cursorEl) embrulhar(f);
          });
        };
        embrulhar(el);
        const fim = inicio + chars.length / cps;
        let ultimo = -1;
        desenhos.push((t) => {
          const n = t <= inicio ? 0 : t >= fim ? chars.length : Math.floor((t - inicio) * cps);
          if (n === ultimo) return;
          chars.forEach((c, i) => { c.style.visibility = i < n ? 'visible' : 'hidden'; });
          if (cursorEl) { if (n > 0) chars[n - 1].after(cursorEl); else el.prepend(cursorEl); }
          ultimo = n;
        });
        return fim;
      },
      desenhar(fn) { desenhos.push(fn); },
      seek(t) { tl.seek(t, false); desenhos.forEach((f) => f(t)); },
    };

    window.__duracao = duracao;
    window.__seek = (t) => api.seek(t);

    const render = new URLSearchParams(location.search).has('render');
    window.addEventListener('load', () => {
      if (render) { api.seek(0); window.__pronto = document.fonts.ready.then(() => true); return; }
      // Prévia: ajusta o palco à janela e toca em loop.
      const palco = document.getElementById('palco');
      const ajustar = () => {
        const s = Math.min(innerWidth / palco.offsetWidth, innerHeight / palco.offsetHeight);
        document.documentElement.style.overflow = 'hidden';
        palco.style.transform = `scale(${s})`;
        document.body.style.width = document.documentElement.style.width = '100vw';
        document.body.style.height = document.documentElement.style.height = '100vh';
      };
      ajustar(); addEventListener('resize', ajustar);
      document.fonts.ready.then(() => {
        const t0 = performance.now();
        gsap.ticker.add(() => api.seek(((performance.now() - t0) / 1000) % (duracao + 1)));
        // ?audio=1 toca a voz no ponto certo da prévia (para conferir a sincronia no navegador)
        if (new URLSearchParams(location.search).has('audio') && tempos.inicio != null) {
          const a = new Audio('../audio/voz.wav'); a.currentTime = tempos.inicio; a.play().catch(() => {});
        }
      });
    });
    return api;
  };
})();
