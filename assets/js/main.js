/**
 * Miiller Contabilidade - lógica do site (SPA com rotas por #hash)
 * Seções: dados > componentes > páginas > roteador > formulário > cookies
 */

// ===== Dados e helpers =====
const WA = "5541988336672",
  $ = (s) => document.querySelector(s),
  app = $("#app");
const IC = [
  "M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4zM5 17a3 3 0 0 1 3-3h11",
  "M19 5 5 19M7.5 9a1.8 1.8 0 1 0 .01 0M16.5 18a1.8 1.8 0 1 0 .01 0",
  "M9 11a3 3 0 1 0 .01 0M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M17 8.5a2.5 2.5 0 1 1 0 5M17 14.5c2.4.3 4 2.2 4 5.5",
  "M5 21V6l7-3 7 3v15M3 21h18M9 10h2M13 10h2M9 14h2M13 14h2",
  "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3zM9 12l2 2 4-4",
  "M4 20V10M10 20V4M16 20v-7M22 20H2",
  "M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01",
  "M4 8h14l-3-3M20 16H6l3 3",
];
const ic = (i) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[i]}"/></svg>`;
// ===== Serviços: [slug, título, resumo, problema, entregas] =====
const S = [
  [
    "contabilidade-empresarial",
    "Contabilidade empresarial",
    "Escrituração, demonstrações contábeis, relatórios e acompanhamento patrimonial.",
    "Sem números organizados, fica difícil saber como a empresa realmente está.",
    [
      "Escrituração contábil",
      "Demonstrações contábeis",
      "Relatórios gerenciais",
      "Acompanhamento patrimonial",
    ],
  ],
  [
    "fiscal-e-tributario",
    "Fiscal e tributário",
    "Apuração de impostos, obrigações acessórias e orientação tributária.",
    "Prazos e obrigações fiscais exigem atenção constante e erros geram multas.",
    ["Apuração de impostos", "Obrigações acessórias", "Orientação tributária"],
  ],
  [
    "departamento-pessoal",
    "Departamento pessoal",
    "Folha de pagamento, admissões, demissões, férias, encargos e obrigações trabalhistas.",
    "A rotina trabalhista tem regras detalhadas e pouca margem para erro.",
    [
      "Folha de pagamento",
      "Admissões e demissões",
      "Férias e encargos",
      "Obrigações trabalhistas",
    ],
  ],
  [
    "abertura-de-empresas",
    "Abertura de empresas",
    "Orientação para formalização, enquadramento e regularização.",
    "Abrir empresa sem orientação pode levar a um enquadramento inadequado.",
    [
      "Orientação sobre formalização",
      "Análise de enquadramento",
      "Acompanhamento do registro",
    ],
  ],
  [
    "regularizacao-de-empresas",
    "Regularização de empresas",
    "Análise da situação da empresa e encaminhamento de pendências.",
    "Pendências acumuladas travam crédito, contratos e crescimento.",
    [
      "Diagnóstico da situação",
      "Plano de regularização",
      "Acompanhamento das pendências",
    ],
  ],
  [
    "consultoria-e-gestao",
    "Consultoria e gestão empresarial",
    "Apoio à interpretação de informações contábeis e decisões empresariais.",
    "Ter relatórios não basta: é preciso entender o que eles dizem.",
    ["Leitura dos números", "Apoio a decisões", "Reuniões de acompanhamento"],
  ],
  [
    "planejamento-tributario",
    "Planejamento tributário",
    "Análise de alternativas tributárias e enquadramento, conforme a legislação e a realidade de cada empresa.",
    "Cada empresa tem uma realidade, e o enquadramento precisa ser analisado caso a caso. Não prometemos economia garantida.",
    [
      "Análise do enquadramento atual",
      "Comparação de alternativas legais",
      "Orientação para a decisão",
    ],
  ],
  [
    "troca-de-contador",
    "Troca de contador",
    "Orientação e acompanhamento do processo de transição contábil.",
    "Trocar de contador parece complicado, mas pode ser uma transição organizada.",
    [
      "Orientação sobre a transição",
      "Levantamento de documentos",
      "Acompanhamento até a normalização",
    ],
  ],
];
// ===== Posts do Instagram: [rede, título, link] =====
const P = [
  [
    "Instagram",
    "Isso ninguém te conta sobre a contabilidade da sua empresa",
    "https://www.instagram.com/p/Dg-CEW4kpjE/?img_index=1",
  ],
  [
    "Instagram",
    "NR-1: sua empresa está preparada?",
    "https://www.instagram.com/p/Dg7dSZKklzu/?img_index=1",
  ],
  [
    "Instagram",
    "Você conhece o regime tributário da sua empresa?",
    "https://www.instagram.com/p/Dg0V3LhS34V/",
  ],
  [
    "Instagram",
    "Mudança no valor do faturamento anual do MEI",
    "https://www.instagram.com/p/DfIKCB7IJhG/?img_index=1",
  ],
];
// ===== Componentes reutilizáveis (HTML em template string) =====
const ig = (p) =>
  `<div class="post"><span class="tag">${p[0]}</span><h3>${p[1]}</h3><a href="${p[2]}" target="_blank" rel="noopener">Ver no Instagram<span class="sr"> (abre em nova aba)</span></a></div>`;
