export type Locale = "fr" | "en";

export type NavItem = {
  label: string;
  href: string;
};

export type Cta = {
  label: string;
  href: string;
};

export type Stat = {
  label: string;
  value: string;
  note: string;
};

export type TimelineItem = {
  year: string;
  title: string;
  organization: string;
  description: string;
};

export type Project = {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  image?: string;
  imageFit?: "cover" | "contain";
  explain?: {
    intro: string;
    points: string[];
    outro: string;
    images?: string[];
  };
};

export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "dribbble" | "twitter" | "mail";
};

export type PhotoFrame = {
  initials: string;
  alt: string;
  caption: string;
  src?: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  status: string;
  badges: string[];
  primaryCta: Cta;
  secondaryCta: Cta;
  photo: PhotoFrame;
  stats: Stat[];
};

export type AboutContent = {
  eyebrow: string;
  title: string;
  description: string;
  statsLabel: string;
  timelineLabel: string;
  stats: Stat[];
  timeline: TimelineItem[];
};

export type ProjectsContent = {
  eyebrow: string;
  title: string;
  description: string;
  allLabel: string;
};

export type SkillsContent = {
  eyebrow: string;
  title: string;
  description: string;
};

export type ContactContent = {
  eyebrow: string;
  title: string;
  description: string;
  form: {
    name: string;
    email: string;
    subject: string;
    message: string;
    button: string;
    pending: string;
    success: string;
    error: string;
    helper: string;
  };
  emailLabel: string;
  locationLabel: string;
  availabilityLabel: string;
  socialsLabel: string;
};

export type FooterContent = {
  note: string;
  whatsappLabel: string;
  whatsappCta: string;
  whatsappMessage: string;
};

export type LocaleContent = {
  role: string;
  tagline: string;
  availability: string;
  nav: NavItem[];
  hero: HeroContent;
  about: AboutContent;
  projectsSection: ProjectsContent;
  projects: Project[];
  skillsSection: SkillsContent;
  skills: SkillGroup[];
  contact: ContactContent;
  footer: FooterContent;
};

export type Identity = {
  name: string;
  role: string;
  tagline: string;
  email: string;
  whatsappNumber: string;
  location: string;
  availability: string;
};

export type PortfolioData = {
  identity: Omit<Identity, "role" | "tagline" | "availability">;
  locales: Record<Locale, LocaleContent>;
  socials: SocialLink[];
};

