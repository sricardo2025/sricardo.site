document.documentElement.classList.add("js");

/* ===== Menu mobile ===== */
const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");
const mobile = window.matchMedia("(max-width: 760px)");

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar #menu" : "Abrir #menu");
  });

  // Close menu when a link is clicked (mobile)
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir #menu");
    });
  });
}

function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Fechar" : "Menu";
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

menu.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !mobile.matches) return;

  const section = document.getElementById(link.hash.slice(1));
  setMenu(false);
  if (section) {
    section.setAttribute("tabindex", "-1");
    section.focus({ preventScroll: true });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});

mobile.addEventListener("change", () => setMenu(false));

/* ===== Fallback de imagem dos parceiros ===== */
document.querySelectorAll(".partner-grid li img").forEach((img) => {
  img.addEventListener("error", () => {
    img.closest("li").classList.add("img-error");
  });
});

/* ===== Portfólio: mosaico + modal com rolagem ===== */
(function () {
  const projects = [
    {
      title: "Go to Adventure",
      text: "Identidade visual completa com manual de marca.",
      cover: "assets/manual de marca/IDENTIDADE GO TO12.png",
      mosaicClass: "m-a",
      hasImage: true,
      gallery: [
        "assets/manual de marca/IDENTIDADE GO TO12.png",
        "assets/manual de marca/IDENTIDADE GO TO3.png",
        "assets/manual de marca/IDENTIDADE GO TO2.png",
        "assets/manual de marca/IDENTIDADE GO TO5.png",
        "assets/manual de marca/IDENTIDADE GO TO6.png",
        "assets/manual de marca/IDENTIDADE GO TO7.png",
        "assets/manual de marca/IDENTIDADE GO TO8.png",
        "assets/manual de marca/IDENTIDADE GO TO9.png",
        "assets/manual de marca/IDENTIDADE GO TO10.png",
        "assets/manual de marca/IDENTIDADE GO TO11.png",
        "assets/manual de marca/IDENTIDADE GO TO15.png",
        "assets/manual de marca/IDENTIDADE GO TO17.png",
        "assets/manual de marca/Horizontal_Book_Mockup_6.png",
        "assets/manual de marca/Horizontal_Book_Mockup_7.png",
      ],
      description:
        "Projeto completo de identidade visual para a marca Go to Adventure: logotipo, paleta de cores, tipografia, elementos gráficos e aplicações em papelaria, materiais digitais e peças de apoio. O desafio era transmitir aventura e autenticidade com uma marca limpa, versátil e fácil de aplicar em diferentes suportes, do digital ao impresso.",
    },
    {
      title: "A moreninha",
      text: "Diagramação editorial de livro.",
      cover: "assets/moreninha/Capa de livro A Moreninha.png",
      mosaicClass: "m-b",
      hasImage: true,
      gallery: [
        "assets/moreninha/8f2e4302a4084222ac4485a86d0ebd67ur06jlmFTiIwcD9v-0.png",
        "assets/moreninha/8f2e4302a4084222ac4485a86d0ebd67ur06jlmFTiIwcD9v-1.png",
        "assets/moreninha/8f2e4302a4084222ac4485a86d0ebd67ur06jlmFTiIwcD9v-2.png",
        "assets/moreninha/8f2e4302a4084222ac4485a86d0ebd67ur06jlmFTiIwcD9v-3.png",
        "assets/moreninha/8f2e4302a4084222ac4485a86d0ebd67ur06jlmFTiIwcD9v-4.png",
      ],
      description:
        "Diagramação de livro com foco em leitura confortável: grid editorial, hierarquia tipográfica, espaçamento e paginação preparados para impressão. O projeto organiza o texto em uma sequência visual clara, com capa e miolo alinhados ao tom da publicação.",
    },
    {
      title: "Portfólio artístico",
      text: "Montagem de portfólio e seleção de peças.",
      cover:
        "assets/joel/3a0ba6bcde2749fc98fa04454cbe5312FzAgm7COPeAxFfPf-0.png",
      mosaicClass: "m-c",
      hasImage: true,
      gallery: [
        "assets/joel/3a0ba6bcde2749fc98fa04454cbe5312FzAgm7COPeAxFfPf-0.png",
        "assets/joel/3a0ba6bcde2749fc98fa04454cbe5312FzAgm7COPeAxFfPf-6.png",
        "assets/joel/3a0ba6bcde2749fc98fa04454cbe5312FzAgm7COPeAxFfPf-7.png",
        "assets/joel/3a0ba6bcde2749fc98fa04454cbe5312FzAgm7COPeAxFfPf-8.png",
        "assets/joel/3a0ba6bcde2749fc98fa04454cbe5312FzAgm7COPeAxFfPf-9.png",
        "assets/joel/3a0ba6bcde2749fc98fa04454cbe5312FzAgm7COPeAxFfPf-10.png",
      ],
      description:
        "Organização e montagem de um portfólio visual: seleção das imagens, ordem de leitura, tratamento de margens e padrão visual entre as páginas. O objetivo é apresentar o trabalho do artista de forma coesa, valorizando cada peça e facilitando a navegação entre os conjuntos.",
    },
    {
      title: "Jardim da Vânia",
      text: "Criação de logomarca e aplicações físicas.",
      cover: "assets/jardin da vania/Logo Jardim da vânia.png",
      mosaicClass: "m-d",
      hasImage: true,
      gallery: [
        "assets/jardin da vania/Logo Jardim da vânia.png",
        "assets/jardin da vania/Placa .png",
        "assets/jardin da vania/Sacola.png",
        "assets/jardin da vania/Adesivo.png",
        "assets/jardin da vania/Totem A.png",
        "assets/jardin da vania/Totem B.png",
      ],
      description:
        "Criação da identidade do Jardim da Vânia: logotipo com tipografia orgânica e elementos botânicos, aplicado em placa de fachada, sacola, adesivos e totens de sinalização. A marca foi pensada para transmitir aconchego e proximidade com a natureza, mantendo consistência em todos os pontos de contato físico.",
    },
    {
      title: "Folhetim do Império",
      text: "Diagramação de jornal e folheto impresso.",
      cover: "assets/jornal/jornal (0).png",
      mosaicClass: "m-e",
      hasImage: true,
      gallery: [
        "assets/jornal/jornal (1).png",
        "assets/jornal/jornal (001).png",
        "assets/jornal/jornal (2).png",
        "assets/jornal/jornal (4).png",
      ],
      description:
        "Diagramação de jornal e material impresso com múltiplas páginas: hierarquia de manchetes, colunas, títulos e chamadas, além de ritmo visual que guia o leitor ao longo da edição. Todas as páginas foram preparadas nos padrões de impressão, com margens, sangria e resolução adequadas.",
    },
    {
      title: "Planejamento didático",
      text: "Material didático e plano de aula ilustrado.",
      cover: "assets/didaticos/cover-shadow.png",
      mosaicClass: "m-f",
      hasImage: true,
      gallery: [
        "assets/didaticos/CAPA OFICIAL.png",
        "assets/didaticos/Plano geral - Sergio Ricardo ok-3.png",
        "assets/didaticos/Plano geral - Sergio Ricardo ok-4.png",
        "assets/didaticos/Plano geral - Sergio Ricardo ok-14.png",
        "assets/didaticos/Plano geral - Sergio Ricardo ok-64.png",
        "assets/didaticos/Plano geral - Sergio Ricardo ok-76.png",
        "assets/didaticos/Plano geral - Sergio Ricardo ok-100.png",
      ],
      description:
        "Diagramação de material didático: capa, aberturas de seção e páginas de apoio organizadas em um grid claro, com títulos, destaques e espaçamentos que facilitam a leitura em sala de aula. O projeto une conteúdo, hierarquia visual e praticidade de impressão.",
    },
    {
      title: "Slides",
      text: "Apresentações e slides para aulas.",
      cover: "assets/didaticos/slides/201.png",
      mosaicClass: "m-g",
      hasImage: true,
      gallery: [
        "assets/didaticos/slides/capa.png",
        "assets/didaticos/slides/01_page-0001.png",
        "assets/didaticos/slides/01_page-0002.png",
        "assets/didaticos/slides/01_page-0004.png",
        "assets/didaticos/slides/Egito aula 3 - religião do egito antigo.png",
        "assets/didaticos/slides/02_page-0001.png",
        "assets/didaticos/slides/02_page-0002.png",
        "assets/didaticos/slides/02_page-0005.png",
        "assets/didaticos/slides/02_page-0006.png",
      ],
      description:
        "Diagramação de slides de aula: estruturação do conteúdo em tópicos, hierarquia tipográfica e combinação de texto, imagens e gráficos para facilitar a aprendizagem. As telas seguem um padrão visual consistente, pensado tanto para projeção em sala de aula quanto para consulta individual.",
    },
    {
      title: "Presente personalizado",
      text: "Embalagens e lembrancinhas personalizadas.",
      cover: "assets/presente/capa do youtube c.png",
      mosaicClass: "m-h",
      hasImage: true,
      gallery: [
        "assets/presente/capa do youtube c.png",
        "assets/presente/CD-Case-Mockup.png ",
        "assets/presente/DVD_Case_Mockup_2.png",
        "assets/presente/DVD_Case_Mockup_3.png ",
        "assets/presente/DVD_Case_Mockup_4.png ",
        "assets/presente/Free_Cd_Jewel_Case_Mockup_3.png ",
        "assets/presente/Free_Cd_Jewel_Case_Mockup_5.png ",
        "assets/presente/OW45R51.png ",
        "assets/presente/para caneca.png",
        "assets/presente/poema.png",
      ],
      description:
        "Peças personalizadas para presentes e lembranças: capas de CD e DVD, canecas e materiais com dedicatórias e poemas. Cada arte foi adaptada ao formato físico do produto, considerando área de impressão, cores de acabamento e uma apresentação afetiva e cuidadosa.",
    },
    /* novos*/
    {
      title: "Design de site",
      text: "Projeto visual de interface web (UI).",
      cover: "assets/site_pagina/PSD.png",
      mosaicClass: "m-1",
      hasImage: true,
      gallery: [
        "assets/site_pagina/01.png",
        "assets/site_pagina/02.png",
        "assets/site_pagina/Wireframe-move.png",
        "assets/site_pagina/Desktop - 1.png",
        "assets/site_pagina/guia de Estilos a.png",
        "assets/site_pagina/guia de Estilos b.png",
        "assets/site_pagina/guia de Estilos c.png",
        "assets/site_pagina/guia de Estilos.png ",
      ],
      description:
        "Projeto visual de um site: da wireframe de baixa fidelidade ao layout final, passando pelo guia de estilos com paleta, tipografia, botões e componentes reutilizáveis. O resultado é uma interface organizada, responsiva e alinhada à identidade da marca.",
    },
    {
      title: "Site app",
      text: "Landing page e interface para navegador.",
      cover: "assets/site_app/Mockup copiar.png",
      mosaicClass: "m-2",
      hasImage: true,
      gallery: [
        "assets/site_app/Mockup copiar.png",
        "assets/site_app/Desktop.png",
        "assets/site_app/nivel.png",
        "assets/site_app/Desktop 02.png",
        "assets/site_app/Desktop 01.png",
      ],
      description:
        "Interface web com foco em landing page e apresentação de conteúdo: layout em desktop, hierarquia de informações, blocos de leitura e chamada para ação. O projeto prioriza clareza visual, boa ordem de navegação e adaptação aos diferentes tamanhos de tela.",
    },

    {
      title: "Design de app",
      text: "Interface de aplicativo mobile.",
      cover: "assets/app_celular/OQK0MF1.png",
      mosaicClass: "m-3",
      hasImage: true,
      gallery: [
        "assets/app_celular/Splash.png",
        "assets/app_celular/Login.png",
        "assets/app_celular/Home.png",
        "assets/app_celular/Playlist.png",
        "assets/app_celular/801.jpg",
        "assets/app_celular/OQK0MF1.png",
      ],
      description:
        "Concepção das telas de um aplicativo mobile: splash, login, tela inicial e playlist. O projeto define uma linguagem visual própria, com navegação intuitiva, botões claros e padrões consistentes entre as telas, pensados para o uso em smartphone.",
    },
    {
      title: "Diversos",
      text: "Marcas, peças impressas e artes para redes sociais.",
      cover: "assets/Diversos/Capa de estojo.png",
      mosaicClass: "m-4",
      hasImage: true,
      gallery: [
        "assets/Diversos/Capa de estojo.png ",
        "assets/Diversos/Logo Historicus.png",
        "assets/Diversos/Logo Estudio 54.png ",
        "assets/Diversos/placa.png ",
        "assets/Diversos/placa de santa luiza.png",
        "assets/Diversos/PLACA DO CAFE.png",
        "assets/Diversos/Free_Sign_Mockup_1.png ",
        "assets/Diversos/Sem Título-1.png",
        "assets/Diversos/menu-mockup001.png ",
        "assets/Diversos/menu-mockup002.png",
        "assets/Diversos/Especialização.png",
        "assets/Diversos/Capa-de-revista.png ",
        "assets/Diversos/Convite de inalguração.png",
        "assets/Diversos/Convite formatura.png ",
        "assets/Diversos/Arte para Liz.png",
        "assets/Diversos/Arte de Maria Alice.png",
        "assets/Diversos/Arte Thayna.png",
        "assets/Diversos/Personalizado.png ",
        "assets/Diversos/Arte de caneca.png",
        "assets/Diversos/Restauração.png ",
        "assets/Diversos/Projeto de site CCA.png ",
        "assets/Diversos/mapa mental.png ",
        "assets/Diversos/Post do dia dos pais.png ",
      ],
      description:
        "Uma amostra da variedade de serviços do dia a dia: logotipos, placas e sinalização, cardápios, convites de formatura e inauguração, capas de revista, canecas e presentes personalizados, artes para redes sociais, restauração de imagens e mapas mentais. O conjunto mostra versatilidade em materiais impressos, digitais e personalizados.",
    },
  ];

  const grid = document.getElementById("portfolio-grid");
  const modal = document.getElementById("portfolio-modal");
  const modalScroll = document.getElementById("portfolio-modal-scroll");
  const modalTitle = document.getElementById("portfolio-modal-title");
  const modalText = document.getElementById("portfolio-modal-text");
  const modalClose = modal.querySelector(".portfolio-modal-close");
  let lastFocused = null;

  projects.forEach((project) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `mosaic-item ${project.mosaicClass} ${
      project.hasImage ? "has-image" : "no-image"
    }`;
    card.innerHTML = `
      ${
        project.hasImage
          ? `<img src="${project.cover}" alt="${project.title}" loading="lazy" />`
          : ""
      }
      <span class="mosaic-content">
        <span class="mosaic-title">${project.title}</span>
        <span class="mosaic-text">${project.text}</span>
        <span class="mosaic-cta">Ver projeto →</span>
      </span>
    `;
    card.addEventListener("click", () => openPortfolioModal(project, card));
    grid.appendChild(card);
  });

  function openPortfolioModal(project, trigger) {
    lastFocused = trigger;
    modalTitle.textContent = project.title;
    modalText.textContent = project.description;
    modalScroll.innerHTML = "";

    project.gallery.forEach((src, index) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = `${project.title} — imagem ${index + 1}`;
      img.loading = "lazy";
      modalScroll.appendChild(img);
    });

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    modalClose.focus();
  }

  function closePortfolioModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (lastFocused) lastFocused.focus();
  }

  modalClose.addEventListener("click", closePortfolioModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closePortfolioModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closePortfolioModal();
    }
  });
})();

