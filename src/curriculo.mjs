// Currículo A4 em duas páginas. Identidade: grafite quase preto + verde-limão neon + violeta elétrico.
import QRCode from "qrcode";
import { certificacoes, cursos, destaques, experiencias, formacao, habilidades, perfil, projetos } from "./dados.mjs";

function qr(url, tamanho, fundo = "#eef1f7") {
  const { modules } = QRCode.create(url, { errorCorrectionLevel: "M" });
  const n = modules.size;
  let r = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (modules.get(y, x)) r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" rx=".25"/>`;
  return `<svg viewBox="-1 -1 ${n + 2} ${n + 2}" width="${tamanho}" height="${tamanho}" style="display:block"><rect x="-1" y="-1" width="${n + 2}" height="${n + 2}" rx="2" fill="${fundo}"/><g fill="#07080d">${r}</g></svg>`;
}

const titulo = (n, t) => `<h2 class="sec"><span class="n">${n}</span>${t}<span class="ln"></span></h2>`;

export function curriculo() {
  const c = perfil.contato;
  const site = `https://${c.site}`;
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Currículo · ${perfil.nomeCompleto}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700;800;900&family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
:root{--ink:#07080d;--ink2:#0d0f17;--line:rgba(255,255,255,.09);--snow:#eef1f7;--fog:#8d94aa;--lime:#c6ff3d;--violet:#9d8bff}
body{background:#1b1e27;font-family:Manrope,sans-serif;color:var(--snow);-webkit-font-smoothing:antialiased}
.folha{position:relative;width:210mm;height:297mm;margin:0 auto 10mm;overflow:hidden;background:var(--ink);break-after:page}
.folha:last-child{break-after:auto;margin-bottom:0}
@media print{body{background:var(--ink)}.folha{margin:0}}
.luz1{position:absolute;right:-30mm;top:-30mm;width:130mm;height:130mm;border-radius:50%;background:radial-gradient(circle,rgba(198,255,61,.16),transparent 65%)}
.luz2{position:absolute;left:-30mm;bottom:-40mm;width:140mm;height:140mm;border-radius:50%;background:radial-gradient(circle,rgba(157,139,255,.16),transparent 65%)}
.circ{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.07) .6px,transparent .7px);background-size:5mm 5mm;-webkit-mask-image:radial-gradient(ellipse at 75% 15%,#000,transparent 65%)}
.wrap{position:relative;height:100%}
.mono{font-family:'JetBrains Mono',monospace}
.disp{font-family:Unbounded,sans-serif}
.kick{font-family:'JetBrains Mono';font-size:8px;text-transform:uppercase;letter-spacing:.3em;color:var(--fog)}
.sec{display:flex;align-items:baseline;gap:3mm;font-family:Unbounded;font-size:15px;font-weight:800;text-transform:uppercase;letter-spacing:-.01em}
.sec .n{font-family:'JetBrains Mono';font-size:9px;font-weight:600;color:var(--ink);background:var(--lime);padding:.4mm 1.4mm;border-radius:1mm;transform:translateY(-1px)}
.sec .ln{flex:1;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.22),transparent);transform:translateY(-4px);margin-left:2mm}
/* página 1 */
.p1{display:grid;grid-template-columns:64mm 1fr;height:100%}
aside{background:rgba(13,15,23,.85);border-right:1px solid var(--line);padding:9mm 6.5mm;display:flex;flex-direction:column;gap:5.2mm}
.foto{position:relative;width:44mm;height:44mm;margin:0 auto;border-radius:50%;padding:1.1mm;background:conic-gradient(from 210deg,var(--lime),var(--violet),var(--lime))}
.foto div{width:100%;height:100%;border-radius:50%;overflow:hidden;border:1mm solid var(--ink);background:#111}
.foto img{width:100%;height:100%;object-fit:cover;object-position:50% 20%}
.foto .on{position:absolute;right:2.5mm;bottom:3mm;background:var(--lime);color:var(--ink);font-family:'JetBrains Mono';font-size:6.5px;font-weight:600;padding:.6mm 1.8mm;border-radius:99px;border:.7mm solid var(--ink)}
.cont{margin-top:2.2mm;display:flex;flex-direction:column;gap:1.5mm;font-size:8.8px;line-height:1.35}
.cont li{list-style:none;display:flex;gap:2mm}
.cont b{width:3.6mm;flex-shrink:0;color:var(--lime);font-family:'JetBrains Mono';font-weight:600;font-size:8px}
.qrbox{display:flex;gap:3mm;align-items:center;border:1px solid var(--line);background:rgba(7,8,13,.7);border-radius:3.5mm;padding:2.8mm}
.qrbox p.t{font-family:Unbounded;font-size:10px;font-weight:700;line-height:1.15}
.qrbox p.s{font-size:8px;color:var(--fog);margin-top:1mm;line-height:1.35}
.chips{display:flex;flex-wrap:wrap;gap:1.2mm;margin-top:2mm}
.chips span{font-size:8px;font-weight:800;padding:.6mm 2.1mm;border-radius:99px;background:var(--lime);color:var(--ink)}
.lista{margin-top:2mm;display:flex;flex-direction:column;gap:1.9mm}
.lista li{list-style:none;border-left:2px solid var(--violet);padding-left:2.4mm}
.lista li.cert{border-color:var(--lime)}
.lista p{font-size:9px;font-weight:700;line-height:1.25}
.lista small{font-size:8px;color:var(--fog)}
.cursos{margin-top:2mm;display:flex;flex-direction:column;gap:1.1mm;font-size:8.4px;line-height:1.35;color:rgba(238,241,247,.88)}
.cursos li{list-style:none}.cursos li:before{content:'▸ ';color:var(--lime)}
.conteudo{padding:9mm 9mm 8mm;display:flex;flex-direction:column}
h1{font-family:Unbounded;font-weight:900;text-transform:uppercase;line-height:.86;letter-spacing:-.045em;margin-top:2.5mm}
h1 span{display:block;font-size:54px}
h1 .r{color:var(--lime)}
.cargo{display:inline-block;margin-top:3.5mm;font-family:Unbounded;font-size:13.5px;font-weight:700;letter-spacing:-.01em}
.cargo em{font-style:normal;color:var(--violet)}
.papeis{margin-top:1.6mm;font-size:9px;color:var(--fog)}
.resumo{margin-top:5mm;font-size:10.3px;line-height:1.6;color:rgba(238,241,247,.9);padding-left:3mm;border-left:2px solid var(--lime)}
.exp{position:relative;margin-top:5mm;padding-left:6mm;display:flex;flex-direction:column;gap:5mm}
.exp:before{content:'';position:absolute;left:1.35mm;top:1.5mm;bottom:2mm;width:.6mm;border-radius:99px;background:linear-gradient(var(--lime),var(--violet))}
.emp{position:relative}
.emp .dot{position:absolute;left:-6mm;top:.8mm;width:3.4mm;height:3.4mm;border-radius:50%;background:var(--violet);border:.8mm solid var(--ink)}
.emp.atual .dot{background:var(--lime)}
.eh{display:flex;justify-content:space-between;align-items:baseline;gap:3mm}
.eh p{font-family:Unbounded;font-size:13px;font-weight:700;letter-spacing:-.01em}
.per{font-family:'JetBrains Mono';font-size:7.5px;font-weight:600;padding:.4mm 1.8mm;border-radius:99px;background:rgba(157,139,255,.18);color:#c7bdff;flex-shrink:0}
.emp.atual .eh .per{background:var(--lime);color:var(--ink)}
.cg{margin-top:2.2mm}
.cg .ch{display:flex;justify-content:space-between;font-size:10.2px;font-weight:800;color:var(--violet)}
.emp.atual .cg:first-of-type .ch{color:var(--lime)}
.cg .ch small{font-family:'JetBrains Mono';font-size:7.5px;font-weight:500;color:var(--fog)}
.cg ul{margin-top:1.2mm;display:flex;flex-direction:column;gap:1mm}
.cg li{list-style:none;font-size:9.4px;line-height:1.5;color:#b3b9cb;padding-left:3mm;position:relative}
.cg li:before{content:'';position:absolute;left:0;top:1.6mm;width:1.2mm;height:1.2mm;border-radius:.3mm;background:rgba(238,241,247,.35)}
.cg li b{color:var(--snow);font-weight:700}
.dest{margin-top:3.5mm;display:grid;grid-template-columns:1fr 1fr;gap:2.6mm}
.dest div{border:1px solid var(--line);background:rgba(255,255,255,.025);border-radius:3mm;padding:4mm 3.6mm}
.dest p{font-family:Unbounded;font-size:16px;font-weight:800;letter-spacing:-.02em;line-height:1}
.dest div:nth-child(odd) p{color:var(--lime)}.dest div:nth-child(even) p{color:var(--violet)}
.dest small{display:block;margin-top:1.6mm;font-size:8.8px;line-height:1.35;color:var(--fog)}
.rod{margin-top:auto;display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:2.6mm;font-family:'JetBrains Mono';font-size:7.5px;color:var(--fog)}
/* página 2 */
.p2{padding:11mm 11mm 8mm;display:flex;flex-direction:column;height:100%}
.ph{display:flex;justify-content:space-between;align-items:flex-end}
.ph h2{font-family:Unbounded;font-size:31px;font-weight:800;line-height:.95;letter-spacing:-.04em;margin-top:2mm}
.ph h2 em{font-style:normal;color:var(--lime)}
.ph p{max-width:58mm;text-align:right;font-size:8.6px;line-height:1.4;color:var(--fog)}
.proj{margin-top:5.5mm;display:grid;grid-template-columns:repeat(6,1fr);gap:3.5mm}
.pc{grid-column:span 2;border:1px solid var(--line);background:var(--ink2);border-radius:3.5mm;overflow:hidden;display:flex;flex-direction:column}
.pc.lg{grid-column:span 3}
.pc .im{position:relative;aspect-ratio:16/10;overflow:hidden;border-bottom:1px solid var(--line)}
.pc img{width:100%;height:100%;object-fit:cover;object-position:top left;display:block}
.pc .num{position:absolute;right:2mm;bottom:2mm;font-family:'JetBrains Mono';font-size:7px;font-weight:600;background:var(--ink);color:var(--lime);padding:.5mm 1.6mm;border-radius:1mm}
.pc .tx{padding:2.6mm 3mm 3mm}
.pc .cat{font-family:'JetBrains Mono';font-size:6.8px;text-transform:uppercase;letter-spacing:.14em;color:var(--violet)}
.pc .nm{font-family:Unbounded;font-size:10.5px;font-weight:700;margin-top:.8mm;line-height:1.2;letter-spacing:-.01em}
.pc.lg .nm{font-size:12px}
.pc .rs{font-size:8px;line-height:1.45;color:var(--fog);margin-top:1mm}
.pc .st{display:flex;flex-wrap:wrap;gap:1mm;margin-top:1.6mm}
.pc .st span{font-size:7px;font-weight:700;padding:.3mm 1.5mm;border-radius:1mm;background:rgba(198,255,61,.1);color:#d9ff86}
.baixo{margin-top:6mm;display:grid;grid-template-columns:1fr 60mm;gap:7mm}
.sk{margin-top:3.2mm;display:flex;flex-direction:column;gap:2.2mm}
.sk>div{display:flex;gap:3mm}
.sk .g{width:24mm;flex-shrink:0;font-family:Unbounded;font-size:8.6px;font-weight:700;padding-top:.7mm}
.sk>div:nth-child(odd) .g{color:var(--lime)}.sk>div:nth-child(even) .g{color:var(--violet)}
.sk .it{display:flex;flex-wrap:wrap;gap:1.1mm}
.sk .it span{font-size:8px;padding:.5mm 1.7mm;border-radius:1.3mm;border:1px solid var(--line);background:rgba(255,255,255,.04)}
.cta{border-radius:4mm;background:var(--lime);color:var(--ink);padding:4.2mm}
.cta p.t{font-family:Unbounded;font-size:15.5px;font-weight:800;line-height:1;letter-spacing:-.03em}
.cta p.s{margin-top:1.8mm;font-size:8.2px;font-weight:600;line-height:1.4}
.cta .q{display:flex;gap:3mm;align-items:center;margin-top:3mm;font-size:8.2px;font-weight:800;line-height:1.4}
.cta .q span{font-family:'JetBrains Mono';font-weight:600}
</style></head><body>

<section class="folha"><div class="luz1"></div><div class="luz2"></div><div class="circ"></div><div class="wrap p1">
  <aside>
    <div class="foto"><div><img src="../assets/foto.jpg" alt="${perfil.nomeCompleto}"></div><span class="on">disponível</span></div>
    <div><p class="kick">Contato</p><ul class="cont">
      <li><b>tel</b>${c.telefone}</li>
      <li><b>@</b>${c.email}</li>
      <li><b>in</b>${c.linkedin}</li>
      <li><b>www</b>${c.site}</li>
      <li><b>loc</b>${perfil.cidade} · ${perfil.mobilidade.toLowerCase()}</li>
      <li><b>cnh</b>${perfil.cnh} · ${perfil.idade} anos</li>
    </ul></div>
    <div class="qrbox">${qr(site, 66)}<div><p class="t">Veja meu portfólio</p><p class="s">Projetos e contato em ${c.site}</p></div></div>
    <div><p class="kick">Modelo de trabalho</p><div class="chips">${perfil.modelos.map((m) => `<span>${m}</span>`).join("")}</div></div>
    <div><p class="kick">Formação</p><ul class="lista">${formacao.map((f) => `<li><p>${f.curso}</p><small>${f.escola}</small></li>`).join("")}</ul></div>
    <div><p class="kick">Certificações</p><ul class="lista">${certificacoes.map((f) => `<li class="cert"><p>${f.nome}</p><small>${f.emissor}</small></li>`).join("")}</ul></div>
    <div><p class="kick">Cursos</p><ul class="cursos">${cursos.map((x) => `<li>${x}</li>`).join("")}</ul></div>
  </aside>
  <div class="conteudo">
    <p class="kick" style="color:var(--lime)">Currículo · ${perfil.idade} anos · ${perfil.cidade}</p>
    <h1><span>Luiz</span><span class="r">Ricardo</span></h1>
    <p class="cargo">Analista e Desenvolvedor de <em>Tecnologia e IA</em></p>
    <p class="papeis">${perfil.papeis.join("  ·  ")}</p>
    <p class="resumo">${perfil.resumo}</p>
    <div style="margin-top:8mm">${titulo("01", "Experiência")}
      <div class="exp">${experiencias
        .map(
          (e, i) => `<div class="emp ${i === 0 ? "atual" : ""}"><span class="dot"></span>
        <div class="eh"><p>${e.empresa}</p><span class="per">${e.periodo}</span></div>
        ${e.cargos
          .map(
            (g) => `<div class="cg"><div class="ch"><span>${g.cargo}</span>${e.cargos.length > 1 ? `<small>${g.periodo}</small>` : ""}</div><ul>${g.itens.map((x) => `<li>${x}</li>`).join("")}</ul></div>`,
          )
          .join("")}
      </div>`,
        )
        .join("")}</div>
    </div>
    <div style="margin-top:8mm">${titulo("02", "Destaques")}
      <div class="dest">${destaques.map(([t, d]) => `<div><p>${t}</p><small>${d}</small></div>`).join("")}</div>
    </div>
    <div class="rod"><span>${perfil.nomeCompleto}</span><span>1 / 2</span></div>
  </div>
</div></section>

<section class="folha"><div class="luz1" style="right:auto;left:-40mm;top:-50mm"></div><div class="luz2" style="left:auto;right:-40mm"></div><div class="circ"></div><div class="wrap p2">
  <div class="ph"><div><p class="kick" style="color:var(--lime)">Projetos autorais</p><h2>Projetos que <em>eu construí.</em></h2></div>
    <p>${projetos.length} projetos que juntam o que eu vivo na operação com o que eu desenvolvo. Detalhes em ${c.site}</p></div>
  <div class="proj">${projetos
    .map(
      (p, i) => `<div class="pc ${i < 2 ? "lg" : ""}"><div class="im"><img src="../projetos/${p.slug}/capa.jpg" alt="${p.nome}"><span class="num">0${i + 1}</span></div>
      <div class="tx"><p class="cat">${p.categoria}</p><p class="nm">${p.nome}</p><p class="rs">${p.resumo}</p><div class="st">${p.stack.map((s) => `<span>${s}</span>`).join("")}</div></div></div>`,
    )
    .join("")}</div>
  <div class="baixo">
    <div>${titulo("03", "Stack & skills")}
      <div class="sk">${habilidades.map((h) => `<div><span class="g">${h.grupo}</span><div class="it">${h.itens.map((s) => `<span>${s}</span>`).join("")}</div></div>`).join("")}</div>
    </div>
    <div class="cta"><p class="t">Vamos trabalhar juntos?</p><p class="s">Aberto a CLT e PJ · remoto, híbrido ou presencial · ${perfil.mobilidade.toLowerCase()}.</p>
      <div class="q">${qr(`https://wa.me/${c.whatsapp}`, 60, "#ffffff")}<p>Escaneie e fale<br>comigo no WhatsApp<br><span>${c.telefone}</span></p></div></div>
  </div>
  <div class="rod"><span>${c.email} · ${c.site}</span><span>2 / 2</span></div>
</div></section>
</body></html>`;
}
