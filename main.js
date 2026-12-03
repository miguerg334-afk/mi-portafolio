// 1. Lenis solo en escritorio. En móvil funciona el scroll nativo.
const desktopScrollMedia = window.matchMedia('(min-width: 769px)');
const scrollMotionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
let lenis = null;

function syncDesktopScroll() {
  const enableLenis = desktopScrollMedia.matches && !scrollMotionMedia.matches && typeof Lenis !== 'undefined';
  if (enableLenis && !lenis) {
    lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -70, duration: 1.35 },
      duration: 1.35,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      wheelMultiplier: 0.85,
    });
  } else if (!enableLenis && lenis) {
    lenis.destroy();
    lenis = null;
  }
}

desktopScrollMedia.addEventListener('change', syncDesktopScroll);
scrollMotionMedia.addEventListener('change', syncDesktopScroll);
syncDesktopScroll();

// 2. Escena, Cámara y Renderizador
const canvas = document.querySelector("#webgl");
const scene = new THREE.Scene();

// Niebla para dar profundidad al túnel
scene.fog = new THREE.FogExp2(0x030712, 0.035);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100,
);
camera.position.z = 0;

const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// 3. Creación del Túnel de Partículas
const count = 6000;
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(count * 3);
const colors = new Float32Array(count * 3);

const colorCyan = new THREE.Color(0x38bdf8);
const colorPurple = new THREE.Color(0xa855f7);

for (let i = 0; i < count; i++) {
  // Coordenadas en un cilindro (Túnel)
  const radius = 3 + Math.random() * 1.5;
  const angle = Math.random() * Math.PI * 2;
  const z = -Math.random() * 100; // Longitud del túnel

  positions[i * 3] = Math.cos(angle) * radius;
  positions[i * 3 + 1] = Math.sin(angle) * radius;
  positions[i * 3 + 2] = z;

  // Mezcla de colores entre Cyan y Púrpura
  const mixedColor = colorCyan.clone().lerp(colorPurple, Math.random());
  colors[i * 3] = mixedColor.r;
  colors[i * 3 + 1] = mixedColor.g;
  colors[i * 3 + 2] = mixedColor.b;
}

geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

// Material de puntos
const material = new THREE.PointsMaterial({
  size: 0.04,
  vertexColors: true,
  transparent: true,
  opacity: 0.8,
  blending: THREE.AdditiveBlending,
});

const particleTunnel = new THREE.Points(geometry, material);
scene.add(particleTunnel);

// 4. Control del Scroll
let scrollProgress = 0;
let targetZ = 0;

window.addEventListener("scroll", () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress = window.scrollY / maxScroll;
  // Mueve la cámara hasta -80 unidades en el eje Z al scrollear al final
  targetZ = -scrollProgress * 80;
});

// 5. Redimensionamiento Responsive
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// 6. Bucle de Animación
const clock = new THREE.Clock();