/* ===== Pop-up LGPD ===== */
(function () {
  const banner = document.getElementById("lgpdBanner");
  if (!banner) return;

  const accept = document.getElementById("lgpdAccept");
  const reject = document.getElementById("lgpdReject");
  const KEY = "lgpdConsent";

  // Se já consentiu/rejeitou, não mostra novamente
  if (localStorage.getItem(KEY)) return;

  // Mostra o banner após pequeno delay
  setTimeout(() => {
    banner.classList.add("open");
    banner.setAttribute("aria-hidden", "false");
  }, 800);

  function close(choice) {
    localStorage.setItem(KEY, choice);
    banner.classList.remove("open");
    banner.setAttribute("aria-hidden", "true");
  }

  accept.addEventListener("click", () => close("accepted"));
  reject.addEventListener("click", () => close("rejected"));
})();

/* ===== Formulário de contato (envio por e-mail via FormSubmit) ===== */
(function () {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const pills = form.querySelectorAll(".contact-pill");
  const note = document.getElementById("formNote");
  const submitBtn = form.querySelector(".contact-submit");

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const contexto = form.contexto.value.trim();
    const disciplina =
      form.querySelector(".contact-pill.active")?.dataset.value ||
      "Não informada";

    if (!nome || !email) {
      note.textContent =
        "Preencha seu nome e e-mail para enviar a solicitação.";
      note.style.color = "#e8b08a";
      note.classList.add("show");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando…";

    try {
      // FormSubmit envia para o e-mail configurado abaixo.
      // O primeiro envio exige confirmação no e-mail de destino.
      const response = await fetch(
        "https://formsubmit.co/ajax/sergioricardopb2025@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `Nova solicitação de projeto — ${nome}`,
            _replyto: email,
            Nome: nome,
            "E-mail": email,
            "Disciplina Principal": disciplina,
            "Contexto e Prazo": contexto || "Não informado",
            Origem: "Formulário do site S Ricardo",
          }),
        },
      );

      if (!response.ok) throw new Error("Falha no envio");

      note.textContent =
        "Recebemos sua solicitação — retornamos em até 24 horas úteis.";
      note.style.color = "#9fd8a8";
      note.classList.add("show");
      submitBtn.textContent = "Solicitação enviada ✓";
      form.reset();
      pills.forEach((p) => p.classList.remove("active"));
      pills[0]?.classList.add("active");
    } catch (err) {
      note.textContent =
        "Não foi possível enviar agora. Tente novamente ou escreva para sergioricardopb2025@gmail.com";
      note.style.color = "#e8b08a";
      note.classList.add("show");
      submitBtn.disabled = false;
      submitBtn.textContent = "Enviar Solicitação";
    }
  });
})();