export const portfolioData: PortfolioData = {
  identity: {
    name: "Baliki Essohanam",
    email: "jeanessoy@gmail.com",
    whatsappNumber: "22891450538",
    location: "Lomé, Togo",
  },
  locales: {
    fr: {
      role: "Développeur Full Stack",
      tagline:
        "Développeur web & mobile : je transforme les idées en applications robustes avec Laravel, Flutter, Spring Boot et Next.js, de l'idée jusqu'au déploiement.",
      availability: "Ouvert aux stages, projets freelance et collaborations",
      nav: [
        { label: "Accueil", href: "#home" },
        { label: "À propos", href: "#about" },
        { label: "Réalisations", href: "#projects" },
        { label: "Compétences", href: "#skills" },
        { label: "Contact", href: "#contact" },
      ],
      hero: {
        eyebrow: "Développeur Full Stack",
        title: "Des idées aux applications web et mobiles modernes et performantes.",
        highlight: "applications web et mobiles",
        description:
          "Diplômé de l'IAI-Togo, je conçois des sites web et des applications mobiles avec Laravel, Flutter, Spring Boot et Next.js, en mettant l'accent sur la qualité, la robustesse et l'expérience utilisateur.",
        status: "Disponible pour de nouveaux projets",
        badges: ["Laravel", "Spring Boot", "Flutter", "Next.js"],
        primaryCta: {
          label: "Me contacter",
          href: "#contact",
        },
        secondaryCta: {
          label: "Voir mes projets",
          href: "#projects",
        },
        photo: {
          initials: "BE",
          alt: "Photo de Baliki Essohanam, développeur full stack",
          caption: "Baliki Essohanam, développeur full stack basé à Lomé.",
          src: "/profile.jpeg",
        },
        stats: [
          { label: "Années d'études", value: "3", note: "en informatique à IAI-Togo" },
          { label: "Projets réalisés", value: "6+", note: "sites, apps web et mobiles" },
          { label: "Technos maîtrisées", value: "6+", note: "Laravel, Flutter, Next.js, SQL" },
        ],
      },
      about: {
        eyebrow: "À propos",
        title: "Diplômé en informatique, passionné par le développement web & mobile",
        description:
          "Diplômé de l'IAI-Togo, je développe des projets concrets avec rigueur et méthode. Mon objectif : transformer chaque idée en application web ou mobile utile, bien conçue, sécurisée et performante.",
        statsLabel: "Indicateurs",
        timelineLabel: "Parcours",
        stats: [
          { label: "Université", value: "IAI-Togo", note: "Institut Africain d'Informatique" },
          { label: "Projets GitHub", value: "6+", note: "disponibles sur GitHub" },
          { label: "Disponibilité", value: "Rapide", note: "stage, freelance, collaborations" },
        ],
        timeline: [
          {
            year: "2026",
            title: "Diplômé en Informatique",
            organization: "IAI-Togo",
            description:
              "Titulaire d'une licence en informatique, avec une solide expérience en architectures modernes et projets d'envergure.",
          },
          {
            year: "2024 - 2025",
            title: "L2 Informatique",
            organization: "IAI-Togo",
            description:
              "Développement web, bases de données, algorithmique et programmation orientée objet.",
          },
          {
            year: "2023 - 2024",
            title: "L1 Informatique",
            organization: "IAI-Togo",
            description:
              "Fondamentaux de l'informatique, algorithmique et premiers projets de programmation.",
          },
        ],
      },
      projectsSection: {
        eyebrow: "Réalisations",
        title: "Projets et expériences",
          description:
            "Applications web et mobiles développées avec Laravel, Flutter, Inertia, PostgreSQL et Next.js.",
        allLabel: "Tous",
      },
      projects: [
        {
          title: "Repéto Mobile",
          category: "Mobile",
          description:
            "Projet mobile qui met en relation des parents et des répétiteurs grâce à un algorithme intelligent de mise en relation, avec planification des séances et une passerelle de paiement des séances.",
          technologies: ["Dart", "Flutter", "Firebase Auth", "Laravel", "Sanctum"],
          githubUrl: "https://github.com/essoygeo/repeto_mobile-master",
          image: "/repetomobile/repeto-1.jpeg",
          imageFit: "cover",
          explain: {
            images: [
              "/repetomobile/repeto-1.jpeg",
              "/repetomobile/repeto-2.jpeg",
              "/repetomobile/repeto-3.jpeg",
              "/repetomobile/WhatsApp Image 2026-07-19 at 22.52.27.jpeg",
              "/repetomobile/WhatsApp Image 2026-07-19 at 22.59.15.jpeg",
              "/repetomobile/WhatsApp Image 2026-07-20 at 00.26.53.jpeg",
            ],
            intro:
              "Repéto Mobile, c'est une application mobile qui met en relation les parents et les répétiteurs. Regarde, je t'explique sur le tableau !",
            points: [
              "C'est une app mobile de mise en relation entre parents et répétiteurs.",
              "Elle permet aux parents de trouver des répétiteurs de qualité et vérifiés.",
              "Un algorithme multicritère fait correspondre le profil du répétiteur aux besoins de l'enfant.",
              "Côté technique : Flutter & Dart pour le mobile, Laravel avec Sanctum pour l'API sécurisée.",
            ],
            outro: "Voilà ! Une belle plateforme pour faciliter le soutien scolaire. 👏",
          },
        },
        {
          title: "GestionDemandes",
          category: "ERP",
          description:
            "ERP conçu pour une société locale afin de gérer les demandes de ressources matérielles et logicielles.",
          technologies: ["Laravel", "PHP", "MySQL"],
          githubUrl: "https://github.com/essoygeo/GestionDemandes",
          image: "/gestionDemande/02-tableau-de-bord.png",
          imageFit: "cover",
          explain: {
            images: [
              "/gestionDemande/01-login.png",
              "/gestionDemande/02-tableau-de-bord.png",
              "/gestionDemande/03-liste-demandes.png",
              "/gestionDemande/04-detail-demande.png",
              "/gestionDemande/05-liste-utilisateurs.png",
            ],
            intro:
              "GestionDemandes, c'est un ERP interne pour une société. Je t'explique ce qu'il fait !",
            points: [
              "Un ERP conçu pour une société locale afin de numériser et centraliser les demandes internes.",
              "Il gère les demandes de ressources matérielles et logicielles (matériel, licences, accès...).",
              "Chaque demande suit un parcours : création, validation, suivi du statut.",
              "Développé avec Laravel, PHP et MySQL, avec une interface web classique en Blade, JavaScript et Bootstrap.",
            ],
            outro: "Un vrai outil de productivité pour l'entreprise. 🚀",
          },
        },
        {
          title: "Univers RH",
          category: "RH",
          description:
            "Plateforme RH multi-entreprise développée avec Laravel, Inertia et PostgreSQL. Elle couvre tout le parcours : création d'offres d'emploi, intégration des employés et génération des fiches de paie.",
          technologies: ["Laravel", "Inertia.js", "PostgreSQL", "PHP"],
          image: "/universRh/05-dashboard.png",
          imageFit: "cover",
          explain: {
            images: [
              "/universRh/01-login.png",
              "/universRh/02-carrieres-ramco.png",
              "/universRh/04-carrieres-logistique-alpha.png",
              "/universRh/05-dashboard.png",
            ],
            intro:
              "Univers RH, c'est une plateforme RH multi-entreprise. Laisse-moi te montrer tout le parcours !",
            points: [
              "Une application multi-entreprise : chaque structure gère ses utilisateurs et ses données.",
              "Le parcours commence par la création d'une offre d'emploi et le suivi des candidatures.",
              "Une fois le candidat retenu, on passe à son intégration : dossier employé et affectation.",
              "La plateforme génère ensuite les fiches de paie à partir des données de l'employé.",
              "Côté technique : Laravel et Inertia pour l'application, PostgreSQL pour les données.",
            ],
            outro: "Un cycle RH complet, de l'offre d'emploi jusqu'à la fiche de paie ! 🚀",
          },
        },
      ],
      skillsSection: {
        eyebrow: "Expertises",
        title: "Mes compétences techniques",
        description:
          "Un aperçu des technologies et des outils que j'utilise pour concevoir et livrer des projets web et mobiles.",
      },
      skills: [
        {
          title: "Backend & Données",
          description: "Services web, API, bases de données et BaaS.",
          items: ["Laravel", "Filament", "Python", "Spring Boot", "MySQL", "PostgreSQL"],
        },
        {
          title: "Frontend & Mobile",
          description: "Interfaces web réactives et applications mobiles.",
          items: ["HTML & CSS", "JavaScript", "Next.js", "Flutter", "Dart", "Tailwind CSS"],
        },
        {
          title: "Outils & Pratiques",
          description: "Méthodes de travail et outillage du développeur.",
          items: ["Git & GitHub", "VS Code", "Linux", "Figma", "Agile / Scrum", "Déploiement"],
        },
      ],
      contact: {
        eyebrow: "Contact",
        title: "Travaillons ensemble",
        description:
          "Une idée de projet, une opportunité de stage ou une collaboration ? Écrivez-moi, je réponds rapidement.",
        form: {
          name: "Nom",
          email: "Email",
          subject: "Sujet",
          message: "Décrivez votre projet",
          button: "Envoyer",
          pending: "Envoi...",
          success: "Message envoyé avec succès. Je vous répondrai rapidement.",
          error: "Une erreur est survenue. Réessayez.",
          helper: "Vous pouvez aussi m'écrire directement sur WhatsApp ou LinkedIn.",
        },
        emailLabel: "Email",
        locationLabel: "Localisation",
        availabilityLabel: "Disponibilité",
        socialsLabel: "Réseaux",
      },
      footer: {
        note: "Portfolio de Baliki Essohanam — Développeur Full Stack.",
        whatsappLabel: "WhatsApp",
        whatsappCta: "Écrire sur WhatsApp",
        whatsappMessage:
          "Bonjour Baliki, je viens de voir ton portfolio et j'aimerais échanger avec toi.",
      },
    },
    en: {
      role: "Full Stack Developer",
      tagline:
        "Web & mobile developer: I turn ideas into robust applications with Laravel, Flutter, Spring Boot and Next.js, from the first draft to deployment.",
      availability: "Open to internships, freelance projects and collaborations",
      nav: [
        { label: "Home", href: "#home" },
        { label: "About", href: "#about" },
        { label: "Work", href: "#projects" },
        { label: "Skills", href: "#skills" },
        { label: "Contact", href: "#contact" },
      ],
      hero: {
        eyebrow: "Full Stack Developer",
        title: "Turning ideas into modern, high-performance web and mobile applications.",
        highlight: "web and mobile applications",
        description:
          "Graduate of IAI-Togo, I build websites and mobile apps with Laravel, Flutter, Spring Boot and Next.js, with a strong focus on quality and user experience.",
        status: "Available for new projects",
        badges: ["Laravel", "Spring Boot", "Flutter", "Next.js"],
        primaryCta: {
          label: "Contact me",
          href: "#contact",
        },
        secondaryCta: {
          label: "View my work",
          href: "#projects",
        },
        photo: {
          initials: "BE",
          alt: "Photo of Baliki Essohanam, full stack developer",
          caption: "Baliki Essohanam, full stack developer based in Lomé.",
          src: "/profile.jpeg",
        },
        stats: [
          { label: "Years of study", value: "3", note: "in computer science at IAI-Togo" },
          { label: "Projects built", value: "6+", note: "websites, web and mobile apps" },
          { label: "Techs mastered", value: "6+", note: "Laravel, Flutter, Next.js, SQL" },
        ],
      },
      about: {
        eyebrow: "About",
        title: "Computer science graduate, passionate about web & mobile development",
        description:
          "Graduate of IAI-Togo, I build hands-on projects with rigor and method. My goal: turn every idea into a useful, well-designed, secure and performant web or mobile app.",
        statsLabel: "Highlights",
        timelineLabel: "Timeline",
        stats: [
          { label: "University", value: "IAI-Togo", note: "African Institute of Computer Science" },
          { label: "GitHub projects", value: "6+", note: "available on GitHub" },
          { label: "Availability", value: "Fast", note: "internship, freelance, collaborations" },
        ],
        timeline: [
          {
            year: "2026",
            title: "Graduate — Computer Science (L3)",
            organization: "IAI-Togo",
            description:
              "Graduated with a degree in computer science, with experience in modern architectures and larger-scale projects.",
          },
          {
            year: "2024 - 2025",
            title: "2nd year (L2) Computer Science",
            organization: "IAI-Togo",
            description:
              "Web development, databases, algorithms and object-oriented programming.",
          },
          {
            year: "2023 - 2024",
            title: "1st year (L1) Computer Science",
            organization: "IAI-Togo",
            description:
              "Fundamentals of computer science, algorithms and first programming projects.",
          },
        ],
      },
      projectsSection: {
        eyebrow: "Work",
        title: "Projects & experience",
          description:
            "Web and mobile applications built with Laravel, Flutter, Inertia, PostgreSQL and Next.js.",
        allLabel: "All",
      },
      projects: [
        {
          title: "Repéto Mobile",
          category: "Mobile",
          description:
            "A mobile project connecting parents with tutors through a smart matching algorithm, with session scheduling and a payment gateway for sessions.",
          technologies: ["Dart", "Flutter", "Firebase Auth", "Laravel", "Sanctum"],
          githubUrl: "https://github.com/essoygeo/repeto_mobile-master",
          image: "/repetomobile/repeto-1.jpeg",
          imageFit: "cover",
          explain: {
            images: [
              "/repetomobile/repeto-1.jpeg",
              "/repetomobile/repeto-2.jpeg",
              "/repetomobile/repeto-3.jpeg",
              "/repetomobile/WhatsApp Image 2026-07-19 at 22.52.27.jpeg",
              "/repetomobile/WhatsApp Image 2026-07-19 at 22.59.15.jpeg",
              "/repetomobile/WhatsApp Image 2026-07-20 at 00.26.53.jpeg",
            ],
            intro:
              "Repéto Mobile is a mobile app that connects parents with tutors. Look, let me explain it on the board!",
            points: [
              "It's a mobile app for connecting parents and tutors.",
              "It lets parents find quality, verified tutors.",
              "A multi-criteria algorithm matches the tutor's profile to the child's needs.",
              "Tech side: Flutter & Dart for mobile, Laravel with Sanctum for the secure API.",
            ],
            outro: "There you go! A great platform to make tutoring easier. 👏",
          },
        },
        {
          title: "GestionDemandes",
          category: "ERP",
          description:
            "ERP built for a local company to manage requests for material and software resources.",
          technologies: ["Laravel", "PHP", "MySQL"],
          githubUrl: "https://github.com/essoygeo/GestionDemandes",
          image: "/gestionDemande/02-tableau-de-bord.png",
          imageFit: "cover",
          explain: {
            images: [
              "/gestionDemande/01-login.png",
              "/gestionDemande/02-tableau-de-bord.png",
              "/gestionDemande/03-liste-demandes.png",
              "/gestionDemande/04-detail-demande.png",
              "/gestionDemande/05-liste-utilisateurs.png",
            ],
            intro:
              "GestionDemandes is an internal ERP for a company. Let me tell you what it does!",
            points: [
              "An ERP built for a local company to digitize and centralize internal requests.",
              "It manages requests for material and software resources (hardware, licenses, access...).",
              "Each request follows a workflow: creation, validation, status tracking.",
              "Built with Laravel, PHP and MySQL, with a classic web interface in Blade, JavaScript and Bootstrap.",
            ],
            outro: "A real productivity tool for the company. 🚀",
          },
        },
        {
          title: "Univers RH",
          category: "HR",
          description:
            "Multi-company HR platform built with Laravel, Inertia and PostgreSQL. It covers the whole workflow: job offer creation, employee onboarding and payslip generation.",
          technologies: ["Laravel", "Inertia.js", "PostgreSQL", "PHP"],
          image: "/universRh/05-dashboard.png",
          imageFit: "cover",
          explain: {
            images: [
              "/universRh/01-login.png",
              "/universRh/02-carrieres-ramco.png",
              "/universRh/04-carrieres-logistique-alpha.png",
              "/universRh/05-dashboard.png",
            ],
            intro:
              "Univers RH is a multi-company HR platform. Let me walk you through the whole workflow!",
            points: [
              "A multi-company app: each organization manages its own users and data.",
              "The workflow starts with creating a job offer and tracking applications.",
              "Once a candidate is hired, onboarding takes over: employee record and assignment.",
              "The platform then generates payslips from the employee's data.",
              "Tech side: Laravel and Inertia for the app, PostgreSQL for the data.",
            ],
            outro: "A complete HR cycle, from the job offer to the payslip! 🚀",
          },
        },
      ],
      skillsSection: {
        eyebrow: "Skills",
        title: "My technical skills",
        description:
          "An overview of the technologies and tools I use to design and deliver web and mobile projects.",
      },
      skills: [
        {
          title: "Backend & Data",
          description: "Web services, APIs, databases and BaaS.",
          items: ["Laravel", "Filament", "Python", "Spring Boot", "MySQL", "PostgreSQL"],
        },
        {
          title: "Frontend & Mobile",
          description: "Responsive web interfaces and mobile applications.",
          items: ["HTML & CSS", "JavaScript", "Next.js", "Flutter", "Dart", "Tailwind CSS"],
        },
        {
          title: "Tools & Practices",
          description: "Developer workflow and tooling.",
          items: ["Git & GitHub", "VS Code", "Linux", "Figma", "Agile / Scrum", "Deployment"],
        },
      ],
      contact: {
        eyebrow: "Contact",
        title: "Let's work together",
        description:
          "A project idea, an internship opportunity or a collaboration? Write to me, I reply fast.",
        form: {
          name: "Name",
          email: "Email",
          subject: "Subject",
          message: "Describe your project",
          button: "Send",
          pending: "Sending...",
          success: "Message sent successfully. I'll get back to you soon.",
          error: "Something went wrong. Try again.",
          helper: "You can also reach me directly on WhatsApp or LinkedIn.",
        },
        emailLabel: "Email",
        locationLabel: "Location",
        availabilityLabel: "Availability",
        socialsLabel: "Socials",
      },
      footer: {
        note: "Portfolio of Baliki Essohanam — Full Stack Developer.",
        whatsappLabel: "WhatsApp",
        whatsappCta: "Message on WhatsApp",
        whatsappMessage: "Hi Baliki, I saw your portfolio and would like to talk with you.",
      },
    },
  },
  socials: [
    { label: "GitHub", href: "https://github.com/essoygeo", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jean-baliki-574197292/", icon: "linkedin" },
    { label: "Email", href: "mailto:jeanessoy@gmail.com", icon: "mail" },
  ],
};