const seg = [
  "MEIs",
  "Profissionais autônomos",
  "Pequenas empresas",
  "Médias empresas",
  "Prestadores de serviços",
  "Comércio",
];
const cta = (t = "Converse com nossa equipe") =>
  `<a class="btn g" href="#contato">${t}</a>`;
const faq = (a) =>
  a
    .map(([q, r]) => `<details><summary>${q}</summary><p>${r}</p></details>`)
    .join("");
const head = (t, s) =>
  `<section class="cr sec"><div class="w"><a href="#inicio" class="l">‹ Voltar ao início</a><h1 style="margin-top:14px">${t}</h1><p style="font-size:1.15rem">${s || ""}</p></div></section>`;
const svList = () =>
  S.map(
    (s, i) =>
      `<a class="r" href="#${s[0]}">${ic(i)}<h3>${s[1]}</h3><span class="d">${s[2]}</span><span class="l">Saiba mais</span></a>`,
  ).join("");
const stats = `<div class="st"><div><b data-n="10">0</b>anos de história empresarial</div><div><b data-n="30">0</b>anos de experiência contábil do fundador (quase)</div><div><b data-n="500">0</b>clientes atendidos ao longo da trajetória</div></div>`;
// ===== Páginas (uma função por rota) =====
const views = {
  inicio:
    () => `<section class="hero"><div class="w"><div class="fade"><h1>Uma contabilidade que entende o seu negócio e acompanha o seu crescimento.</h1><p>Experiência, proximidade e soluções contábeis para empresas que buscam segurança e organização para evoluir.</p><div class="bt"><a class="btn g" href="#servicos">Conheça nossas soluções</a><a class="btn o" href="#contato">Fale com a Miiller</a></div></div><img class="wm" src="assets/img/marca-dagua.webp" alt="" aria-hidden="true" width="640" height="585"></div></section>
<section class="sec"><div class="w g2"><div><h2>Mais do que contabilidade. Uma parceria para a evolução do seu negócio.</h2></div><div><p>A Miiller combina rotina contábil, fiscal e trabalhista com orientação para o empresário decidir com segurança, em um relacionamento próximo.</p>${stats}</div></div></section>
<section class="cr sec sv"><div class="w"><h2>Nossos serviços</h2>${svList()}</div></section>
<section class="sec"><div class="w"><h2>Por que escolher a Miiller</h2><div class="g3">${[
      [
        "Experiência profissional",
        "Quase 30 anos de prática contábil do fundador orientam cada decisão.",
      ],
      [
        "Atendimento próximo",
        "Você fala com quem conhece a sua empresa, sem se perder em filas.",
      ],
      [
        "Orientação empresarial",
        "Os números são explicados para apoiar decisões, não só entregues.",
      ],
      [
        "Organização contábil",
        "Rotinas e prazos sob controle reduzem sustos e retrabalho.",
      ],
      [
        "Compromisso com o cliente",
        "Acompanhamento contínuo, com respostas claras.",
      ],
      [
        "Atualização legislativa",
        "Acompanhamos mudanças na legislação que afetam o seu negócio.",
      ],
    ]
      .map((a) => `<div><h3>${a[0]}</h3><p>${a[1]}</p></div>`)
      .join("")}</div></div></section>
<section class="cr sec"><div class="w"><h2>Para quem trabalhamos</h2><p>Escolha o seu perfil e fale com a gente. <i>(Segmentos sujeitos à confirmação da atuação.)</i></p><div class="pub">${seg.map((x) => `<a href="#contato">${x}</a>`).join("")}</div></div></section>

<section class="cr sec"><div class="w"><h2>Conteúdos recentes</h2>${P.map(ig).join("")}<p><a href="#conteudos" class="l">Ver todos os conteúdos</a></p></div></section>
<section class="dk sec fin"><div class="w"><h2>Sua empresa merece uma contabilidade que caminha junto com você.</h2><p>Conte com a experiência da Miiller para organizar, orientar e acompanhar a evolução do seu negócio.</p>${cta()}</div></section>`,
  "a-miiller": () =>
    head(
      "A Miiller",
      "Uma empresa construída sobre experiência, proximidade e acompanhamento.",
    ) +
    `<section class="sec"><div class="w g2"><div><h2>Carlos Eduardo Miiller</h2><p>Fundador da Miiller Contabilidade, com quase 30 anos de experiência profissional contábil.</p><p>A empresa soma mais de 10 anos de história e mais de 500 clientes atendidos ao longo da trajetória.</p>${stats}</div></div></section><section class="cr sec"><div class="w g3"><div><h3>Nossa forma de trabalhar</h3><p>Acreditamos que uma boa contabilidade vai além de cumprir obrigações. Trabalhamos com responsabilidade, transparência e atenção a cada detalhe, oferecendo acompanhamento próximo e soluções que contribuem para a organização e o crescimento de cada negócio.</p></div><div><h3>Missão, visão e valores</h3><p>Missão: Oferecer serviços contábeis com excelência, responsabilidade e transparência, contribuindo para a segurança e o desenvolvimento dos nossos clientes.

Visão: Ser reconhecida pela confiança, qualidade dos serviços e pelo relacionamento sólido construído com cada cliente.

Valores: Ética, comprometimento, transparência, respeito, responsabilidade e busca constante pela excelência.</p></div><div></div></div></section>`,
  servicos: () =>
    head(
      "Serviços",
      "Soluções contábeis, fiscais e trabalhistas para a sua empresa.",
    ) + `<section class="sec sv"><div class="w">${svList()}</div></section>`,
  conteudos: () =>
    head(
      "Conteúdos",
      "Os posts mais recentes do nosso Instagram. Ao abrir, você vai para o Instagram.",
    ) +
    `<section class="sec"><div class="w"><label>Buscar conteúdos<input id="q" type="search" placeholder="Digite um tema"></label><div id="pl"></div></div></section>`,
  privacidade: () =>
    head(
      "Política de Privacidade",
      "Minuta a revisar por profissional jurídico antes da publicação.",
    ) +
    `<section class="sec"><div class="w"><h2>Dados coletados</h2><p>O formulário coleta nome, empresa, WhatsApp, e-mail e mensagem, apenas para responder ao seu contato. A solicitação é enviada pelo seu próprio WhatsApp; este site não armazena esses dados.</p><h2>Seus direitos</h2><p>Nos termos da LGPD, você pode solicitar acesso, correção ou exclusão dos seus dados. Canal do encarregado (DPO): [preencher].</p><h2>Cookies e medição</h2><p>Só o armazenamento essencial é usado. Ferramentas de medição serão ativadas somente com consentimento.</p></div></section>`,
  contato: () =>
    head("Contato", "Conte sobre a sua empresa. Respondemos pelo WhatsApp.") +
    form("Fale com a Miiller", 0),
  "troca-de-contador": () =>
    head("Troca de contador", "Orientação para uma transição organizada.") +
    form("Quero trocar de contador", 1),
};
// ===== Formulário de contato (envia via WhatsApp) =====
function form(t, troca) {
  const f = (id, l, ty = "text", x = "") =>
    `<label>${l}<input id="${id}" type="${ty}" ${x}><span class="er" id="e-${id}"></span></label>`;
  return `<section class="sec"><div class="w g2"><div><h2>${t}</h2><p>WhatsApp: (41) 98833-6672<br>Instagram: @miiller.contabilidade<br>Endereço, e-mail e horário: [preencher]</p></div><form id="f" novalidate data-t="${troca}">${f("nome", "Nome")}${f("emp", "Empresa")}${troca ? f("seg", "Segmento") + `<label>Regime tributário<select id="reg"><option>Não sei</option><option>MEI</option><option>Simples Nacional</option><option>Lucro Presumido</option><option>Lucro Real</option></select></label>` + f("mot", "Motivo da troca") : `<label>Serviço desejado<select id="srv">${S.map((s) => `<option>${s[1]}</option>`).join("")}</select></label>`}${f("wa", "WhatsApp", "tel", "inputmode=tel")}${f("em", "E-mail", "email")}<label>Mensagem<textarea id="msg" rows="4"></textarea></label><label class="c"><input type="checkbox" id="ok2"><span>Concordo com o uso dos meus dados para contato, conforme a <a href="#privacidade">Política de Privacidade</a>.</span></label><span class="er" id="e-ok2"></span><input id="hp" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true"><button class="btn" type="submit">Enviar pelo WhatsApp</button><div id="fb" role="status" hidden></div></form></div></section>`;
}
function svc(s) {
  return (
    head(s[1], s[2]) +
    `<section class="sec"><div class="w g2"><div><h2>O problema que resolvemos</h2><p>${s[3]}</p><h2>Como funciona</h2><p>Conversa inicial, entendimento da sua realidade, execução da rotina e acompanhamento contínuo.</p></div><div><h2>O que está incluído</h2><ul>${s[4].map((x) => `<li>${x}</li>`).join("")}</ul>${cta()}</div></div></section><section class="cr sec"><div class="w"><h2>Perguntas frequentes</h2>${faq(
      [
        [
          "Como começo?",
          "Fale conosco pelo WhatsApp ou formulário e conte sobre a sua empresa.",
        ],
        [
          "Há garantia de economia?",
          "Não. Toda análise respeita a legislação e a realidade de cada empresa.",
        ],
      ],
    )}</div></section>`
  );
}
// ===== SEO dinâmico e roteador =====
function seo(t, d) {
  document.title = t + " | Miiller Contabilidade";
  $("meta[name=description]").content =
    d || "Miiller Contabilidade: parceria para a evolução do seu negócio.";
}
function render() {
  let h = (location.hash || "#inicio").slice(1),
    s = S.find((x) => x[0] == h),
    a = h.match(/^artigo-(\d)$/);
  app.innerHTML = s
    ? svc(s)
    : a && P[a[1] - 1]
      ? head(P[a[1] - 1][1], P[a[1] - 1][0]) +
        `<section class="sec"><div class="w"><div class="demo">Artigo demonstrativo. ${cta("Fale com a Miiller")}</div></div></section>`
      : (views[h] || views.inicio)();
  document.querySelectorAll("nav a").forEach((l) => {
    let k = l.getAttribute("href").slice(1),
      cur = k == h || (k == "servicos" && s) || (k == "conteudos" && a);
    cur && !l.classList.contains("btn")
      ? l.setAttribute("aria-current", "page")
      : l.removeAttribute("aria-current");
  });
  $("nav").classList.remove("o");
  $("#bg").setAttribute("aria-expanded", "false");
  window.scrollTo(0, 0);
  seo(
    s ? s[1] : h == "inicio" ? "Contabilidade e assessoria corporativa" : h,
    s ? s[2] : "",
  );
  document.querySelectorAll("[data-n]").forEach((e) => {
    let n = +e.dataset.n,
      i = 0,
      red = matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (red) {
      e.textContent = n + "+";
      return;
    }
    const t = setInterval(() => {
      i += Math.ceil(n / 40);
      if (i >= n) {
        i = n;
        clearInterval(t);
      }
      e.textContent = i + "+";
    }, 30);
  });
  const q = $("#q");
  if (q) {
    const d = () => {
      const v = q.value.toLowerCase(),
        r = P.map((p, i) => [p, i]).filter(([p]) =>
          (p[0] + p[1]).toLowerCase().includes(v),
        );
      $("#pl").innerHTML = r.length
        ? r.map(([p]) => ig(p)).join("")
        : "<p>Nenhum conteúdo encontrado. Tente outro tema.</p>";
    };
    q.oninput = d;
    d();
  }
  // ===== Validação e envio do formulário =====
const f = $("#f");
  if (f)
    f.onsubmit = (e) => {
      e.preventDefault();
      const g = (i) => $("#" + i).value.trim(),
        er = {};
      if (g("nome").length < 2) er.nome = "Informe seu nome.";
      if (g("emp").length < 2) er.emp = "Informe a empresa.";
      if (g("wa").replace(/\D/g, "").length < 10)
        er.wa = "Informe um WhatsApp com DDD.";
      if (!/^\S+@\S+\.\S+$/.test(g("em"))) er.em = "Informe um e-mail válido.";
      if (!$("#ok2").checked) er.ok2 = "É preciso concordar para enviar.";
      document.querySelectorAll(".er").forEach((x) => (x.textContent = ""));
      for (const k in er) $("#e-" + k).textContent = er[k];
      if (Object.keys(er).length || g("hp")) return;
      const T = f.dataset.t == "1",
        m =
          `Olá, sou ${g("nome")} (${g("emp")}). ` +
          (T
            ? `Quero trocar de contador. Segmento: ${g("seg")}. Regime: ${$("#reg").value}. Motivo: ${g("mot")}. `
            : `Serviço: ${$("#srv").value}. `) +
          `Contato: ${g("wa")}, ${g("em")}. ${g("msg")}`;
      window.open(
        `https://wa.me/${WA}?text=${encodeURIComponent(m)}`,
        "_blank",
        "noopener",
      );
      const b = $("#fb");
      b.hidden = false;
      b.textContent =
        "Abrimos o WhatsApp com a sua mensagem pronta. O envio só se conclui quando você tocar em enviar lá.";
    };
}
$("#bg").onclick = () => {
  const o = $("nav").classList.toggle("o");
  $("#bg").setAttribute("aria-expanded", o);
};
addEventListener("hashchange", render);
render();
try {
  if (!localStorage.getItem("ck")) $("#ck").style.display = "block";
} catch (e) {
  $("#ck").style.display = "block";
}
$("#ok").onclick = () => {
  $("#ck").style.display = "none";
  try {
    localStorage.setItem("ck", "1");
  } catch (e) {}
};
