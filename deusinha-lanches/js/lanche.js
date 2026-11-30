/* Desenha o lanche em camadas (SVG) a partir dos ingredientes.
   Lanche.svg(ing, {forma:'burguer'|'dog', extras:{bacon:1}, sem:['tomate'], anim:Set|true})
   Lanche.icone(nome) desenha fritas, espeto, copo, lata, jantinha. */
(function () {
  const W = 300;
  let semente = 7;
  const rnd = () => ((semente = (semente * 9301 + 49297) % 233280) / 233280);

  // "2 hamburguers" -> {tipo:'carne', n:2}
  function lerIngrediente(txt, forma) {
    const m = txt.trim().toLowerCase().match(/^(\d+)\s+(.*)$/);
    const n = m ? +m[1] : 1;
    const nome = m ? m[2] : txt.toLowerCase();
    const mapa = [
      [/hamburg/, "carne"], [/^carne/, forma === "dog" ? "moida" : "carne"], [/cheddar/, "cheddar"], [/queijo/, "queijo"],
      [/presunto/, "presunto"], [/calabresa/, "calabresa"], [/salsicha/, "salsicha"], [/ovo/, "ovo"], [/bacon/, "bacon"],
      [/frango/, "frango"], [/alface/, "alface"], [/tomate/, "tomate"], [/batata/, "batata"], [/milho/, "milho"],
      [/maionese/, "maionese"], [/ketchup/, "ketchup"]
    ];
    for (const [re, tipo] of mapa) if (re.test(nome)) return { tipo, n };
    return null;
  }

  // ordem de baixo para cima
  const ORDEM_B = ["carne", "moida", "frango", "cheddar", "presunto", "calabresa", "salsicha", "ovo", "bacon", "batata", "milho", "alface", "tomate", "maionese", "ketchup"];
  const ORDEM_D = ["salsicha", "calabresa", "frango", "moida", "carne", "presunto", "queijo", "cheddar", "ovo", "bacon", "milho", "batata", "alface", "tomate", "maionese", "ketchup"];

  function contar(ing, forma, extras, sem) {
    const c = {};
    ing.forEach((t) => { const r = lerIngrediente(t, forma); if (r && !sem.includes(r.tipo)) c[r.tipo] = (c[r.tipo] || 0) + r.n; });
    const mapaExtra = { ovo: "ovo", salsicha: "salsicha", frango: "frango", bacon: "bacon", cheddar: "cheddar", carne: forma === "dog" ? "moida" : "carne" };
    Object.entries(extras || {}).forEach(([k, n]) => { if (n > 0 && mapaExtra[k]) c[mapaExtra[k]] = (c[mapaExtra[k]] || 0) + n; });
    return c;
  }

  // ---------- camadas: cada uma devolve {h, d(y)} ----------
  const L = {
    paoBase: { h: 30, d: (y) => `<path d="M38 ${y + 2}h224q10 0 9 9l-3 11q-3 10-18 10H50q-15 0-18-10l-3-11q-1-9 9-9z" fill="#E39A43"/><path d="M40 ${y + 2}h220q9 0 9 6H31q0-6 9-6z" fill="#F4C27E"/>` },
    carne: { h: 24, d: (y) => `<rect x="30" y="${y}" width="240" height="26" rx="13" fill="#5B2C19"/><path d="M48 ${y + 8}h22M92 ${y + 15}h30M150 ${y + 7}h24M200 ${y + 16}h28M236 ${y + 9}h14" stroke="#3E1C0F" stroke-width="3" stroke-linecap="round"/><path d="M42 ${y + 3}h216" stroke="#7A4128" stroke-width="3" stroke-linecap="round" opacity=".7"/>` },
    moida: { h: 16, d: (y) => { let s = ""; for (let i = 0; i < 20; i++) s += `<circle cx="${44 + i * 11 + rnd() * 6}" cy="${y + 8 + rnd() * 6 - 3}" r="${6 + rnd() * 3}" fill="${i % 3 ? "#6A341E" : "#4B2312"}"/>`; return s; } },
    queijo: { h: 7, d: (y) => `<path d="M26 ${y}h248v7l-10 0-8 16-9-16H170l-7 22-8-22H96l-9 14-8-14H40l-6 9-8-9z" fill="#FFC21A"/>` },
    cheddar: { h: 8, d: (y) => `<path d="M28 ${y}h244q4 0 4 5 0 6-10 6-8 0-9 10-1 9-8 9t-8-9q-1-10-12-10H150q-10 0-10 14t-9 14-9-14q0-14-10-14H70q-9 0-10 8t-8 8-8-8q-1-8-10-8-10 0-10-6 0-5 4-5z" fill="#FF8A1F"/>` },
    presunto: { h: 7, d: (y) => `<path d="M30 ${y + 4}q20-6 40 0t40 0 40 0 40 0 40 0 40 0v6q-20 6-40 0t-40 0-40 0-40 0-40 0-40 0z" fill="#F3A0A6" stroke="#DE7E87" stroke-width="1.5"/>` },
    calabresa: { h: 11, d: (y) => { let s = ""; for (let i = 0; i < 8; i++) { const x = 46 + i * 30; s += `<ellipse cx="${x}" cy="${y + 7}" rx="17" ry="7" fill="#B3352A"/><circle cx="${x - 5}" cy="${y + 6}" r="2" fill="#F0B39A"/><circle cx="${x + 6}" cy="${y + 8}" r="1.6" fill="#F0B39A"/>`; } return s; } },
    salsicha: { h: 15, d: (y) => `<rect x="36" y="${y + 1}" width="112" height="15" rx="7.5" fill="#C24E32"/><rect x="152" y="${y + 1}" width="112" height="15" rx="7.5" fill="#C24E32"/><path d="M46 ${y + 5}h90M162 ${y + 5}h90" stroke="#E07A57" stroke-width="2.5" stroke-linecap="round"/>` },
    ovo: { h: 13, d: (y) => `<path d="M40 ${y + 8}q8-9 40-8 30-6 60 0 40-4 70-1 32-2 50 6 4 8-12 10-60 3-100 2-50 2-46-4z" fill="#FFFDF5"/><ellipse cx="150" cy="${y + 7}" rx="20" ry="8" fill="#FFB000"/><ellipse cx="144" cy="${y + 5}" rx="6" ry="2.4" fill="#FFD866"/>` },
    bacon: { h: 11, d: (y) => `<path d="M34 ${y + 6}q16-9 32 0t32 0 32 0 32 0 32 0 32 0 32 0" fill="none" stroke="#A3341F" stroke-width="9" stroke-linecap="round"/><path d="M34 ${y + 6}q16-9 32 0t32 0 32 0 32 0 32 0 32 0 32 0" fill="none" stroke="#F0A68A" stroke-width="2.4" stroke-linecap="round"/>` },
    frango: { h: 14, d: (y) => `<rect x="34" y="${y}" width="232" height="16" rx="8" fill="#D8A062"/><path d="M50 ${y + 5}l14 6M84 ${y + 4}l16 7M122 ${y + 5}l12 6M160 ${y + 4}l16 7M198 ${y + 5}l12 6M232 ${y + 4}l14 6" stroke="#B57A3E" stroke-width="2.5" stroke-linecap="round"/>` },
    batata: { h: 12, d: (y) => { let s = ""; for (let i = 0; i < 46; i++) { const x = 40 + rnd() * 220, yy = y + 2 + rnd() * 10, a = rnd() * 60 - 30; s += `<rect x="${x}" y="${yy}" width="16" height="3" rx="1.5" fill="${i % 4 ? "#F6C453" : "#E9A93A"}" transform="rotate(${a} ${x + 8} ${yy + 1.5})"/>`; } return s; } },
    milho: { h: 5, d: (y) => { let s = ""; for (let i = 0; i < 22; i++) s += `<circle cx="${44 + rnd() * 212}" cy="${y + 2 + rnd() * 5}" r="3.4" fill="#FFD23F" stroke="#E8AE12" stroke-width="1"/>`; return s; } },
    alface: { h: 10, d: (y) => `<path d="M22 ${y + 8}q10-12 22-2 10-10 22 0 12-10 24 0 11-10 23 0 11-10 23 0 12-10 24 0 11-10 23 0 11-10 23 0 12-10 24 0 11-10 23 0 10-10 25 2l-4 6q-130 6-256 0z" fill="#6DBE3B"/><path d="M26 ${y + 12}q125 6 248 0" stroke="#4E9A2A" stroke-width="3" fill="none"/>` },
    tomate: { h: 9, d: (y) => `<rect x="38" y="${y}" width="72" height="12" rx="6" fill="#E2412D"/><rect x="114" y="${y}" width="72" height="12" rx="6" fill="#E2412D"/><rect x="190" y="${y}" width="72" height="12" rx="6" fill="#E2412D"/><path d="M50 ${y + 6}h48M126 ${y + 6}h48M202 ${y + 6}h48" stroke="#F78868" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"/>` },
    maionese: { h: 4, d: (y) => `<path d="M48 ${y + 3}l20 4 20-6 20 6 20-6 20 6 20-6 20 6 20-6 20 6 20-6 20 4" fill="none" stroke="#FFF6DA" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` },
    ketchup: { h: 4, d: (y) => `<path d="M56 ${y + 2}l20 5 20-6 20 6 20-6 20 6 20-6 20 6 20-6 20 6 20-5" fill="none" stroke="#D9271C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` },
    paoTopo: { h: 64, d: (y) => { let s = `<path d="M24 ${y + 62}C24 ${y + 16} 84 ${y - 2} 150 ${y - 2}S276 ${y + 16} 276 ${y + 62}q0 6-7 6H31q-7 0-7-6z" fill="#EA9E45"/><path d="M24 ${y + 58}q126 10 252 0v4q0 6-7 6H31q-7 0-7-6z" fill="#D88935"/><path d="M52 ${y + 30}C72 ${y + 12} 110 ${y + 6} 150 ${y + 6}" stroke="#F8CD8C" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`;
      const g = [[90, 20], [120, 14], [152, 12], [184, 16], [212, 24], [76, 36], [108, 30], [140, 28], [172, 30], [204, 38], [232, 42], [96, 46], [128, 44], [160, 44], [192, 48]];
      g.forEach(([x, dy], i) => { s += `<ellipse cx="${x}" cy="${y + dy}" rx="4.2" ry="2.2" fill="#FFF3DA" transform="rotate(${(i % 2 ? 1 : -1) * 25} ${x} ${y + dy})"/>`; });
      return s; } }
  };

  // ---------- montagem ----------
  function svg(ing, o = {}) {
    semente = 7;
    const forma = o.forma || "burguer";
    const c = contar(ing, forma, o.extras, o.sem || []);
    const pilha = []; // [{key, layer}]
    if (forma === "dog") return dog(c, o);

    let queijos = Math.min(c.queijo || 0, 3);
    pilha.push(["paoBase", "paoBase"]);
    const carnes = Math.min(c.carne || 0, 3);
    for (let i = 0; i < carnes; i++) { pilha.push(["carne" + i, "carne"]); if (queijos > 0) { pilha.push(["queijo" + i, "queijo"]); queijos--; } }
    ORDEM_B.slice(1).forEach((t) => {
      if (t === "carne") return;
      for (let i = 0; i < (c[t] || 0) && i < 3; i++) pilha.push([t + i, t]);
      if (t === "frango") while (queijos > 0) { pilha.push(["queijo" + (9 - queijos), "queijo"]); queijos--; }
    });
    while (queijos-- > 0) pilha.push(["queijoX" + queijos, "queijo"]);
    pilha.push(["paoTopo", "paoTopo"]);

    const sobre = 5; // sobreposição entre camadas
    let alt = pilha.reduce((s, [, t]) => s + L[t].h - sobre, 0) + 40;
    let y = alt - 6;
    let out = "";
    const camadas = [];
    pilha.forEach(([key, t], i) => { y -= L[t].h - sobre; camadas.push({ key, t, y, i }); });
    const minY = Math.min(...camadas.map((c) => c.y)) - 8;
    camadas.forEach(({ key, t, y, i }) => {
      const novo = o.anim === true || (o.anim instanceof Set && !o.anim.has(key));
      out += `<g class="cam${novo ? " cai" : ""}" data-k="${key}" style="--i:${i}">${L[t].d(y)}</g>`;
    });
    const h = alt - minY;
    return { svg: `<svg viewBox="0 ${minY} ${W} ${h}" xmlns="http://www.w3.org/2000/svg" role="img"><ellipse class="sombra" cx="150" cy="${alt - 2}" rx="120" ry="7" fill="rgba(0,0,0,.35)"/>${out}</svg>`, keys: new Set(camadas.map((c) => c.key)) };
  }

  function dog(c, o) {
    // pão atrás, recheio em camadas finas, pão da frente
    const tops = [];
    ORDEM_D.forEach((t) => { for (let i = 0; i < Math.min(c[t] || 0, 2); i++) tops.push([t + i, t]); });
    const fino = { salsicha: 18, calabresa: 12, frango: 12, moida: 12, carne: 12, presunto: 6, queijo: 7, cheddar: 8, ovo: 10, bacon: 9, milho: 6, batata: 12, alface: 8, tomate: 8, maionese: 5, ketchup: 5 };
    let y = 150; const partes = [];
    tops.forEach(([key, t], i) => { y -= fino[t]; partes.push({ key, t, y, i }); });
    const topo = Math.min(y - 14, 96);
    let out = `<g class="cam" data-k="pao-tras"><path d="M24 ${topo + 40}q0-${36} 40-${36}h172q40 0 40 ${36}v40H24z" fill="#D98B3A"/><path d="M60 ${topo + 10}h180" stroke="#F0B46A" stroke-width="6" stroke-linecap="round" opacity=".7"/></g>`;
    partes.forEach(({ key, t, y, i }) => {
      const novo = o.anim === true || (o.anim instanceof Set && !o.anim.has(key));
      let d;
      if (t === "salsicha") d = `<rect x="10" y="${y}" width="280" height="24" rx="12" fill="#C24E32"/><path d="M26 ${y + 7}h248" stroke="#E07A57" stroke-width="3" stroke-linecap="round"/>`;
      else d = `<g transform="translate(150 ${y}) scale(.95 1) translate(-150 ${-y})">${L[t] ? L[t].d(y) : ""}</g>`;
      out += `<g class="cam${novo ? " cai" : ""}" data-k="${key}" style="--i:${i}">${d}</g>`;
    });
    out += `<g class="cam" data-k="pao-frente"><path d="M18 150q0 34 40 34h184q40 0 40-34z" fill="#E9A04B"/><path d="M40 162q110 16 220 0" stroke="#F6C784" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
    const minY = Math.min(topo, y) - 10;
    return { svg: `<svg viewBox="0 ${minY} ${W} ${200 - minY}" xmlns="http://www.w3.org/2000/svg" role="img"><ellipse class="sombra" cx="150" cy="188" rx="130" ry="7" fill="rgba(0,0,0,.35)"/>${out}</svg>`, keys: new Set(partes.map((p) => p.key)) };
  }

  const ICONES = {
    fritas: `<svg viewBox="0 0 120 120"><g fill="#F6C453" stroke="#D99A23" stroke-width="2"><rect x="30" y="14" width="10" height="56" rx="3" transform="rotate(-10 35 40)"/><rect x="44" y="8" width="10" height="60" rx="3"/><rect x="58" y="12" width="10" height="58" rx="3" transform="rotate(6 63 40)"/><rect x="72" y="16" width="10" height="54" rx="3" transform="rotate(14 77 40)"/><rect x="52" y="20" width="10" height="50" rx="3" transform="rotate(-4 57 45)"/></g><path d="M22 52h76l-10 58H32z" fill="#E6307F"/><path d="M22 52h76l-2 10H24z" fill="#C21E66"/><path d="M48 74c0-8 24-8 24 0 0 10-24 10-24 0z" fill="#F6EBDD"/></svg>`,
    espeto: `<svg viewBox="0 0 120 120"><path d="M14 106L104 16" stroke="#C9A27A" stroke-width="5" stroke-linecap="round"/><g transform="rotate(-45 60 60)"><rect x="26" y="48" width="20" height="24" rx="6" fill="#7A3A1E"/><rect x="50" y="48" width="20" height="24" rx="6" fill="#9A4A26"/><rect x="74" y="48" width="20" height="24" rx="6" fill="#7A3A1E"/><path d="M30 54h12M54 58h12M78 54h12" stroke="#4E2310" stroke-width="3" stroke-linecap="round"/></g></svg>`,
    copo: `<svg viewBox="0 0 120 120"><path d="M70 6l-6 26" stroke="#E6307F" stroke-width="6" stroke-linecap="round"/><path d="M30 30h60l-8 82H38z" fill="#F6EBDD" opacity=".25"/><path d="M33 48h54l-6 64H39z" fill="#FFB347"/><path d="M33 48h54l-1 8H34z" fill="#FFD08A"/><path d="M30 30h60" stroke="#F6EBDD" stroke-width="4" stroke-linecap="round"/></svg>`,
    lata: `<svg viewBox="0 0 120 120"><rect x="34" y="14" width="52" height="94" rx="10" fill="#D8202A"/><rect x="34" y="14" width="52" height="12" rx="6" fill="#C9C9C9"/><rect x="34" y="96" width="52" height="12" rx="6" fill="#B5B5B5"/><path d="M42 50q18 10 36-4" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="40" y="30" width="6" height="60" rx="3" fill="#fff" opacity=".25"/></svg>`,
    jantinha: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="72" rx="50" ry="30" fill="#F6EBDD"/><ellipse cx="60" cy="70" rx="42" ry="23" fill="#fff"/><circle cx="44" cy="64" r="13" fill="#FFFDF5" stroke="#E9E1D3"/><path d="M58 52q14-6 26 4 6 10-8 14-16 2-20-8z" fill="#B97A3A"/><path d="M40 78q10 8 22 2" stroke="#E2412D" stroke-width="6" stroke-linecap="round"/><rect x="66" y="74" width="20" height="9" rx="4" fill="#F2D49B"/><path d="M14 30L100 96" stroke="#C9A27A" stroke-width="4" stroke-linecap="round"/><rect x="26" y="32" width="14" height="12" rx="4" fill="#7A3A1E" transform="rotate(37 33 38)"/></svg>`
  };
  ICONES.burguer = null; ICONES.dog = null; ICONES.frango = null;

  window.Lanche = { svg, icone: (n) => ICONES[n] || ICONES.lata, ler: lerIngrediente };
})();
