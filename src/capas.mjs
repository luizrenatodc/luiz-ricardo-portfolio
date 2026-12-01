// Primeira tela de cada projeto, em HTML. O gerador abre cada uma em 1600x1000 e salva projetos/<slug>/capa.png.
// Dados das telas são fictícios (demonstração).

const fontes = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700;800&family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">`;

const base = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1600px;height:1000px;overflow:hidden}
body{font-family:Manrope,sans-serif;background:#07080d;color:#eef1f7;-webkit-font-smoothing:antialiased}
.mono{font-family:'JetBrains Mono',monospace}
.disp{font-family:Unbounded,sans-serif;letter-spacing:-.02em}
.app{display:grid;grid-template-columns:240px 1fr;height:100%}
.side{background:#0c0e16;border-right:1px solid #1b1f2c;padding:28px 20px;display:flex;flex-direction:column;gap:6px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:18px;margin-bottom:26px}
.logo i{width:30px;height:30px;border-radius:9px;background:#c6ff3d;display:grid;place-items:center;color:#07080d;font-style:normal;font-family:Unbounded;font-size:13px}
.nav{padding:10px 12px;border-radius:10px;color:#8b92a8;font-size:14px;font-weight:600}
.nav.on{background:#161a26;color:#eef1f7}
.nav.on:before{content:'';display:inline-block;width:7px;height:7px;border-radius:50%;background:#c6ff3d;margin-right:9px;vertical-align:middle}
.main{padding:28px 34px;display:flex;flex-direction:column;gap:20px;min-width:0}
.top{display:flex;justify-content:space-between;align-items:center}
.top h1{font-family:Unbounded;font-size:26px;font-weight:700;letter-spacing:-.02em}
.top p{color:#8b92a8;font-size:14px;margin-top:4px}
.pill{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border-radius:99px;font-size:13px;font-weight:700}
.live{background:rgba(198,255,61,.12);color:#c6ff3d}
.live:before{content:'';width:8px;height:8px;border-radius:50%;background:#c6ff3d;box-shadow:0 0 0 4px rgba(198,255,61,.2)}
.card{background:#0f121b;border:1px solid #1b1f2c;border-radius:16px;padding:18px 20px}
.lbl{font-size:12px;color:#8b92a8;font-weight:700;text-transform:uppercase;letter-spacing:.08em}
.big{font-family:Unbounded;font-size:30px;font-weight:700;margin-top:8px;letter-spacing:-.02em}
.up{color:#c6ff3d;font-size:13px;font-weight:700}
.dn{color:#ff6b6b;font-size:13px;font-weight:700}
.vi{color:#9d8bff}
.grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
`;

function pagina(css, corpo) {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">${fontes}<style>${base}${css}</style></head><body>${corpo}</body></html>`;
}

function lado(nome, letra, itens, ativo = 0) {
  return `<aside class="side"><div class="logo"><i>${letra}</i>${nome}</div>${itens.map((t, i) => `<div class="nav ${i === ativo ? "on" : ""}">${t}</div>`).join("")}</aside>`;
}

// ───────── 1. Torre de Controle CCT ─────────
function torre() {
  const barras = [62, 70, 74, 68, 80, 86, 83, 91, 88, 94, 79, 72, 85, 90, 96, 92];
  const css = `
  .row{display:grid;grid-template-columns:1.55fr 1fr;gap:16px;flex:1;min-height:0}
  .mapa{position:relative;padding:0;overflow:hidden;background:#0b0e16}
  .mapa svg{position:absolute;inset:0}
  .mapa .t{position:absolute;left:20px;top:18px}
  .leg{position:absolute;left:20px;bottom:18px;display:flex;gap:16px;font-size:12px;color:#8b92a8;font-weight:600}
  .leg span:before{content:'';display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;background:var(--c)}
  .bars{display:flex;align-items:flex-end;gap:7px;height:150px;margin-top:16px}
  .bars div{flex:1;border-radius:5px 5px 2px 2px;background:#262c3d}
  .bars div.h{background:#c6ff3d}
  .alerta{border-color:rgba(255,107,107,.35);background:linear-gradient(180deg,rgba(255,107,107,.08),#0f121b)}
  .fila{display:flex;flex-direction:column;gap:10px;margin-top:12px}
  .fila div{display:flex;justify-content:space-between;font-size:14px;font-weight:600}
  .fila b{font-family:'JetBrains Mono';font-weight:600}`;
  const caminhoes = [[300, 300], [420, 210], [560, 330], [690, 250], [210, 420], [770, 400]];
  const corpo = `<div class="app">${lado("Torre CCT", "T", ["Visão geral", "Frentes de corte", "Frota", "Moenda", "Alertas", "Relatórios"])}
  <main class="main">
    <div class="top"><div><h1>Corte, carregamento e transporte</h1><p>Safra 2026/27 · Unidade Ariranha · atualizado há 4 s</p></div><span class="pill live">Ao vivo · Fabric RTI</span></div>
    <div class="grid4">
      <div class="card"><p class="lbl">Moagem agora</p><p class="big">612 <small style="font-size:16px;color:#8b92a8">t/h</small></p><p class="up">▲ 4,8% vs. meta</p></div>
      <div class="card"><p class="lbl">Caminhões em rota</p><p class="big">38</p><p class="up">▲ 3 na última hora</p></div>
      <div class="card"><p class="lbl">Fila na moenda</p><p class="big">11 <small style="font-size:16px;color:#8b92a8">min</small></p><p class="dn">▲ acima do ideal (8 min)</p></div>
      <div class="card"><p class="lbl">Estoque no pátio</p><p class="big">2,1 <small style="font-size:16px;color:#8b92a8">h</small></p><p class="up">● dentro da faixa</p></div>
    </div>
    <div class="row">
      <div class="card mapa">
        <svg viewBox="-20 -150 900 780" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
          <defs><pattern id="g" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0H0V34" fill="none" stroke="#151a27"/></pattern></defs>
          <rect x="-200" y="-300" width="1300" height="1100" fill="url(#g)"/>
          <path d="M60 120 C200 160 260 120 330 190 S520 230 600 160 760 120 820 140" stroke="#1f2638" stroke-width="16" fill="none" stroke-linecap="round"/>
          <path d="M120 440 C220 380 300 330 330 190" stroke="#1f2638" stroke-width="12" fill="none" stroke-linecap="round"/>
          <path d="M600 160 C640 260 700 330 800 420" stroke="#1f2638" stroke-width="12" fill="none" stroke-linecap="round"/>
          <path d="M60 120 C200 160 260 120 330 190 S520 230 600 160" stroke="#c6ff3d" stroke-width="3" fill="none" stroke-dasharray="8 8"/>
          <path d="M120 440 C220 380 300 330 330 190" stroke="#9d8bff" stroke-width="3" fill="none" stroke-dasharray="8 8"/>
          <path d="M600 160 C640 260 700 330 800 420" stroke="#9d8bff" stroke-width="3" fill="none" stroke-dasharray="8 8"/>
          <rect x="560" y="122" width="78" height="66" rx="12" fill="#c6ff3d"/><text x="599" y="162" text-anchor="middle" font-family="Unbounded" font-weight="700" font-size="14" fill="#07080d">USINA</text>
          ${caminhoes.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="13" fill="${i === 2 ? "#ff6b6b" : "#eef1f7"}" opacity=".15"/><circle cx="${x}" cy="${y}" r="6" fill="${i === 2 ? "#ff6b6b" : "#eef1f7"}"/>`).join("")}
          <g font-family="Manrope" font-weight="700" font-size="13" fill="#8b92a8"><text x="70" y="104">Frente 03</text><text x="96" y="462">Frente 07</text><text x="752" y="452">Frente 12</text></g>
        </svg>
        <div class="t"><p class="lbl">Mapa da operação</p></div>
        <div class="leg"><span style="--c:#eef1f7">Caminhão</span><span style="--c:#ff6b6b">Parado &gt; 15 min</span><span style="--c:#c6ff3d">Rota principal</span></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:16px;min-height:0">
        <div class="card"><p class="lbl">Toneladas por hora · hoje</p><div class="bars">${barras.map((b, i) => `<div class="${i > 12 ? "h" : ""}" style="height:${b}%"></div>`).join("")}</div></div>
        <div class="card alerta"><p class="lbl" style="color:#ff8a8a">Alerta preditivo</p><p style="font-weight:800;font-size:17px;margin-top:8px">Falta de cana em ~40 min se a Frente 07 não voltar</p>
          <div class="fila"><div><span>Caminhão 1184 parado</span><b>18 min</b></div><div><span>Reforço sugerido</span><b>Frente 03 → 07</b></div><div><span>Impacto evitado</span><b class="up">≈ 380 t</b></div></div></div>
        <div class="card" style="flex:1"><p class="lbl">Frentes de corte</p><div class="fila"><div><span>Frente 03 · 9 colhedoras</span><b class="up">148 t/h</b></div><div><span>Frente 07 · 6 colhedoras</span><b class="dn">parada</b></div><div><span>Frente 12 · 8 colhedoras</span><b class="up">131 t/h</b></div><div><span>Frente 15 · 7 colhedoras</span><b class="up">119 t/h</b></div><div><span>Frente 21 · 10 colhedoras</span><b class="up">214 t/h</b></div></div></div>
      </div>
    </div>
  </main></div>`;
  return pagina(css, corpo);
}

// ───────── 2. Orquestra ─────────
function orquestra() {
  const css = `
  .chat{display:grid;grid-template-columns:1fr 360px;gap:18px;flex:1;min-height:0}
  .conv{display:flex;flex-direction:column;gap:18px;padding:26px}
  .eu{align-self:flex-end;background:#c6ff3d;color:#07080d;font-weight:700;font-size:17px;padding:14px 20px;border-radius:18px 18px 4px 18px;max-width:70%}
  .ia{display:flex;gap:14px}
  .av{width:38px;height:38px;border-radius:12px;background:#9d8bff;display:grid;place-items:center;font-family:Unbounded;font-weight:800;color:#07080d;flex-shrink:0}
  .resp{flex:1;background:#121623;border:1px solid #1f2436;border-radius:4px 18px 18px 18px;padding:18px 22px}
  .resp p{font-size:16px;line-height:1.55}
  .hb{display:flex;align-items:flex-end;gap:16px;height:170px;margin-top:16px;padding:0 4px;border-bottom:1px solid #262c3d}
  .hb div{flex:1;display:flex;flex-direction:column;align-items:center;gap:8px;justify-content:flex-end;height:100%}
  .hb span{width:100%;border-radius:6px 6px 0 0;background:#2a3147}
  .hb b{font-size:12px;color:#8b92a8}
  .src{margin-top:14px;font-size:12px;color:#8b92a8}
  .src code{color:#c6ff3d;background:#0b0e16;padding:3px 8px;border-radius:6px;font-family:'JetBrains Mono'}
  .ag{display:flex;flex-direction:column;gap:12px}
  .step{display:flex;gap:12px;align-items:flex-start;padding:14px;border-radius:14px;background:#0b0e16;border:1px solid #1b1f2c}
  .step i{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:13px;flex-shrink:0}
  .step b{font-size:14px;display:block}
  .step small{font-size:12px;color:#8b92a8;line-height:1.4;display:block;margin-top:3px}
  .ok{background:rgba(198,255,61,.14);color:#c6ff3d}
  pre{font-family:'JetBrains Mono';font-size:12px;line-height:1.6;color:#b9c0d4;background:#0b0e16;border:1px solid #1b1f2c;border-radius:12px;padding:12px 14px}
  pre em{color:#9d8bff;font-style:normal}
  .input{display:flex;align-items:center;justify-content:space-between;margin-top:auto;background:#0b0e16;border:1px solid #262c3d;border-radius:14px;padding:16px 18px;color:#5d6479;font-size:15px}`;
  const dados = [["F-03", 72], ["F-07", 54], ["F-12", 88], ["F-15", 63], ["F-21", 95]];
  const corpo = `<div class="app">${lado("Orquestra", "O", ["Nova pergunta", "Histórico", "Agentes", "Fontes de dados", "Permissões", "Auditoria"])}
  <main class="main">
    <div class="top"><div><h1>Pergunte aos seus dados</h1><p>5 agentes · Data warehouse da safra · respostas sempre com a fonte</p></div><span class="pill live">Guardrails ativos</span></div>
    <div class="chat">
      <div class="card conv">
        <div class="eu">Qual frente de corte teve a maior produtividade em novembro?</div>
        <div class="ia"><div class="av">O</div><div class="resp">
          <p>A <b class="up" style="font-size:16px">Frente 21</b> liderou novembro com <b>95 t por hectare</b>, 8% acima da média da safra. A Frente 07 ficou por último, com 3 dias parados por chuva.</p>
          <div class="hb">${dados.map(([n, v]) => `<div><span style="height:${v}%;${n === "F-21" ? "background:#c6ff3d" : ""}"></span><b>${n}</b></div>`).join("")}</div>
          <p class="src">Fonte: <code>gold.producao_frente</code> · 1.284 linhas · consulta revisada pelo agente Revisor</p>
        </div></div>
        <div class="input"><span>Pergunte algo sobre produção, frota, custos…</span><span class="pill live" style="font-size:12px">Enter</span></div>
      </div>
      <div class="card ag">
        <p class="lbl">Como os agentes chegaram aqui</p>
        <div class="step"><i class="ok">1</i><div><b>Planejador</b><small>Entendeu a pergunta e escolheu a tabela de produção por frente.</small></div></div>
        <div class="step"><i class="ok">2</i><div><b>Analista SQL</b><small>Escreveu a consulta e filtrou novembro/2026.</small></div></div>
        <pre><em>SELECT</em> frente, <em>SUM</em>(t)/<em>SUM</em>(ha)
<em>FROM</em> gold.producao_frente
<em>WHERE</em> mes = '2026-11'
<em>GROUP BY</em> frente <em>ORDER BY</em> 2 <em>DESC</em></pre>
        <div class="step"><i class="ok">3</i><div><b>Revisor</b><small>Conferiu o SQL, as permissões e o resultado.</small></div></div>
        <div class="step"><i class="ok">4</i><div><b>Visualizador + Redator</b><small>Montou o gráfico e a resposta em português.</small></div></div>
      </div>
    </div>
  </main></div>`;
  return pagina(css, corpo);
}

// ───────── 3. Frota Preditiva ─────────
function frota() {
  const maquinas = [
    ["TR-2210", "Trator John Deere 8R", 31, "#ff6b6b", "Falha prevista em 36 h"],
    ["CM-1184", "Caminhão canavieiro", 58, "#ffc44d", "Atenção: temperatura"],
    ["CO-0412", "Colhedora CH570", 82, "#c6ff3d", "Saudável"],
    ["TR-2231", "Trator Case Magnum", 91, "#c6ff3d", "Saudável"],
    ["CM-1201", "Caminhão canavieiro", 77, "#c6ff3d", "Saudável"],
    ["CO-0398", "Colhedora CH570", 69, "#ffc44d", "Atenção: vibração"],
    ["TR-2244", "Trator New Holland T8", 88, "#c6ff3d", "Saudável"],
    ["CM-1215", "Caminhão canavieiro", 85, "#c6ff3d", "Saudável"],
  ];
  const pts = [40, 42, 41, 44, 43, 47, 46, 50, 55, 58, 63, 70, 76, 84];
  const linha = pts.map((v, i) => `${i * 52},${200 - v * 2}`).join(" ");
  const css = `
  .row{display:grid;grid-template-columns:1fr 1.15fr;gap:16px;flex:1;min-height:0}
  .lista{display:flex;flex-direction:column;gap:10px;margin-top:14px}
  .m{display:grid;grid-template-columns:1fr 150px;gap:14px;align-items:center;padding:13px 14px;border-radius:13px;background:#0b0e16;border:1px solid #1b1f2c}
  .m.sel{border-color:#ff6b6b}
  .m b{font-size:15px}.m small{display:block;font-size:12px;color:#8b92a8;margin-top:2px}
  .barra{height:8px;border-radius:99px;background:#1f2436;overflow:hidden}.barra span{display:block;height:100%;border-radius:99px}
  .nota{font-family:'JetBrains Mono';font-size:12px;margin-top:6px;text-align:right}
  .graf{margin-top:12px;background:#0b0e16;border-radius:12px;padding:14px}
  .zap{display:flex;gap:12px;align-items:flex-start;background:#0d1a12;border:1px solid #1d3a25;border-radius:14px;padding:14px 16px;margin-top:14px}
  .zap i{width:34px;height:34px;border-radius:50%;background:#25d366;flex-shrink:0;display:grid;place-items:center;font-style:normal;color:#07080d;font-weight:800}
  .zap p{font-size:14px;line-height:1.45}
  .os{display:flex;gap:10px;margin-top:14px}.os span{flex:1;text-align:center;padding:11px;border-radius:11px;font-weight:800;font-size:14px}`;
  const corpo = `<div class="app">${lado("Frota Preditiva", "F", ["Saúde da frota", "Máquinas", "Ordens de serviço", "Sensores", "Modelos", "Configurações"])}
  <main class="main">
    <div class="top"><div><h1>Saúde da frota</h1><p>146 máquinas monitoradas · telemetria a cada 30 s</p></div><span class="pill live">Modelo v3 · 92% de acerto</span></div>
    <div class="grid4">
      <div class="card"><p class="lbl">Disponibilidade</p><p class="big">94,2%</p><p class="up">▲ 2,1 p.p. no mês</p></div>
      <div class="card"><p class="lbl">Falhas previstas</p><p class="big">3</p><p class="dn">nas próximas 72 h</p></div>
      <div class="card"><p class="lbl">OS abertas pela IA</p><p class="big">17</p><p class="up">este mês</p></div>
      <div class="card"><p class="lbl">Quebras evitadas</p><p class="big">9</p><p class="up">desde a safra</p></div>
    </div>
    <div class="row">
      <div class="card"><p class="lbl">Máquinas por risco</p><div class="lista">${maquinas
        .map(([id, nome, s, cor, st], i) => `<div class="m ${i === 0 ? "sel" : ""}"><div><b>${id}</b><small>${nome} · ${st}</small></div><div><div class="barra"><span style="width:${s}%;background:${cor}"></span></div><p class="nota" style="color:${cor}">saúde ${s}</p></div></div>`)
        .join("")}</div></div>
      <div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><div><p class="lbl">TR-2210 · temperatura do óleo do motor · <span style="color:#ff8a8a">- - - limite</span></p><p style="font-weight:800;font-size:18px;margin-top:6px">Tendência de superaquecimento</p></div><span class="pill" style="background:rgba(255,107,107,.14);color:#ff8a8a">Risco alto</span></div>
        <div class="graf"><svg viewBox="0 0 680 210" width="100%" height="330" preserveAspectRatio="none"><line x1="0" y1="50" x2="680" y2="50" stroke="#ff6b6b" stroke-dasharray="6 6" opacity=".6"/><polyline points="${linha}" fill="none" stroke="#c6ff3d" stroke-width="3.5" stroke-linejoin="round"/><polyline points="${pts.slice(-1).map(() => "")}${12 * 52},${200 - 76 * 2} ${13 * 52},${200 - 84 * 2} 690,22" fill="none" stroke="#ff6b6b" stroke-width="3.5" stroke-dasharray="7 6"/></svg></div>
        <div class="zap"><i>✓</i><p><b>Mensagem enviada ao mecânico (WhatsApp)</b><br>TR-2210 com risco de falha no sistema de arrefecimento em ~36 h. OS #4821 aberta, peça em estoque.</p></div>
        <div class="os"><span style="background:#c6ff3d;color:#07080d">Ver OS #4821</span><span style="background:#161a26">Agendar parada</span></div>
      </div>
    </div>
  </main></div>`;
  return pagina(css, corpo);
}

// ───────── 4. RotaCerta (tema claro) ─────────
function rota() {
  const css = `
  body{background:#f4f6fb;color:#0d1020}
  .app{grid-template-columns:420px 1fr}
  .painel{background:#fff;border-right:1px solid #e3e7f0;padding:26px 24px;display:flex;flex-direction:column;gap:16px}
  .logo i{background:#0d1020;color:#c6ff3d}
  .resumo{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
  .resumo div{background:#f4f6fb;border-radius:12px;padding:12px}
  .resumo small{font-size:11px;color:#6b7289;font-weight:700;text-transform:uppercase;letter-spacing:.06em}
  .resumo b{display:block;font-family:Unbounded;font-size:16px;margin-top:4px;white-space:nowrap}
  .v{border:1px solid #e3e7f0;border-radius:14px;padding:14px 16px}
  .v.sel{border:2px solid #0d1020;box-shadow:0 8px 24px rgba(13,16,32,.08)}
  .vh{display:flex;justify-content:space-between;align-items:center}
  .vh b{font-size:15px}.tag{font-size:12px;font-weight:800;padding:4px 10px;border-radius:99px}
  .carga{height:8px;border-radius:99px;background:#eef0f6;margin-top:10px;overflow:hidden}.carga span{display:block;height:100%;border-radius:99px}
  .vi2{font-size:12px;color:#6b7289;margin-top:7px;display:flex;justify-content:space-between}
  .btn{margin-top:auto;background:#0d1020;color:#c6ff3d;text-align:center;padding:15px;border-radius:13px;font-weight:800;font-size:15px}
  .mapa{position:relative;background:#e9edf5;overflow:hidden}
  .mapa svg{position:absolute;inset:0}
  .flt{position:absolute;background:#fff;border-radius:14px;box-shadow:0 10px 30px rgba(13,16,32,.12);padding:14px 16px}`;
  const veiculos = [
    ["Truck 01 · Ricardo S.", "#7b61ff", 92, "5 entregas · 214 km · R$ 2,41/km"],
    ["Truck 02 · Ana P.", "#0fb39a", 78, "4 entregas · 168 km · R$ 2,55/km"],
    ["Toco 03 · Marcos L.", "#ff7a45", 64, "3 entregas · 121 km · R$ 2,73/km"],
  ];
  const rotas = [
    ["#7b61ff", "M420 520 L520 400 L640 380 L760 260 L900 220 L1010 140"],
    ["#0fb39a", "M420 520 L560 560 L700 640 L860 610 L980 720"],
    ["#ff7a45", "M420 520 L340 640 L300 780 L420 860"],
  ];
  const paradas = [[520, 400], [640, 380], [760, 260], [900, 220], [1010, 140], [560, 560], [700, 640], [860, 610], [980, 720], [340, 640], [300, 780], [420, 860]];
  const corpo = `<div class="app"><aside class="painel">
    <div class="logo"><i>R</i>RotaCerta</div>
    <div><p style="font-family:Unbounded;font-size:22px;font-weight:700;letter-spacing:-.02em">Plano de amanhã</p><p style="color:#6b7289;font-size:14px;margin-top:4px">Qua, 02/12 · CD Catanduva · 12 entregas</p></div>
    <div class="resumo"><div><small>Distância</small><b>503 km</b></div><div><small>Custo</small><b>R$ 1.240</b></div><div><small>No prazo</small><b>100%</b></div></div>
    ${veiculos
      .map(([n, c, p, d], i) => `<div class="v ${i === 0 ? "sel" : ""}"><div class="vh"><b><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${c};margin-right:8px"></span>${n}</b><span class="tag" style="background:${c}1f;color:${c}">${p}% carga</span></div><div class="carga"><span style="width:${p}%;background:${c}"></span></div><div class="vi2"><span>${d}</span></div></div>`)
      .join("")}
    <div class="btn">Enviar rotas aos motoristas</div>
  </aside>
  <div class="mapa">
    <svg viewBox="0 0 1180 1000" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <rect width="1180" height="1000" fill="#e9edf5"/>
      <path d="M0 300 C300 260 500 420 1180 330" stroke="#fff" stroke-width="26" fill="none"/>
      <path d="M200 0 C260 300 380 600 320 1000" stroke="#fff" stroke-width="22" fill="none"/>
      <path d="M0 720 C400 680 700 820 1180 760" stroke="#fff" stroke-width="18" fill="none"/>
      <path d="M760 0 C720 300 860 600 820 1000" stroke="#fff" stroke-width="16" fill="none"/>
      <path d="M980 0 C1000 400 1100 600 1180 640" stroke="#fff" stroke-width="12" fill="none"/>
      <ellipse cx="1040" cy="480" rx="120" ry="70" fill="#d3e9dc"/><ellipse cx="160" cy="470" rx="90" ry="120" fill="#d3e9dc"/>
      ${rotas.map(([c, d]) => `<path d="${d}" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}
      ${paradas.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="#0d1020" stroke-width="3"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="13" fill="#0d1020">${i + 1}</text>`).join("")}
      <rect x="388" y="488" width="64" height="64" rx="16" fill="#0d1020"/><text x="420" y="527" text-anchor="middle" font-family="Unbounded" font-weight="800" font-size="15" fill="#c6ff3d">CD</text>
    </svg>
    <div class="flt" style="right:28px;bottom:28px;width:300px"><p style="font-size:12px;font-weight:800;color:#6b7289;text-transform:uppercase;letter-spacing:.06em">Otimização</p><p style="font-weight:800;font-size:17px;margin-top:6px">−18% de quilometragem</p><p style="font-size:13px;color:#6b7289;margin-top:4px">comparado ao roteiro manual da semana passada</p></div>
    <div class="flt" style="left:790px;top:200px"><p style="font-weight:800;font-size:14px">Parada 3 · Mercado Bom Preço</p><p style="font-size:12px;color:#6b7289;margin-top:3px">Janela 09:00–11:00 · chegada prevista 09:42</p></div>
  </div></div>`;
  return pagina(css, corpo);
}

// ───────── 5. Helpdesk IA ─────────
function helpdesk() {
  const chamados = [
    ["#2391", "Sem internet na fazenda Santa Rita", "Crítica", "#ff6b6b", "Rede · roteador", "há 3 min"],
    ["#2390", "Power BI não atualiza o painel de moagem", "Alta", "#ffc44d", "BI · gateway", "há 12 min"],
    ["#2388", "Criar acesso ao sistema para novo analista", "Média", "#9d8bff", "Acessos", "há 40 min"],
    ["#2385", "Impressora do almoxarifado offline", "Baixa", "#8b92a8", "Hardware", "há 1 h"],
    ["#2384", "Erro ao exportar relatório em PDF", "Média", "#9d8bff", "Sistemas", "há 2 h"],
  ];
  const css = `
  .row{display:grid;grid-template-columns:1.25fr 1fr;gap:16px;flex:1;min-height:0}
  .tk{display:grid;grid-template-columns:70px 1fr 110px;gap:14px;align-items:center;padding:15px 16px;border-radius:13px;background:#0b0e16;border:1px solid #1b1f2c;margin-top:10px}
  .tk.sel{border-color:#c6ff3d;background:#10140d}
  .tk b{font-size:15px}.tk small{display:block;font-size:12px;color:#8b92a8;margin-top:3px}
  .pri{font-size:12px;font-weight:800;padding:5px 10px;border-radius:99px;text-align:center}
  .sug{display:flex;flex-direction:column;gap:14px}
  .passo{display:flex;gap:12px;font-size:14px;line-height:1.5}
  .passo i{width:26px;height:26px;border-radius:8px;background:#161a26;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:12px;flex-shrink:0;color:#c6ff3d}
  .fonte{font-size:12px;color:#8b92a8;background:#0b0e16;border-radius:10px;padding:10px 12px}
  .acoes{display:flex;gap:10px;margin-top:auto}.acoes span{flex:1;text-align:center;padding:12px;border-radius:11px;font-weight:800;font-size:14px}`;
  const corpo = `<div class="app">${lado("Helpdesk IA", "H", ["Fila de chamados", "Meus chamados", "Base de conhecimento", "Indicadores", "SLA", "Equipe"])}
  <main class="main">
    <div class="top"><div><h1>Fila de chamados</h1><p>Triagem automática por IA · Oracle Cloud · São Paulo</p></div><span class="pill live">IA classificou 100% hoje</span></div>
    <div class="grid4">
      <div class="card"><p class="lbl">Abertos</p><p class="big">23</p><p class="up">▼ 6 desde ontem</p></div>
      <div class="card"><p class="lbl">Tempo de resposta</p><p class="big">7 <small style="font-size:16px;color:#8b92a8">min</small></p><p class="up">▼ era 31 min</p></div>
      <div class="card"><p class="lbl">Resolvidos pela base</p><p class="big">41%</p><p class="up">sem precisar de técnico</p></div>
      <div class="card"><p class="lbl">SLA cumprido</p><p class="big">97%</p><p class="up">▲ meta 95%</p></div>
    </div>
    <div class="row">
      <div class="card"><p class="lbl">Ordenados por prioridade da IA</p>${chamados
        .map(([id, t, p, c, cat, h], i) => `<div class="tk ${i === 1 ? "sel" : ""}"><span class="mono" style="color:#8b92a8;font-size:13px">${id}</span><div><b>${t}</b><small>${cat} · ${h}</small></div><span class="pri" style="background:${c}22;color:${c}">${p}</span></div>`)
        .join("")}</div>
      <div class="card sug"><p class="lbl vi">Sugestão da IA · chamado #2390</p><p style="font-weight:800;font-size:18px;line-height:1.35">Gateway de dados desligado após a atualização do Windows</p>
        <div class="passo"><i>1</i><span>Acesse o servidor BI-01 e inicie o serviço <b class="mono" style="font-size:13px">PBIEgwService</b>.</span></div>
        <div class="passo"><i>2</i><span>No Power BI Service, teste a conexão da fonte <b>SQL-PRODUCAO</b>.</span></div>
        <div class="passo"><i>3</i><span>Dispare a atualização do conjunto <b>Moagem Diária</b> e confira o horário.</span></div>
        <p class="fonte">Baseado em 4 chamados parecidos resolvidos · artigo KB-112 · confiança 0,91</p>
        <div class="acoes"><span style="background:#c6ff3d;color:#07080d">Aplicar e responder</span><span style="background:#161a26">Encaminhar ao técnico</span></div>
      </div>
    </div>
  </main></div>`;
  return pagina(css, corpo);
}

export const capas = { "torre-cct": torre, "orquestra-ia": orquestra, "frota-preditiva": frota, "rota-certa": rota, "helpdesk-ia": helpdesk };
