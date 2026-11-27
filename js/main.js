    /**
     * SISTEMA CENTRALIZADO DE MAPEAMENTO DE ASSETS (PACOTES .ZIP)
     * Todas as imagens (plantas, símbolo e fotos) já estão EMBUTIDAS neste arquivo — não precisa de pasta `assets/`. Origem dos arquivos:
     * - mateus e atendimento.zip  -> assets/mateus-e-atendimento/
     * - plantas e fotos...zip     -> assets/plantas/
     * - simbolo e referencias.zip -> assets/simbolo/
     * - unibra predio.zip         -> assets/unibra/
     *
     * Caso alguma imagem ainda não esteja no diretório local, o sistema aplica
     * automaticamente fallbacks botânicos e editoriais em SVG/Canvas sem quebrar o layout.
     */
    const ASSETS = {
      /* ── Imagens em assets/images/ (caminhos relativos ao index.html) ── */
      plantaHeroBg:    'assets/images/planta-hero.jpg',  /* plantas/43d8c829… (monstera com gotas) */
      plantaQuoteBg:   'assets/images/planta-citacao.jpg',  /* plantas/d118e5fc… (monstera verde-esmeralda) */
      plantaAtuacaoBg: 'assets/images/planta-atuacao.jpg',  /* plantas/c98871d8… (folhagem escura) */
      simboloFisio:    'assets/images/simbolo-fisioterapia.png',  /* simbolo/242362_27095903 (caduceu com louros, fundo removido) */

      /* ── Fotos ── */
      mateusHero:        'assets/images/mateus-retrato.jpg',
      mateusAtendimento: 'assets/images/mateus-atendimento.jpg',
      unibra1: 'assets/images/unibra-1.webp',
      unibra2: 'assets/images/unibra-2.webp',
      unibra3: 'assets/images/unibra-3.webp'
    };

    const WHATSAPP_PHONE = '5581984259513';

    /**
     * Gera SVG inline elegante codificado em URI caso um asset local não seja encontrado
     */
    function createEditorialFallbackSVG(type) {
      const palettes = {
        mateus: {
          bg1: '#243128',
          bg2: '#18211b',
          accent: '#dfb8a3',
          label: 'Mateus Lima · Fisioterapeuta'
        },
        atendimento: {
          bg1: '#e6e1d3',
          bg2: '#d5cebc',
          accent: '#5b7152',
          label: 'Atendimento Domiciliar · Grande Recife'
        },
        planta: {
          bg1: '#1c261f',
          bg2: '#29382d',
          accent: '#7c9671',
          label: ''
        },
        unibra: {
          bg1: '#ebe6d8',
          bg2: '#dcd5c3',
          accent: '#5b7152',
          label: 'UNIBRA · Formação em Fisioterapia'
        },
        simbolo: {
          bg1: '#f1eee5',
          bg2: '#e4dfd0',
          accent: '#5b7152',
          label: 'ML'
        }
      };

      const p = palettes[type] || palettes.planta;
      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${p.bg1}"/>
              <stop offset="100%" stop-color="${p.bg2}"/>
            </linearGradient>
          </defs>
          <rect width="800" height="900" fill="url(#g)"/>
          <g fill="none" stroke="${p.accent}" stroke-opacity="0.28" stroke-width="2">
            <path d="M180 760 C260 540, 420 340, 620 140"/>
            <path d="M330 560 C240 500, 220 390, 290 330 C360 380, 370 480, 330 560 Z"/>
            <path d="M460 410 C380 340, 370 230, 440 180 C505 240, 505 340, 460 410 Z"/>
            <path d="M395 475 C495 485, 580 420, 595 335 C510 335, 435 400, 395 475 Z"/>
            <circle cx="400" cy="450" r="240" stroke-dasharray="6 10"/>
          </g>
          ${p.label ? `<text x="400" y="810" text-anchor="middle" fill="${p.accent}" fill-opacity="0.72" font-family="Georgia, serif" font-style="italic" font-size="24">${p.label}</text>` : ''}
        </svg>
      `.trim();

      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }

    /**
     * Inicializa todas as tags <img> com data-asset e configura fallback automático
     */
    function initAssets() {
      document.querySelectorAll('img[data-asset]').forEach((img) => {
        const key = img.getAttribute('data-asset');
        const src = ASSETS[key];
        let fallbackType = 'planta';
        if (key === 'mateusHero') fallbackType = 'mateus';
        else if (key === 'mateusAtendimento') fallbackType = 'atendimento';
        else if (key.startsWith('unibra')) fallbackType = 'unibra';
        else if (key === 'simboloFisio') fallbackType = 'simbolo';

        img.onerror = function () {
          this.onerror = null;
          this.src = createEditorialFallbackSVG(fallbackType);
        };

        if (src) {
          img.src = src;
        } else {
          img.src = createEditorialFallbackSVG(fallbackType);
        }
      });
    }

    /**
     * Atualiza dinamicamente todos os links com atributo data-msg para o WhatsApp
     */
    function syncWhatsAppLinks(scope = document) {
      scope.querySelectorAll('a[data-msg]').forEach((anchor) => {
        const message = anchor.getAttribute('data-msg') || '';
        const encoded = encodeURIComponent(message);
        anchor.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
        anchor.setAttribute('target', '_blank');
        anchor.setAttribute('rel', 'noopener');
      });
    }

    /**
     * Dados das 6 Áreas de Atuação Interativas (#atuacao)
     */
    const SPECIALTIES = [
      {
        num: '01',
        title: 'Fisioterapia Neurológica',
        desc: 'Reabilitação focada em neuroplasticidade e ganho de independência para pacientes pós-AVC, doença de Parkinson, neuropatias periféricas e alterações neuromotoras. Trabalhamos controle postural, equilíbrio, coordenação motora e treino de marcha seguro dentro do próprio lar.',
        chips: ['Pós-AVC', 'Doença de Parkinson', 'Equilíbrio e marcha', 'Neuroplasticidade'],
        msg: 'Olá, Mateus! Gostaria de agendar uma avaliação em Fisioterapia Neurológica domiciliar.'
      },
      {
        num: '02',
        title: 'Fisioterapia Traumato-ortopédica',
        desc: 'Cuidado especializado no pós-operatório de fraturas, próteses de quadril ou ombro, reabilitação da coluna vertebral, dor lombar e cervical. Conduzimos o alívio da dor, ganho progressivo de mobilidade e retorno seguro às atividades cotidianas.',
        chips: ['Pós-operatório', 'Coluna, lombar e cervical', 'Fraturas e próteses', 'Controle da dor'],
        msg: 'Olá, Mateus! Gostaria de agendar uma avaliação em Fisioterapia Traumato-ortopédica domiciliar.'
      },
      {
        num: '03',
        title: 'Joelho e músculos',
        desc: 'Reabilitação direcionada a lesões ligamentares, meniscais, condromalácia, tendinopatias e distensões musculares. Foco em estabilidade articular, fortalecimento progressivo, propriocepção e confiança para caminhar, subir escadas e retomar sua rotina ativa.',
        chips: ['Ligamentos e menisco', 'Tendinopatias', 'Fortalecimento muscular', 'Estabilidade articular'],
        msg: 'Olá, Mateus! Gostaria de agendar uma avaliação para reabilitação de joelho e músculos em casa.'
      },
      {
        num: '04',
        title: 'Fisioterapia Cardiorrespiratória',
        desc: 'Atuação fundamentada na especialização em Terapia Intensiva pela Pulmocardio: reabilitação para DPOC, asma, pós-COVID, insuficiência cardíaca e pós-operatórios torácicos ou abdominais. Técnicas de reexpansão pulmonar, higiene brônquica e melhora da tolerância ao esforço.',
        chips: ['DPOC e pós-COVID', 'Reexpansão pulmonar', 'Insuficiência cardíaca', 'Tolerância ao esforço'],
        msg: 'Olá, Mateus! Gostaria de agendar uma avaliação em Fisioterapia Cardiorrespiratória domiciliar.'
      },
      {
        num: '05',
        title: 'Cuidados paliativos',
        desc: 'Acompanhamento compassivo e técnico voltado ao conforto, alívio de dispneia e dor, prevenção de complicações respiratórias e motoras, preservação da dignidade e suporte próximo ao paciente e seus familiares no ambiente acolhedor de casa.',
        chips: ['Alívio de sintomas', 'Conforto respiratório', 'Preservação da dignidade', 'Acolhimento familiar'],
        msg: 'Olá, Mateus! Gostaria de conversar sobre acompanhamento em Cuidados Paliativos domiciliares.'
      },
      {
        num: '06',
        title: 'Reabilitação funcional',
        desc: 'Programa voltado especialmente a idosos, pacientes pós-internação prolongada e pessoas com perda de condicionamento. Foco em prevenção de quedas, ganho de força global, mobilidade para levantar, caminhar e realizar tarefas diárias com autonomia.',
        chips: ['Prevenção de quedas', 'Saúde do idoso', 'Pós-internação', 'Independência diária'],
        msg: 'Olá, Mateus! Gostaria de agendar uma avaliação em Reabilitação Funcional domiciliar.'
      }
    ];

    /**
     * Controla a seção interativa de Áreas de Atuação com suporte a teclado
     */
    function initSpecialtyTabs() {
      const tabs = Array.from(document.querySelectorAll('.specialty-tab'));
      const panel = document.getElementById('specialtyPanel');
      const contentBox = document.getElementById('glassContent');
      const numEl = document.getElementById('specNum');
      const titleEl = document.getElementById('specTitle');
      const descEl = document.getElementById('specDesc');
      const chipsEl = document.getElementById('specChips');
      const waBtn = document.getElementById('specWaBtn');

      if (!tabs.length || !panel) return;

      let activeIndex = 0;

      function selectTab(index, focusTab = false) {
        const item = SPECIALTIES[index];
        if (!item) return;

        activeIndex = index;

        tabs.forEach((tab, idx) => {
          const isSelected = idx === index;
          tab.setAttribute('aria-selected', String(isSelected));
          tab.setAttribute('tabindex', isSelected ? '0' : '-1');
          if (isSelected && focusTab) tab.focus();
        });

        panel.setAttribute('aria-labelledby', `tab-${index}`);

        contentBox.classList.add('is-switching');
        window.setTimeout(() => {
          numEl.textContent = item.num;
          titleEl.textContent = item.title;
          descEl.textContent = item.desc;
          chipsEl.innerHTML = item.chips
            .map((chip) => `<span class="focus-chip">${chip}</span>`)
            .join('');

          waBtn.setAttribute('data-msg', item.msg);
          syncWhatsAppLinks(panel);

          contentBox.classList.remove('is-switching');
        }, 160);
      }

      tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => selectTab(index, false));

        tab.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            const next = (activeIndex + 1) % tabs.length;
            selectTab(next, true);
          } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const prev = (activeIndex - 1 + tabs.length) % tabs.length;
            selectTab(prev, true);
          } else if (e.key === 'Home') {
            e.preventDefault();
            selectTab(0, true);
          } else if (e.key === 'End') {
            e.preventDefault();
            selectTab(tabs.length - 1, true);
          }
        });
      });
    }

    /**
     * Navbar Flutuante, Barra de Progresso, Destaque Ativo (aria-current) e Parallax
     */
    function initScrollEffects() {
      const header = document.getElementById('siteHeader');
      const nav = document.getElementById('mainNav');
      const progressBar = document.getElementById('scrollProgressBar');
      const parallaxItems = Array.from(document.querySelectorAll('[data-parallax]'));
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let ticking = false;

      function updateOnScroll() {
        const scrollY = window.scrollY || window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        // Progresso de leitura
        if (progressBar && docHeight > 0) {
          const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
          progressBar.style.width = `${pct}%`;
        }

        // Navbar integrada -> Pílula flutuante
        const scrolled = scrollY > 72;
        header.classList.toggle('is-scrolled', scrolled);
        nav.classList.toggle('is-scrolled', scrolled);

        // Parallax suave nas camadas botânicas e moldura em arco
        if (!prefersReduced) {
          const vh = window.innerHeight;
          parallaxItems.forEach((el) => {
            const speed = parseFloat(el.getAttribute('data-parallax')) || 0;
            const rect = el.getBoundingClientRect();
            if (rect.bottom > -120 && rect.top < vh + 120) {
              const offset = (rect.top - vh * 0.5) * speed;
              el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
            }
          });
        }

        ticking = false;
      }

      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            window.requestAnimationFrame(updateOnScroll);
            ticking = true;
          }
        },
        { passive: true }
      );

      updateOnScroll();

      // Destaque da seção visível no menu (aria-current)
      const sections = Array.from(document.querySelectorAll('section[id]'));
      const navAnchors = Array.from(document.querySelectorAll('.nav-links a, .mobile-drawer__nav a'));

      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              navAnchors.forEach((a) => {
                const match = a.getAttribute('href') === `#${id}`;
                if (match) {
                  a.setAttribute('aria-current', 'true');
                } else {
                  a.removeAttribute('aria-current');
                }
              });
            }
          });
        },
        {
          rootMargin: '-35% 0px -50% 0px',
          threshold: 0
        }
      );

      sections.forEach((sec) => sectionObserver.observe(sec));
    }

    /**
     * Scroll Reveal Orgânico & Contadores Animados
     */
    function initRevealAndCounters() {
      const revealEls = document.querySelectorAll('[data-reveal]');
      const counterEls = document.querySelectorAll('[data-counter]');
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -40px 0px'
        }
      );

      revealEls.forEach((el) => revealObserver.observe(el));

      // Contadores numéricos (4 cidades, 2021 formatura)
      const counterObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-counter'), 10);
            if (isNaN(target) || prefersReduced) {
              el.textContent = target;
              obs.unobserve(el);
              return;
            }

            const startVal = target > 100 ? target - 25 : 0;
            const duration = 1100;
            const startTime = performance.now();

            function step(now) {
              const elapsed = now - startTime;
              const progress = Math.min(1, elapsed / duration);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.round(startVal + (target - startVal) * eased);
              el.textContent = String(current);
              if (progress < 1) {
                requestAnimationFrame(step);
              } else {
                el.textContent = String(target);
              }
            }

            requestAnimationFrame(step);
            obs.unobserve(el);
          });
        },
        { threshold: 0.4 }
      );

      counterEls.forEach((el) => counterObserver.observe(el));
    }

    /**
     * Microinteração Magnética Sutil nos Botões
     */
    function initMagneticButtons() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (!window.matchMedia('(pointer: fine)').matches) return;

      document.querySelectorAll('.magnetic-btn').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          const relX = e.clientX - rect.left - rect.width / 2;
          const relY = e.clientY - rect.top - rect.height / 2;
          btn.style.transform = `translate(${(relX * 0.14).toFixed(1)}px, ${(relY * 0.18).toFixed(1)}px)`;
        });

        btn.addEventListener('mouseleave', () => {
          btn.style.transform = '';
        });
      });
    }

    /**
     * Acordeão FAQ Suave (<details> com transição de altura fluida)
     */
    function initSmoothFAQ() {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      document.querySelectorAll('details.faq-item').forEach((details) => {
        const summary = details.querySelector('summary');
        const body = details.querySelector('.faq-item__body');
        if (!summary || !body) return;

        let animation = null;
        let isClosing = false;
        let isExpanding = false;

        summary.addEventListener('click', (e) => {
          e.preventDefault();
          body.style.overflow = 'hidden';

          if (isClosing || !details.open) {
            openDetails();
          } else if (isExpanding || details.open) {
            closeDetails();
          }
        });

        function openDetails() {
          details.style.height = `${details.offsetHeight}px`;
          details.open = true;
          window.requestAnimationFrame(() => {
            isExpanding = true;
            const startHeight = `${details.offsetHeight}px`;
            const endHeight = `${summary.offsetHeight + body.offsetHeight}px`;

            if (animation) animation.cancel();
            animation = details.animate(
              { height: [startHeight, endHeight] },
              { duration: 340, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
            );
            animation.onfinish = () => {
              details.style.height = '';
              isExpanding = false;
            };
          });
        }

        function closeDetails() {
          isClosing = true;
          const startHeight = `${details.offsetHeight}px`;
          const endHeight = `${summary.offsetHeight}px`;

          if (animation) animation.cancel();
          animation = details.animate(
            { height: [startHeight, endHeight] },
            { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
          animation.onfinish = () => {
            details.open = false;
            details.style.height = '';
            isClosing = false;
          };
        }
      });
    }

    /**
     * Menu Drawer Mobile Acessível
     */
    function initMobileDrawer() {
      const toggle = document.getElementById('menuToggle');
      const drawer = document.getElementById('mobileDrawer');
      const closeBtn = document.getElementById('drawerClose');
      const backdrop = document.getElementById('drawerBackdrop');
      const links = document.querySelectorAll('.drawer-link');

      if (!toggle || !drawer) return;

      function setOpen(open) {
        drawer.classList.toggle('is-open', open);
        drawer.setAttribute('aria-hidden', String(!open));
        toggle.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
        if (open && closeBtn) {
          closeBtn.focus();
        } else {
          toggle.focus();
        }
      }

      toggle.addEventListener('click', () => setOpen(true));
      if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
      if (backdrop) backdrop.addEventListener('click', () => setOpen(false));
      links.forEach((link) => link.addEventListener('click', () => setOpen(false)));

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          setOpen(false);
        }
      });
    }

    /**
     * Preloader rápido e não bloqueante + Ano dinâmico no rodapé
     */
    function initBoot() {
      const yearEl = document.getElementById('currentYear');
      if (yearEl) {
        const y = new Date().getFullYear();
        yearEl.textContent = y >= 2026 ? String(y) : '2026';
      }

      initAssets();
      syncWhatsAppLinks();
      initSpecialtyTabs();
      initScrollEffects();
      initRevealAndCounters();
      initMagneticButtons();
      initSmoothFAQ();
      initMobileDrawer();

      const preloader = document.getElementById('preloader');
      if (preloader) {
        const hidePreloader = () => preloader.classList.add('is-hidden');
        window.setTimeout(hidePreloader, 420);
        window.addEventListener('scroll', hidePreloader, { once: true, passive: true });
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initBoot);
    } else {
      initBoot();
    }
  