function animate() {
  const elapsedTime = clock.getElapsedTime();

  // Rotación constante del túnel para dar vida a la escena
  particleTunnel.rotation.z = elapsedTime * 0.05;

  // Interpolación suave (lerp) para el movimiento de cámara
  camera.position.z += (targetZ - camera.position.z) * 0.05;

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();

// 7. Diccionario y Lógica Multilenguaje
const translations = {
  es: {
    nav_start: "Inicio",
    nav_skills: "Habilidades",
    nav_projects: "Proyectos",
    nav_contact: "Contacto",
    hero_tag: "// INICIO",
    hero_status: "DISPONIBLE PARA NUEVOS PROYECTOS",
    hero_statement_start: "Ideas que toman forma.",
    hero_statement_end: "Software que funciona.",
    hero_subtitle: "SOFTWARE DEVELOPER & TECH ENTHUSIAST",
    hero_desc: "Desarrollo soluciones de software que convierten ideas en productos útiles.",
    hero_projects: "VER PROYECTOS",
    hero_contact: "CONTACTAR",
    hero_cv: "DESCARGAR CV ↓",
    skills_tag: "// CORE_SYSTEMS_DIAGNOSTIC",
    skills_title: "HABILIDADES & ARQUITECTURA",
    skills_desc: "Capacidades técnicas organizadas por capas de desarrollo:",
    mod1_title: "INTERFACES & EXPERIENCIA 3D",
    mod1_desc: "Experiencias web expresivas, fluidas e interactivas.",
    mod2_title: "LÓGICA & BACKEND",
    mod2_desc: "Servicios y lógica para que cada producto funcione.",
    mod3_title: "AUTOMATIZACIÓN & BOTS IA",
    mod3_desc: "Flujos que conectan canales, datos e inteligencia.",
    mod4_title: "DATOS & DESPLIEGUE",
    mod4_desc: "Persistencia e infraestructura para llevar soluciones a producción.",
    proj_tag: "// REPOSITORIOS_DESPLEGADOS",
    proj_title: "PROYECTOS DESTACADOS",
    proj_desc: "Sitios web y experiencias interactivas que combinan diseño y desarrollo.",
    santa_type: "WEB INSTITUCIONAL",
    project_summary: "Sitio institucional moderno para presentar su propuesta educativa, oferta académica y canales de contacto de forma clara y accesible.",
    luis_type: "MARCA PERSONAL & BIENES RAÍCES",
    luis_summary: "Sitio web de Luis Leonardo que reúne su marca personal, asesoría inmobiliaria en Punta Cana, entrevistas y artículos.",
    apex_type: "VIDEOJUEGO 3D EN EL NAVEGADOR",
    apex_summary: "Videojuego de conducción nocturna en 3D con persecuciones policiales, rutas de montaña y exploración de mundo abierto, directamente en el navegador.",
    nuevos_type: "PLATAFORMA EDUCATIVA",
    nuevos_summary: "Plataforma educativa con portal institucional y panel docente para calificaciones, asistencia y seguimiento estudiantil.",
    project_link: "VISITAR SITIO",
    github_prompt: "Puedes ver más proyectos y explorar mi código en GitHub.",
    github_link: "VER MÁS EN GITHUB",
    contact_tag: "// TRANSMISSION_MODULE",
    contact_title: "ESTABLECER CONTACTO",
    contact_desc: "¿Tienes una propuesta, un proyecto en mente o quieres colaborar? Elige tu canal preferido para iniciar la transmisión:",
    email_label: "EMAIL DIRECTO",
    response_time: "RESPUESTA ESTIMADA: < 24 HRS"
  },
  en: {
    nav_start: "Home",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_contact: "Contact",
    hero_tag: "// START",
    hero_status: "AVAILABLE FOR NEW PROJECTS",
    hero_statement_start: "Ideas taking shape.",
    hero_statement_end: "Software that works.",
    hero_subtitle: "SOFTWARE DEVELOPER & TECH ENTHUSIAST",
    hero_desc: "I build software solutions that turn ideas into useful products.",
    hero_projects: "VIEW PROJECTS",
    hero_contact: "CONTACT ME",
    hero_cv: "DOWNLOAD CV ↓",
    skills_tag: "// CORE_SYSTEMS_DIAGNOSTIC",
    skills_title: "SKILLS & ARCHITECTURE",
    skills_desc: "Technical skills organized by development layers:",
    mod1_title: "INTERFACES & 3D EXPERIENCE",
    mod1_desc: "Expressive, fluid, and interactive web experiences.",
    mod2_title: "LOGIC & BACKEND",
    mod2_desc: "Services and logic that make each product work.",
    mod3_title: "AUTOMATION & AI BOTS",
    mod3_desc: "Flows that connect channels, data, and intelligence.",
    mod4_title: "DATA & DEPLOYMENT",
    mod4_desc: "Persistence and infrastructure to bring solutions to production.",
    proj_tag: "// DEPLOYED_REPOSITORIES",
    proj_title: "FEATURED PROJECTS",
    proj_desc: "Websites and interactive experiences that bring design and development together.",
    santa_type: "INSTITUTIONAL WEBSITE",
    project_summary: "A modern institutional website that clearly presents the school's educational approach, academic offering, and contact channels.",
    luis_type: "PERSONAL BRAND & REAL ESTATE",
    luis_summary: "Luis Leonardo’s website brings together his personal brand, real estate services in Punta Cana, interviews, and articles.",
    apex_type: "3D BROWSER GAME",
    apex_summary: "A 3D night-driving game with police chases, mountain roads, and open-world exploration, playable directly in the browser.",
    nuevos_type: "EDUCATION PLATFORM",
    nuevos_summary: "An education platform with a public site and a teacher dashboard for grades, attendance, and student records.",
    project_link: "VISIT WEBSITE",
    github_prompt: "You can see more projects and explore my code on GitHub.",
    github_link: "SEE MORE ON GITHUB",
    contact_tag: "// TRANSMISSION_MODULE",
    contact_title: "GET IN TOUCH",
    contact_desc: "Have a proposal, project in mind, or want to collaborate? Choose your preferred channel to start transmission:",
    email_label: "DIRECT EMAIL",
    response_time: "ESTIMATED RESPONSE: < 24 HRS"
  }
};

let currentLang = 'es';
const langToggleBtn = document.getElementById('lang-toggle');
const langEs = document.getElementById('lang-es');
const langEn = document.getElementById('lang-en');

langToggleBtn.addEventListener('click', () => {
  currentLang = currentLang === 'es' ? 'en' : 'es';

  // Cambiar clases visuales en el botón
  if (currentLang === 'en') {
    langEs.classList.remove('active');
    langEn.classList.add('active');
  } else {
    langEn.classList.remove('active');
    langEs.classList.add('active');
  }

  // Actualizar todos los elementos con data-key
  document.querySelectorAll('[data-key]').forEach(element => {
    const key = element.getAttribute('data-key');
    if (translations[currentLang][key]) {
      element.textContent = translations[currentLang][key];
    }
  });
  renderProjectCarousel();
});

// 8. Lógica del Menú Hamburguesa Responsivo
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('#nav-menu a');

if (menuToggle && navMenu) {
  // Abrir / Cerrar menú al hacer clic en el botón hamburguesa
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('is-active');
    navMenu.classList.toggle('is-active');
  });

  // Cerrar el menú automáticamente al hacer clic en un enlace de navegación
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('is-active');
      navMenu.classList.remove('is-active');
    });
  });
}

