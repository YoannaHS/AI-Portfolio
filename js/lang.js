// Lightweight i18n for EN/ES and language switch handling
(function () {
  const DEFAULT_LANG = 'en';

  // Map of element id -> text for each supported language
  const i18n = {
    en: {
      // Nav
      'nav-about': 'About',
      'nav-projects': 'Projects',
      'nav-process': 'Process',
      'nav-experience': 'Experience',
      'nav-contact': 'Contact',

      // Hero
      'hero-role': 'DIGITAL PRODUCT MANAGER',
      'hero-subtitle': 'UX DESIGNER',
      // 'hero-name': 'YOANNA\nHERNANDEZ', // kept as-is in HTML to preserve line break
      'hero-tagline': 'Empowering teams to build meaningful digital experiences',
      'hero-button': 'Get in touch',

      // About
      'about-title': 'About Me',
      'about-p1': "I am a passionate Product Manager and UX Leader with over 6 years of experience in digital product development. My focus is on understanding business challenges and user needs, creating scalable, engaging solutions with a strong emphasis on UX.",
      'about-p2': 'With a background in both design and product management, I bring a unique perspective to every project. I believe in data-driven decision making, collaborative approaches, and continuous improvement.',
      'about-p3': 'Who am I? I’ve excellent interpersonal skills and a high level of empathy. These are qualities I have strengthened by working with people from diverse backgrounds, origins, and cultures, as well as through my travels.',
      'about-p4': 'If you are looking for a passionate, creative Product Owner who is not afraid to take on challenging tasks, feel free to contact me.',

      // Projects section
      'projects-title': 'Highlighted Projects',
      'projects-1-title': 'UX Challenge - BBVA',
      'projects-1-highlight': 'Reduced research time by 80%',
      'projects-1-desc': "Led a comprehensive UX redesign for BBVA's mobile banking application. The bank aimed to improve foreign exchange simulation within the BBVA app to increase transactions and make it the go-to digital option. I conducted research using ChatGPT and Alsoasked, implementing AI to overcome the challenge.",
      'projects-2-title': 'Talent Acquisition – Universidad del Pacífico',
      'projects-2-highlight': '40% increase in registered applicants',
      'projects-2-desc': 'Education in crisis due to COVID-19: How did the lack of infrastructure and connectivity affect learning in rural areas? We redesigned the talent attraction flow to reduce friction and increase qualified applicants.',
      'projects-3-title': 'Return to Classes - Biometric ID Technology',
      'projects-3-highlight': 'Led the implementation of essential features',
      'projects-3-desc': 'During the COVID-19 pandemic, the education sector required rapid adaptation. I coordinated the implementation of key features to support remote and hybrid learning, improving student engagement and continuity.',
      'projects-4-title': 'App Uexperience - Universidad del Pacífico',
      'projects-4-highlight': 'Grew to over 20,000 active users across 4 Latin American countries',
      'projects-4-desc': 'Led the development of a comprehensive mobile application enhancing the student experience at Universidad del Pacífico. The app integrated academic resources, campus services, and community features, resulting in 85% adoption among students.',

      // Process
      'process-title': 'How I Work',
      'process-1-title': 'Stakeholder Management',
      'process-1-desc': 'I facilitate ongoing collaboration with key stakeholders to align project goals with user needs. By integrating business strategy, UX design, implementation, product management, and clear communication, I drive successful outcomes.',
      'process-2-title': 'UX Research',
      'process-2-desc': 'Conducting comprehensive user research to understand behaviors, needs, and motivations, using interviews, surveys, and usability testing to inform product decisions.',
      'process-3-title': 'Product Definition',
      'process-3-desc': 'I define the product vision and goals with the team and stakeholders, ensuring the roadmap aligns with business strategy and values throughout the product lifecycle.',
      'process-4-title': 'UX Design',
      'process-4-desc': 'Creating intuitive, engaging experiences through wireframing, prototyping, and iterative design, focusing on usability, accessibility, and visual coherence.',
      'process-5-title': 'Product Backlog',
      'process-5-desc': 'Continuous product evolution requires smart prioritization. I define and analyze KPIs to focus efforts and optimize the backlog, ensuring transparency and user feedback integration.',

      // Podcast
      'podcast-title': 'Featured Podcast',
      'podcast-episode-title': 'How AI is Revolutionising Product Management',
      'podcast-episode-desc1': 'In this episode, I discuss the changing roles of product owners and product managers. We highlight the significance of AI in automating tasks and enhancing data analysis in product management.',
      'podcast-episode-desc2': 'Additionally, we emphasize essential skills such as effective communication, adaptability, and autonomy.',
      'podcast-episode-desc3': 'Furthermore, we explore how AI affects daily operations and the future of product management, underscoring the importance of validating and measuring solutions.',
      'audio-status-label': 'Start',

      // Experience
      'experience-title': 'Professional Experience',
      'experience-button': 'Download Full CV',

      // Testimonials / Languages
      'testimonials-title': 'Testimonials',
      'languages-title': 'Languages',
      'language1-title': 'English',
      'language1-level': 'Intermediate',
      'language2-title': 'Spanish',
      'language2-level': 'Native',

      // Contact
      'contact-title': 'Get in Touch',
      'contact-name-label': 'Name',
      'contact-email-label': 'Email',
      'contact-message-label': 'Message',
      'contact-consent': 'I agree to receive communications...',
      'contact-submit': 'Send Message',
      'contact-info-title': 'Contact Information',
      'contact-social-title': 'Connect With Me',

      // Footer
      'footer-privacy': 'Privacy Policy',
      'footer-terms': 'Terms of Use',
      // 'footer-copyright' left as-is
    },
    es: {
      // Nav
      'nav-about': 'Sobre mí',
      'nav-projects': 'Proyectos',
      'nav-process': 'Proceso',
      'nav-experience': 'Experiencia',
      'nav-contact': 'Contacto',

      // Hero
      'hero-role': 'PRODUCT MANAGER DIGITAL',
      'hero-subtitle': 'DISEÑADORA UX',
      // 'hero-name' unchanged
      'hero-tagline': 'Impulso equipos para crear experiencias digitales significativas',
      'hero-button': 'Contáctame',

      // About
      'about-title': 'Sobre mí',
      'about-p1': 'Soy Product Manager y Líder de UX con más de 6 años de experiencia en desarrollo de productos digitales. Me enfoco en entender los desafíos del negocio y las necesidades de los usuarios para crear soluciones escalables y atractivas con fuerte énfasis en UX.',
      'about-p2': 'Con formación en diseño y gestión de producto, aporto una perspectiva integral a cada proyecto. Creo en la toma de decisiones basada en datos, el trabajo colaborativo y la mejora continua.',
      'about-p3': '¿Quién soy? Tengo excelentes habilidades interpersonales y un alto nivel de empatía. He fortalecido estas cualidades trabajando con personas de diversos orígenes y culturas, además de mis viajes.',
      'about-p4': 'Si buscas una Product Owner apasionada y creativa, que no tema asumir retos, no dudes en contactarme.',

      // Projects
      'projects-title': 'Proyectos Destacados',
      'projects-1-title': 'Reto UX - BBVA',
      'projects-1-highlight': 'Reduje el tiempo de investigación en 80%',
      'projects-1-desc': 'Lideré el rediseño UX de la app bancaria de BBVA. El objetivo fue mejorar la simulación de cambio de divisas para aumentar transacciones y convertirla en la opción digital preferida. Realicé investigación con ChatGPT y Alsoasked, aplicando IA para superar el reto.',
      'projects-2-title': 'Atracción de Talento – Universidad del Pacífico',
      'projects-2-highlight': 'Aumento del 40% en postulantes registrados',
      'projects-2-desc': 'Educación en crisis por COVID-19: ¿Cómo afectó la falta de infraestructura y conectividad al aprendizaje en zonas rurales? Rediseñamos el flujo de atracción de talento para reducir fricciones y aumentar postulantes calificados.',
      'projects-3-title': 'Retorno a Clases - Tecnología de Identificación Biométrica',
      'projects-3-highlight': 'Lideré la implementación de funcionalidades clave',
      'projects-3-desc': 'Durante la pandemia, el sector educativo requirió una rápida adaptación. Coordiné la implementación de funciones clave para educación remota e híbrida, mejorando el compromiso y la continuidad estudiantil.',
      'projects-4-title': 'App UPexperience - Universidad del Pacífico',
      'projects-4-highlight': 'Más de 20,000 usuarios activos en 4 países de LATAM',
      'projects-4-desc': 'Lideré el desarrollo de una app móvil integral que mejoró la experiencia estudiantil en la Universidad del Pacífico. Integró recursos académicos, servicios del campus y comunidad, logrando 85% de adopción.',

      // Process
      'process-title': 'Cómo Trabajo',
      'process-1-title': 'Gestión de Stakeholders',
      'process-1-desc': 'Facilito la colaboración continua con stakeholders para alinear objetivos del proyecto con necesidades de usuarios, integrando estrategia de negocio, diseño UX, implementación, gestión de producto y comunicación clara.',
      'process-2-title': 'Investigación UX',
      'process-2-desc': 'Realizo investigación de usuarios para comprender comportamientos, necesidades y motivaciones, usando entrevistas, encuestas y pruebas de usabilidad para informar decisiones de producto.',
      'process-3-title': 'Definición de Producto',
      'process-3-desc': 'Defino la visión y objetivos del producto junto con el equipo y stakeholders, asegurando que el roadmap se alinee a la estrategia y valores del negocio durante todo el ciclo de vida.',
      'process-4-title': 'Diseño UX',
      'process-4-desc': 'Creo experiencias intuitivas y atractivas mediante wireframes, prototipos y diseño iterativo, enfocándome en usabilidad, accesibilidad y coherencia visual.',
      'process-5-title': 'Backlog de Producto',
      'process-5-desc': 'La evolución continua del producto requiere priorización inteligente. Defino y analizo KPIs para enfocar esfuerzos y optimizar el backlog, asegurando transparencia e integración de feedback.',

      // Podcast
      'podcast-title': 'Podcast Destacado',
      'podcast-episode-title': 'Cómo la IA está transformando el Product Management',
      'podcast-episode-desc1': 'En este episodio hablo sobre la evolución de los roles de product owner y product manager, y la importancia de la IA para automatizar tareas y potenciar el análisis de datos en la gestión de producto.',
      'podcast-episode-desc2': 'Además, resaltamos habilidades esenciales como la comunicación efectiva, la adaptabilidad y la autonomía.',
      'podcast-episode-desc3': 'También exploramos cómo la IA impacta las operaciones diarias y el futuro del product management, subrayando la importancia de validar y medir las soluciones.',
      'audio-status-label': 'Iniciar',

      // Experience
      'experience-title': 'Experiencia Profesional',
      'experience-button': 'Descargar CV Completo',

      // Testimonials / Languages
      'testimonials-title': 'Testimonios',
      'languages-title': 'Idiomas',
      'language1-title': 'Inglés',
      'language1-level': 'Intermedio',
      'language2-title': 'Español',
      'language2-level': 'Nativo',

      // Contact
      'contact-title': 'Contacto',
      'contact-name-label': 'Nombre',
      'contact-email-label': 'Correo',
      'contact-message-label': 'Mensaje',
      'contact-consent': 'Acepto recibir comunicaciones...',
      'contact-submit': 'Enviar Mensaje',
      'contact-info-title': 'Información de Contacto',
      'contact-social-title': 'Conecta Conmigo',

      // Footer
      'footer-privacy': 'Política de Privacidad',
      'footer-terms': 'Términos de Uso',
    }
  };

  function setText(id, value) {
    const el = document.getElementById(id);
    if (!el) return;
    // Use textContent to avoid injecting HTML unexpectedly
    el.textContent = value;
  }

  function applyTranslations(lang) {
    const dict = i18n[lang] || i18n[DEFAULT_LANG];
    Object.keys(dict).forEach((id) => setText(id, dict[id]));

    // Update html lang attribute
    document.documentElement.setAttribute('lang', lang);

    // Update language triggers (flag + code) across all switchers
    const flag = lang === 'es' ? 'https://flagcdn.com/es.svg' : 'https://flagcdn.com/gb.svg';
    const code = lang.toUpperCase();
    document.querySelectorAll('.language-switch .current-lang-flag').forEach(img => {
      img.setAttribute('src', flag);
      img.setAttribute('alt', lang === 'es' ? 'Español' : 'English');
    });
    document.querySelectorAll('.language-switch .current-lang-code').forEach(span => {
      span.textContent = code;
    });

    // Update project links if data-es-url is present
    document.querySelectorAll('a.project-link').forEach(a => {
      if (!a.dataset.enUrl) {
        a.dataset.enUrl = a.getAttribute('href') || '';
      }
      const esUrl = a.dataset.esUrl;
      if (lang === 'es' && esUrl) {
        a.setAttribute('href', esUrl);
      } else if (a.dataset.enUrl) {
        a.setAttribute('href', a.dataset.enUrl);
      }
    });
  }

  function setLanguage(lang) {
    const value = ['en', 'es'].includes(lang) ? lang : DEFAULT_LANG;
    localStorage.setItem('lang', value);
    applyTranslations(value);
  }

  function initLanguage() {
    const saved = localStorage.getItem('lang');
    const browser = (navigator.language || navigator.userLanguage || 'en').slice(0, 2).toLowerCase();
    const initial = saved || (['en', 'es'].includes(browser) ? browser : DEFAULT_LANG);
    applyTranslations(initial);

    // Bind click handlers for language menu items
    document.querySelectorAll('.language-options [data-lang]').forEach((item) => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const lang = item.getAttribute('data-lang');
        setLanguage(lang);
        // Close all menus after selection
        document.querySelectorAll('.language-options').forEach(m => m.classList.add('hidden'));
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguage);
  } else {
    initLanguage();
  }
})();
