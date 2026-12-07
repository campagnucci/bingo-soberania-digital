{
  const TEMAS = window.TEMAS || [];
  const MITOS = window.MITOS || [];
  const temaPor = Object.fromEntries(TEMAS.map(t => [t.id, t]));
  const LETRAS = "BINGO";
  const FREE = 12; // casa central, livre
  const KEY = "bingo-soberania-abertos";

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let abertos = new Set();
  try { abertos = new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch (e) {}
  const salvar = () => { try { localStorage.setItem(KEY, JSON.stringify([...abertos])); } catch (e) {} };

  // monta as 25 casas: 24 mitos + a casa livre no centro
  const casas = [];
  let m = 0;
  for (let i = 0; i < 25; i++) casas.push(i === FREE ? null : { ...MITOS[m], idx: m++ });

  const grid = document.getElementById("grid");
  const rotulo = i => LETRAS[i % 5] + "·" + (Math.floor(i / 5) + 1);

  grid.innerHTML = casas.map((c, i) => {
    if (!c) return `<li class="cell free" data-i="${i}"><div class="inner"><div class="face">
      <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="6" stroke-dasharray="10 8"/><path d="M50 18l9 21 23 2-17 15 5 22-20-12-20 12 5-22-17-15 23-2z" fill="var(--c2)"/></svg>
      <strong>Casa livre</strong><small>Soberania é de todo mundo</small></div></div></li>`;
    const t = temaPor[c.tema] || TEMAS[0];
    return `<li class="cell ${t.cor}" data-i="${i}" data-tema="${esc(t.id)}">
      <div class="inner">
        <button type="button" class="face front" aria-label="Mito ${rotulo(i)}: ${esc(c.mito)}. Virar para ver a resposta">
          <span class="meta"><span class="num">${rotulo(i)}</span><span class="tag">${esc(t.nome)}</span></span>
          <span class="myth">${esc(c.mito)}</span>
          <span class="hint">Toque para desmontar</span>
        </button>
        <div class="face back" inert>
          <span class="stamp">Desmontado</span>
          <span class="lbl">Na real</span>
          <p>${esc(c.real)}</p>
          <div class="acts">
            <button type="button" class="more">Ler mais</button>
            <button type="button" class="turn">Virar</button>
          </div>
        </div>
      </div>
    </li>`;
  }).join("");

  const cells = [...grid.querySelectorAll(".cell")];
  const elCount = document.getElementById("count");
  const elFill = document.getElementById("meterFill");
  const elLines = document.getElementById("lines");
  document.getElementById("total").textContent = MITOS.length;

  // linhas, colunas e diagonais da cartela 5x5
  const LINHAS = [];
  for (let r = 0; r < 5; r++) LINHAS.push([0, 1, 2, 3, 4].map(c => r * 5 + c));
  for (let c = 0; c < 5; c++) LINHAS.push([0, 1, 2, 3, 4].map(r => r * 5 + c));
  LINHAS.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);
  const marcada = i => i === FREE || abertos.has(i);
  let feitas = new Set(LINHAS.map((l, k) => l.every(marcada) ? k : -1).filter(k => k >= 0));

  const toast = document.getElementById("toast");
  let tt;
  const avisar = html => {
    toast.innerHTML = html;
    toast.classList.add("show");
    clearTimeout(tt);
    tt = setTimeout(() => toast.classList.remove("show"), 3200);
  };

  const placar = () => {
    elCount.textContent = abertos.size;
    elFill.style.width = (abertos.size / MITOS.length * 100) + "%";
    const n = feitas.size;
    elLines.textContent = n ? `· ${n} ${n === 1 ? "linha" : "linhas"} de bingo` : "";
  };

  const pintar = (cell, aberto) => {
    cell.classList.toggle("open", aberto);
    cell.querySelector(".front").inert = aberto;
    cell.querySelector(".back").inert = !aberto;
  };

  const conferir = () => {
    const agora = new Set(LINHAS.map((l, k) => l.every(marcada) ? k : -1).filter(k => k >= 0));
    const novas = [...agora].filter(k => !feitas.has(k));
    feitas = agora;
    if (novas.length) {
      novas.forEach(k => LINHAS[k].forEach(i => {
        const c = cells[i]; c.classList.remove("win"); void c.offsetWidth; c.classList.add("win");
      }));
      avisar(abertos.size === MITOS.length ? "<b>Cartela cheia!</b> Todos os mitos desmontados." : "<b>Bingo!</b> Você fechou uma linha.");
    } else if (abertos.size === MITOS.length) {
      avisar("<b>Cartela cheia!</b> Todos os mitos desmontados.");
    }
  };

  const virar = (i, aberto) => {
    const cell = cells[i];
    if (aberto) abertos.add(i); else abertos.delete(i);
    pintar(cell, aberto);
    salvar();
    if (aberto) conferir(); else feitas = new Set(LINHAS.map((l, k) => l.every(marcada) ? k : -1).filter(k => k >= 0));
    placar();
    cell.querySelector(aberto ? ".back .more" : ".front").focus({ preventScroll: true });
  };

  // modal com o texto completo
  const modal = document.getElementById("modal");
  const abrirModal = i => {
    const c = casas[i];
    const t = temaPor[c.tema] || TEMAS[0];
    modal.className = t.cor;
    document.getElementById("mCat").textContent = t.nome;
    document.getElementById("mNum").textContent = rotulo(i);
    document.getElementById("mTitle").textContent = c.mito;
    document.getElementById("mBody").innerHTML = `<p><strong>${esc(c.real)}</strong></p>` + (c.detalhe || ""); // detalhe vem do próprio repositório
    document.getElementById("mRefs").innerHTML = (c.refs || []).map(r => `<li><a href="${esc(r.url)}" rel="noopener">${esc(r.titulo)}</a></li>`).join("");
    if (modal.showModal) modal.showModal(); else modal.setAttribute("open", "");
    // começa sempre do topo: o foco automático iria para o primeiro link (as fontes, no fim do texto)
    const titulo = document.getElementById("mTitle");
    titulo.focus({ preventScroll: true });
    modal.scrollTop = 0;
  };
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

  grid.addEventListener("click", e => {
    const cell = e.target.closest(".cell");
    if (!cell || cell.classList.contains("free")) return;
    const i = +cell.dataset.i;
    if (e.target.closest(".front")) virar(i, true);
    else if (e.target.closest(".turn")) virar(i, false);
    else if (e.target.closest(".more")) abrirModal(i);
    else if (e.target.closest(".back")) virar(i, false); // tocar no verso também desvira
  });

  // filtros por tema
  const filtros = document.getElementById("filters");
  filtros.innerHTML = `<button type="button" aria-pressed="true" data-t="">Todos os temas</button>` +
    TEMAS.map(t => `<button type="button" aria-pressed="false" data-t="${esc(t.id)}" style="--sw:var(--${t.cor})">${esc(t.nome)}</button>`).join("");
  filtros.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    filtros.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    const t = b.dataset.t;
    cells.forEach(c => c.classList.toggle("dim", !!t && c.dataset.tema !== t));
  });

  document.getElementById("reset").addEventListener("click", () => {
    abertos.clear();
    feitas = new Set();
    cells.forEach(c => { if (!c.classList.contains("free")) pintar(c, false); });
    salvar();
    placar();
  });

  // aviso de site em construção (fica fechado até a pessoa fechar a aba)
  const obra = document.getElementById("obra");
  if (obra) {
    try { if (sessionStorage.getItem("bingo-obra-fechado") === "1") obra.hidden = true; } catch (e) {}
    document.getElementById("fecharObra").addEventListener("click", () => {
      obra.hidden = true;
      try { sessionStorage.setItem("bingo-obra-fechado", "1"); } catch (e) {}
    });
  }

  // estado inicial
  cells.forEach((c, i) => { if (i !== FREE) pintar(c, abertos.has(i)); });
  placar();
}