// Repetición continua del carrusel de tecnologías.
const logoLoopTrack = document.querySelector('.logo-loop-track');
const logoLoopGroup = logoLoopTrack?.querySelector('.logo-loop-group');
if (logoLoopGroup) {
  const repeatedLogos = logoLoopGroup.cloneNode(true);
  repeatedLogos.setAttribute('aria-hidden', 'true');
  logoLoopTrack.appendChild(repeatedLogos);
}

// Luz y onda de las tarjetas Magic Bento, sin librerías adicionales.
const bentoCards = document.querySelectorAll('.magic-bento .skill-module');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
bentoCards.forEach(card => {
  card.addEventListener('pointermove', event => {
    if (reduceMotion.matches || event.pointerType === 'touch') return;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - bounds.left}px`);
    card.style.setProperty('--my', `${event.clientY - bounds.top}px`);
  });
  card.addEventListener('click', () => {
    if (reduceMotion.matches) return;
    card.classList.remove('is-rippling');
    void card.offsetWidth;
    card.classList.add('is-rippling');
  });
  card.addEventListener('animationend', () => card.classList.remove('is-rippling'));
});

// Carrusel circular: anillo 3D, arrastre, controles y teclado.
const carouselStage = document.querySelector('.project-carousel-stage');
const carouselCards = [...document.querySelectorAll('.project-carousel-card')];
const carouselCount = document.querySelector('.carousel-count');
const carouselType = document.getElementById('carousel-type');
const carouselTitle = document.getElementById('carousel-title');
const carouselSummary = document.getElementById('carousel-summary');
const carouselLiveLink = document.getElementById('carousel-live-link');
let activeProject = 0;
let dragStartX = null;
let suppressCarouselClick = false;

function renderProjectCarousel() {
  if (!carouselCards.length) return;
  const count = carouselCards.length;
  const step = Math.min(carouselStage.clientWidth * 0.36, 350);
  carouselCards.forEach((card, index) => {
    let offset = (index - activeProject + count) % count;
    if (offset > count / 2) offset -= count;
    const distance = Math.abs(offset);
    card.style.transform = `translate(-50%, -50%) translateX(${offset * step}px) translateZ(${-distance * 160}px) rotateY(${-offset * 36}deg) scale(${1 - distance * 0.12})`;
    card.style.opacity = distance > 1 ? '0' : '1';
    card.style.pointerEvents = distance > 1 ? 'none' : 'auto';
    card.style.zIndex = String(count - distance);
    card.classList.toggle('is-active', distance === 0);
    card.tabIndex = distance === 0 ? 0 : -1;
    card.setAttribute('aria-current', distance === 0 ? 'true' : 'false');
  });
  const project = carouselCards[activeProject].dataset;
  carouselType.textContent = translations[currentLang][project.type];
  carouselTitle.textContent = project.title;
  carouselSummary.textContent = translations[currentLang][project.summary];
  carouselLiveLink.href = project.url;
  carouselCount.textContent = `${String(activeProject + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;
}

function selectProject(index) {
  activeProject = (index + carouselCards.length) % carouselCards.length;
  renderProjectCarousel();
}

carouselCards.forEach((card, index) => card.addEventListener('click', () => {
  if (!suppressCarouselClick) selectProject(index);
}));
document.querySelectorAll('.carousel-arrow').forEach(button => button.addEventListener('click', () => {
  selectProject(activeProject + (button.dataset.direction === 'next' ? 1 : -1));
}));
carouselStage?.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    selectProject(activeProject + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
carouselStage?.addEventListener('pointerdown', event => {
  dragStartX = event.clientX;
});
carouselStage?.addEventListener('pointerup', event => {
  if (dragStartX === null) return;
  const delta = event.clientX - dragStartX;
  dragStartX = null;
  if (Math.abs(delta) < 45) return;
  suppressCarouselClick = true;
  selectProject(activeProject + (delta < 0 ? 1 : -1));
  setTimeout(() => { suppressCarouselClick = false; }, 0);
});
carouselStage?.addEventListener('pointercancel', () => { dragStartX = null; });
window.addEventListener('resize', renderProjectCarousel);
renderProjectCarousel();
