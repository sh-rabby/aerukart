export const workFiltersData = {
  en: {
    pageTitle: 'Aeruk | Work',
    eyebrow: 'My work',
    heading: 'A selection',
    headingEm: 'of my work.',
    subtitle: 'A selection of UX/UI, visual identity and web design projects.',
    totalLabel: '14 projects',
    filterAria: 'Filter projects by discipline',
    allLabel: 'All',
    shownSingular: '1 project shown',
    shownPlural: '{count} projects shown',
    emptyMessage: 'No projects match this filter yet.',
    hoverAction: 'View',
  },
  fr: {
    pageTitle: 'Aeruk | Projets',
    eyebrow: 'Mes projets',
    heading: 'Une sélection',
    headingEm: 'de mes projets.',
    subtitle: 'Une sélection de projets en UX/UI, identité visuelle et web design.',
    totalLabel: '14 projets',
    filterAria: 'Filtrer les projets par tag',
    allLabel: 'Tous',
    shownSingular: '1 projet affiché',
    shownPlural: '{count} projets affichés',
    emptyMessage: 'Aucun projet ne correspond à ce filtre.',
    hoverAction: 'Voir',
  },
}

export const toolMeta = {
  figma: { name: 'Figma', icon: '/assets/tools/figma.svg' },
  illustrator: { name: 'Adobe Illustrator', icon: '/assets/tools/adobeillustrator.svg' },
  photoshop: { name: 'Adobe Photoshop', icon: '/assets/tools/adobephotoshop.svg' },
  aftereffects: { name: 'Adobe After Effects', icon: '/assets/tools/adobeaftereffects.svg' },
  blender: { name: 'Blender', icon: '/assets/tools/blender.svg' },
  wordpress: { name: 'WordPress', icon: '/assets/tools/wordpress.svg' },
  elementor: { name: 'Elementor', icon: '/assets/tools/elementor.svg' },
  html5: { name: 'HTML5', icon: '/assets/tools/html5.svg' },
  css3: { name: 'CSS3', icon: '/assets/tools/css3.svg' },
  javascript: { name: 'JavaScript', icon: '/assets/tools/javascript.svg' },
}

export const caseStudyUi = {
  en: {
    backToWork: 'Back to work',
    clientLabel: 'Client:',
    toolsHeading: 'Tools used',
    paletteHeading: 'Colour palette',
    paletteSelectAria: 'Show colour {name}',
    visitExternal: 'View live project',
    openFigma: 'Explore the prototype',
    nextProject: 'Next project',
    play: 'Play',
    pause: 'Pause',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
  },
  fr: {
    backToWork: 'Retour aux projets',
    clientLabel: 'Client :',
    toolsHeading: 'Outils utilisés',
    paletteHeading: 'Palette de couleurs',
    paletteSelectAria: 'Afficher la couleur {name}',
    visitExternal: 'Voir le projet',
    openFigma: 'Explorer le prototype',
    nextProject: 'Projet suivant',
    play: 'Lire',
    pause: 'Mettre en pause',
    soundOn: 'Son activé',
    soundOff: 'Son désactivé',
  },
}

export const projectsData = [
  {
    slug: 'bandy',
    title: 'Bandy',
    year: '2024',
    featuredOnHome: true,
    featuredLayout: true,
    homeAlign: 'right',
    cardFormat: 'landscape',
    aspectRatio: '16 / 9',
    tags: ['3D Design', 'Art Direction', 'Motion Design', 'UX/UI Design'],
    tagsFr: ['3D Design', 'Direction Artistique', 'Motion Design', 'UX/UI Design'],
    thumbnail: {
      type: 'video',
      poster: 'https://media.aerukart.com/BANDY%20HERO.webm-project.webp',
      srcDesktop:
        'https://media.aerukart.com/video-330766f556a74cbc90f24904b964388a-822db6be74e092c0f275fdea-webVideo.mp4',
      srcMobile:
        'https://media.aerukart.com/video-330766f556a74cbc90f24904b964388a-a85f113b5ed957e771d89cec-mobileVideo.mp4',
      objectPosition: '50% top',
      alt: 'Bandy animated brand presentation',
    },
    typeLabel: { en: 'App concept · Figma prototype', fr: 'Concept d’application · Prototype Figma' },
    subtitle: {
      en: 'An app concept designed to simplify shared living, from household tasks to group expenses.',
      fr: 'Un concept d’application pensé pour simplifier la colocation, des tâches ménagères aux dépenses partagées.',
    },
    externalUrl:
      'https://www.figma.com/proto/z1lp2LBQuDflsVcxNROn73/Bandy?page-id=52%3A7&node-id=52-37&scaling=scale-down&content-scaling=fixed&starting-point-node-id=303%3A1220',
    externalKind: 'figma',
    tools: ['figma', 'illustrator', 'aftereffects', 'blender'],
    palette: [
      {
        name: { en: 'Primary colour', fr: 'Couleur principale' },
        hex: '#0A121F',
        rgb: '10 / 18 / 31',
        cmyk: '68% / 42% / 0% / 88%',
        textColor: '#FFFFFF',
      },
      {
        name: { en: 'Secondary colour', fr: 'Couleur secondaire' },
        hex: '#049DD9',
        rgb: '4 / 157 / 217',
        cmyk: '98% / 28% / 0% / 15%',
        textColor: '#000000',
      },
    ],
    cover: {
      type: 'video',
      aspectRatio: '16 / 9',
      poster: 'https://media.aerukart.com/BANDY%20HERO.webm-project.webp',
      srcDesktop:
        'https://media.aerukart.com/video-330766f556a74cbc90f24904b964388a-822db6be74e092c0f275fdea-webVideo.mp4',
      srcMobile:
        'https://media.aerukart.com/video-330766f556a74cbc90f24904b964388a-a85f113b5ed957e771d89cec-mobileVideo.mp4',
      alt: 'Bandy hero video',
    },
    blocks: [
      {
        kind: 'story',
        eyebrow: { en: 'THE PROJECT / ART DIRECTION', fr: 'LE PROJET / DIRECTION ARTISTIQUE' },
        heading: { en: 'Making shared living', fr: 'Simplifier la vie' },
        headingEm: { en: 'easier.', fr: 'en colocation.' },
        paragraphs: {
          en: [
            "Bandy started with a simple idea: making everyday life with roommates easier to organise. Inspired by Tricount's collaborative task management system, I wanted to create a more personal experience where flatmates could manage household chores, split expenses and organise their daily lives in one place.\n\nI designed the entire visual identity, from the logo and typography to the mobile interface and concept payment card. The name comes from \"band\", representing a group of people brought together.",
          ],
          fr: [
            "Bandy part d’une idée simple : faciliter le quotidien en colocation. Inspiré par la gestion collaborative de Tricount, j’ai voulu imaginer une expérience plus personnelle pour répartir les tâches ménagères, suivre les dépenses et organiser la vie commune au même endroit.\n\nJ’ai conçu toute l’identité visuelle, du logotype et de la typographie jusqu’à l’interface mobile et la carte de paiement concept. Le nom vient de « band », pour désigner un groupe uni.",
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/BANDY%20LOGO%20ZONE-hq-web-v1-e6d9a595-retina.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            alt: 'Bandy logotype construction and clear space',
          },
        ],
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/BANDY%20LOGO%20PICTO%20ZONE-hq-web-v1-401d8880-retina.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '1 / 6',
            alt: 'Bandy icon clear space',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/BANDY%20FONT-hq-web-v1-24d568c0-large.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '7 / -1',
            staggered: true,
            alt: 'Bandy typography system',
          },
        ],
      },
      { kind: 'palette' },
      {
        kind: 'story',
        eyebrow: { en: '3D / MOTION DESIGN', fr: '3D / MOTION DESIGN' },
        heading: { en: 'An identity', fr: 'Une identité' },
        headingEm: { en: 'in motion.', fr: 'en mouvement.' },
        paragraphs: {
          en: [
            'Movement extends Bandy’s identity, from the animated logotype to the concept payment card. The logo animation plays on the contrast between white and blue against a dark background. The 3D card translates those same elements into an object, presented through its form, materials and reflections.',
          ],
          fr: [
            'Le mouvement prolonge l’identité de Bandy, du logotype animé à la carte de paiement concept. L’animation du logo joue sur le contraste entre le blanc et le bleu sur fond sombre. La carte 3D transpose ces mêmes codes en volume, à travers sa forme, ses matières et ses reflets.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'pair',
        items: [
          {
            type: 'video',
            aspectRatio: '4 / 5',
            column: '1 / 6',
            poster: 'https://media.aerukart.com/BANDY%20HERO.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-330766f556a74cbc90f24904b964388a-822db6be74e092c0f275fdea-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-330766f556a74cbc90f24904b964388a-a85f113b5ed957e771d89cec-mobileVideo.mp4',
            alt: 'Bandy logo animation',
          },
          {
            type: 'video',
            aspectRatio: '1 / 1',
            column: '7 / -1',
            staggered: true,
            poster: 'https://media.aerukart.com/BANDY%20CARD-web.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-ff1d945a1c6349c79e7851bfedf92257-eb654f15ad81d8dddef865e0-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-ff1d945a1c6349c79e7851bfedf92257-5a12f96ffdf62652f0c75717-mobileVideo.mp4',
            alt: 'Bandy 3D payment card animation',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'MOCKUPS / SCREENS', fr: 'MAQUETTES / ÉCRANS' },
        heading: { en: 'Getting organised,', fr: 'S’organiser,' },
        headingEm: { en: 'together.', fr: 'ensemble.' },
        paragraphs: {
          en: [
            "The interface was designed around the everyday needs of shared living, bringing tasks, group management and shared expenses into a single experience.\n\nBut one of the biggest challenges was actually the Figma prototype itself. At the time, AI tools weren't capable of generating this kind of interactive experience. Every screen, transition and interaction was therefore built entirely by hand. I spent a considerable amount of time pushing Figma's prototyping capabilities as far as I could, experimenting with navigation, animations and user flows to create an experience that felt as close as possible to a real application.\n\nAlthough the prototype also explores other collaborative uses, such as organising a group trip, the original idea was always centred around making life in a shared apartment easier.",
          ],
          fr: [
            'L’interface a été pensée autour des usages quotidiens de la colocation, en réunissant tâches, gestion de groupe et dépenses partagées au sein d’une même expérience.\n\nL’un des principaux défis concernait le prototype Figma lui-même : chaque écran, transition et interaction a été construit manuellement afin de restituer des parcours proches d’une véritable application.\n\nMême si le prototype explore d’autres usages collaboratifs comme l’organisation d’un voyage en groupe, l’idée d’origine reste centrée sur la vie en colocation.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/02-hq-web-v1-9783d762-retina.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            alt: 'Bandy mobile screens overview',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/BANDY%20SCREENS-hq-web-v1-c56bbe6f-retina.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            alt: 'Bandy screen system',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/BANDY%20ORGA%20FIGMA-hq-web-v1-a3b99ba6-retina.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '1 / 6',
            alt: 'Bandy Figma prototype architecture',
          },
          {
            type: 'video',
            aspectRatio: '4 / 5',
            column: '7 / -1',
            staggered: true,
            poster: 'https://media.aerukart.com/BANDY%20SCREEN%20MOCKUP-web.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-55b339a06ea24aae95f15e08113bc69d-ca44f2b0d80aaf0f9f61ae3d-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-55b339a06ea24aae95f15e08113bc69d-cd48f24d5806ccd6a4ecf727-mobileVideo.mp4',
            alt: 'Bandy interactive prototype walkthrough',
          },
        ],
      },
    ],
    nextSlug: 'junita',
  },

  {
    slug: 'annais-paris',
    title: 'Annaïs Paris',
    year: '2026',
    featuredOnHome: true,
    featuredLayout: false,
    cardFormat: 'square',
    aspectRatio: '1 / 1',
    tags: ['UX/UI Design'],
    tagsFr: ['UX/UI Design'],
    thumbnail: {
      type: 'image',
      src: 'https://media.aerukart.com/annais-paris-vignette-0b7bfdcf164c-1600x1600.webp?cors=1',
      alt: 'Annaïs Paris mobile product design mockup',
    },
    typeLabel: { en: 'E-commerce redesign · Figma design', fr: 'Refonte e-commerce · Design Figma' },
    client: 'Annaïs Paris',
    subtitle: {
      en: 'Homepage and product page redesign for a skincare brand.',
      fr: 'Refonte de la page d’accueil et des fiches produit pour une marque de soins.',
    },
    tools: ['figma'],
    palette: [],
    cover: {
      type: 'image',
      aspectRatio: '16 / 9',
      src: 'https://media.aerukart.com/annais-paris-couverture-e87a9da0bdb0-2560x1440.webp?cors=1',
      alt: 'Annaïs Paris cover visual',
    },
    blocks: [
      {
        kind: 'story',
        eyebrow: { en: 'CONTEXT / ANNAÏS PARIS', fr: 'CONTEXTE / ANNAÏS PARIS' },
        heading: { en: 'Redesigning', fr: 'Repenser la boutique' },
        headingEm: { en: 'the skincare shop.', fr: 'de soins.' },
        paragraphs: {
          en: [
            'Through PHOQ.tv, I worked on the redesign of the Annaïs Paris website. My role was to design the homepage and product pages in Figma, for desktop and mobile. I reorganised the content around the skincare range, routines and skin diagnostic, with product benefits and usage information brought together on each product page.',
          ],
          fr: [
            'Via PHOQ.tv, j’ai travaillé sur la refonte du site d’Annaïs Paris. Mon rôle consistait à concevoir la page d’accueil et les fiches produit dans Figma, sur desktop et mobile, en réorganisant l’offre autour de la gamme, des routines et du diagnostic de peau.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        caption: { en: 'FIGMA DESIGN / DESKTOP HOMEPAGE', fr: 'MAQUETTE FIGMA / ACCUEIL ORDINATEUR' },
        items: [
          {
            type: 'video',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            poster:
              'https://media.aerukart.com/annais-paris-parcours-accueil-ordinateur-bf766f52ec19-affiche-1600x900.webp',
            srcDesktop:
              'https://media.aerukart.com/annais-paris-parcours-accueil-ordinateur-bf766f52ec19.mp4',
            alt: 'Annaïs Paris desktop homepage walkthrough',
          },
        ],
      },
      {
        kind: 'gallery',
        variant: 'full',
        caption: {
          en: 'HOMEPAGE & PRODUCT PAGE / MOCKUPS',
          fr: 'ACCUEIL & FICHE PRODUIT / MOCKUPS',
        },
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/annais-paris-accueil-ordinateur-44c8e0c7d701-1280x1600.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '1 / 6',
            alt: 'Annaïs Paris desktop homepage mockup',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/annais-paris-fiche-produit-ordinateur-86c88ed5714c-1600x1600.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '7 / -1',
            staggered: true,
            alt: 'Annaïs Paris desktop product page mockup',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'THE JOURNEY / DISCOVER & CHOOSE', fr: 'LE PARCOURS / DÉCOUVRIR & CHOISIR' },
        heading: { en: 'The homepage', fr: 'L’accueil et' },
        headingEm: { en: 'and product pages.', fr: 'les fiches produit.' },
        paragraphs: {
          en: [
            'The homepage introduces the brand, then its routines and skin diagnostic. The product page gives more space to the individual skincare product, followed by its benefits and how to use it. I used large photographs, contrasting typefaces and green accents to distinguish the different sections and actions.',
          ],
          fr: [
            'La page d’accueil présente la marque, puis ses routines et son diagnostic. La fiche produit met en avant le soin, ses bénéfices et son mode d’utilisation grâce à de larges photographies, des contrastes typographiques et des accents verts.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        caption: {
          en: 'FIGMA DESIGN / DESKTOP PRODUCT PAGE',
          fr: 'MAQUETTE FIGMA / FICHE PRODUIT ORDINATEUR',
        },
        items: [
          {
            type: 'video',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            poster:
              'https://media.aerukart.com/annais-paris-parcours-produit-ordinateur-89ffe02dc8ae-affiche-1600x900.webp',
            srcDesktop:
              'https://media.aerukart.com/annais-paris-parcours-produit-ordinateur-89ffe02dc8ae.mp4',
            alt: 'Annaïs Paris desktop product page walkthrough',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'THE EXPERIENCE / MOBILE', fr: 'L’EXPÉRIENCE / MOBILE' },
        heading: { en: 'The layouts', fr: 'Les écrans' },
        headingEm: { en: 'on mobile.', fr: 'sur mobile.' },
        paragraphs: {
          en: [
            'On mobile, I stacked the content into a single column and simplified the navigation. The product page keeps an add-to-basket action at the bottom. These Figma layouts show how the same content is arranged for a smaller screen.',
          ],
          fr: [
            'Sur mobile, les contenus sont organisés en colonne unique avec une navigation simplifiée et un bouton d’ajout au panier accessible en bas d’écran.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        caption: {
          en: 'FIGMA DESIGNS / MOBILE HOMEPAGE & PRODUCT PAGE',
          fr: 'MAQUETTES FIGMA / ACCUEIL & PRODUIT MOBILE',
        },
        items: [
          {
            type: 'video',
            aspectRatio: '4 / 5',
            column: '1 / 6',
            poster:
              'https://media.aerukart.com/annais-paris-parcours-accueil-mobile-03c61181c8b8-affiche-1280x1600.webp',
            srcDesktop:
              'https://media.aerukart.com/annais-paris-parcours-accueil-mobile-03c61181c8b8.mp4',
            alt: 'Annaïs Paris mobile homepage walkthrough',
          },
          {
            type: 'video',
            aspectRatio: '4 / 5',
            column: '7 / -1',
            staggered: true,
            poster:
              'https://media.aerukart.com/annais-paris-parcours-produit-mobile-936d7298f56b-affiche-1280x1600.webp',
            srcDesktop:
              'https://media.aerukart.com/annais-paris-parcours-produit-mobile-936d7298f56b.mp4',
            alt: 'Annaïs Paris mobile product walkthrough',
          },
        ],
      },
      {
        kind: 'gallery',
        variant: 'full',
        caption: { en: 'PRODUCT PAGE / MOBILE MOCKUP', fr: 'FICHE PRODUIT / MOCKUP MOBILE' },
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/annais-paris-fiche-produit-mobile-cd8f09287a32-1280x1600.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '3 / span 6',
            alt: 'Annaïs Paris mobile product mockup',
          },
        ],
      },
    ],
    nextSlug: 'junita',
  },

  {
    slug: 'junita',
    title: 'Junita',
    year: '2025',
    featuredOnHome: true,
    featuredLayout: false,
    cardFormat: 'landscape',
    aspectRatio: '16 / 9',
    tags: ['Art Direction'],
    tagsFr: ['Direction Artistique'],
    thumbnail: {
      type: 'image',
      src: 'https://media.aerukart.com/junita-couverture-2560x1440.webp?cors=1',
      alt: 'Junita canned wine identity cover',
    },
    typeLabel: { en: 'Concept rebranding', fr: 'Rebranding concept' },
    subtitle: {
      en: 'A canned wine identity based on a 1960s vine logo.',
      fr: 'Une identité de vin en canette inspirée d’un logo viticole des années 1960.',
    },
    tools: ['illustrator', 'photoshop'],
    palette: [
      {
        name: { en: 'Primary colour', fr: 'Couleur principale' },
        hex: '#5F003F',
        rgb: '95 / 0 / 63',
        cmyk: '0% / 100% / 34% / 63%',
        textColor: '#FFFFFF',
      },
      {
        name: { en: 'Secondary colour', fr: 'Couleur secondaire' },
        hex: '#FFEDF3',
        rgb: '255 / 237 / 243',
        cmyk: '0% / 7% / 5% / 0%',
        textColor: '#000000',
      },
      {
        name: { en: 'Tertiary colour', fr: 'Couleur tertiaire' },
        hex: '#C30044',
        rgb: '195 / 0 / 68',
        cmyk: '0% / 100% / 65% / 24%',
        textColor: '#FFFFFF',
      },
    ],
    cover: {
      type: 'image',
      aspectRatio: '16 / 9',
      src: 'https://media.aerukart.com/junita-couverture-2560x1440.webp?cors=1',
      alt: 'Junita canned wine packaging cover',
    },
    blocks: [
      {
        kind: 'story',
        eyebrow: { en: '01 / RESEARCH', fr: '01 / RECHERCHES' },
        heading: { en: 'Starting with', fr: 'À partir d’un' },
        headingEm: { en: 'a 1960s logo.', fr: 'logo des années 60.' },
        paragraphs: {
          en: [
            'My team and I chose the name Junita and an old vine logo from a 1960s logo collection. From there, I developed an identity and packaging for an imagined canned wine brand based in Tarragona, Spain. I vectorised the original logo, then tried simpler letterforms, lowercase lettering and different proportions. Alongside those studies, I reduced the vine to a geometric grape symbol.',
          ],
          fr: [
            'Avec mon équipe, nous avons choisi le nom Junita et un ancien logo de vigne issu d’un recueil des années 1960 pour imaginer une marque de vin en canette basée à Tarragone, en Espagne. J’ai vectorisé le logo d’origine avant d’explorer des formes plus simples et de synthétiser la vigne en un pictogramme de raisin géométrique.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/junita-recherches-01-logo-origine-vectorisation-1280x1600.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '4 / span 5',
            alt: 'Junita original logo vectorisation',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/junita-recherches-02-construction-logotype.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / span 8',
            alt: 'Junita logotype construction',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/junita-recherches-03-passage-minuscules.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '3 / span 8',
            alt: 'Junita lowercase studies',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/junita-recherches-04-ajustements-logotype.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '2 / span 8',
            alt: 'Junita logotype adjustments',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/junita-recherches-05-evolution-pictogramme.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '3 / span 8',
            alt: 'Junita grape icon evolution',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: '02 / REBRANDING', fr: '02 / REBRANDING' },
        heading: { en: 'Letters, grapes', fr: 'Lettres, raisin' },
        headingEm: { en: 'and colour.', fr: 'et couleur.' },
        paragraphs: {
          en: [
            'The final logotype pairs bold, rounded letters with a grape symbol. Pale pink, purple and a raspberry accent draw on the colours of wine. Clear-space rules define the breathing room around both logo and symbol. The typography uses contrast: Scotch Display brings serifs and curves to headings, while Century Gothic supports the body text with geometric shapes. Together, they carry the logotype’s character across the brand’s materials.',
          ],
          fr: [
            'Le logotype final associe des lettres rondes et affirmées à un pictogramme de raisin. Rose pâle, pourpre et framboise s’inspirent des teintes du vin. La typographie repose sur le contraste entre Scotch Display pour les titres et Century Gothic pour les textes.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/junita-rebranding-logotype-zone-protection.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / span 8',
            alt: 'Junita logotype protection zone',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/junita-rebranding-pictogramme-zone-protection.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '6 / span 5',
            alt: 'Junita pictogram protection zone',
          },
        ],
      },
      {
        kind: 'gallery',
        variant: 'pair',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/junita-typographie-scotch-display.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '1 / span 5',
            alt: 'Scotch Display typography specimen',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/junita-typographie-century-gothic.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '7 / span 4',
            staggered: true,
            alt: 'Century Gothic typography specimen',
          },
        ],
      },
      { kind: 'palette' },
      {
        kind: 'story',
        eyebrow: { en: '03 / MOCKUPS', fr: '03 / MOCKUPS' },
        heading: { en: 'From the symbol', fr: 'Du symbole' },
        headingEm: { en: 'to the can.', fr: 'à la canette.' },
        paragraphs: {
          en: [
            'On the cans, the logotype is the main element. The grape symbol becomes a repeat pattern across the packaging, with pink and purple variations connecting the range. The mockups show how those elements work on the curved can and on the outer packaging.',
          ],
          fr: [
            'Sur les canettes, le logotype occupe le premier plan et le symbole devient un motif répété sur les déclinaisons rose et pourpre du packaging.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/junita-mockup-canettes-1600x900.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / span 8',
            alt: 'Junita cans mockup',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/junita-mockup-packaging-1600x1600.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '6 / span 5',
            alt: 'Junita outer packaging mockup',
          },
        ],
      },
    ],
    nextSlug: 'aeruk-playing-card',
  },

  {
    slug: 'aeruk-playing-card',
    title: 'Aeruk Playing Card',
    year: '2023',
    featuredOnHome: true,
    featuredLayout: true,
    homeAlign: 'left',
    cardFormat: 'landscape',
    aspectRatio: '16 / 9',
    tags: ['Art Direction'],
    tagsFr: ['Direction Artistique'],
    thumbnail: {
      type: 'video',
      poster: 'https://media.aerukart.com/aeruk-playing-card-couverture-4a25f51f1f11.webm-project.webp',
      srcDesktop:
        'https://media.aerukart.com/video-6182e87141c1456295ff5d24f354eec9-dd7c7093286f69bdff651212-webVideo.mp4',
      srcMobile:
        'https://media.aerukart.com/video-6182e87141c1456295ff5d24f354eec9-576c7cbc24c887c054ed8930-mobileVideo.mp4',
      alt: 'Aeruk Playing Card animated deck',
    },
    typeLabel: { en: 'Personal project · Graphic design', fr: 'Projet personnel · Design graphique' },
    subtitle: {
      en: 'Hearts, diamonds, clubs and spades, redrawn with geometric shapes.',
      fr: 'Cœur, carreau, trèfle et pique redessinés à l’aide de formes géométriques.',
    },
    tools: ['illustrator', 'photoshop', 'aftereffects'],
    palette: [
      {
        name: { en: 'Black', fr: 'Noir' },
        hex: '#000000',
        rgb: '0 / 0 / 0',
        cmyk: '0% / 0% / 0% / 100%',
        textColor: '#FFFFFF',
      },
      {
        name: { en: 'White', fr: 'Blanc' },
        hex: '#FFFFFF',
        rgb: '255 / 255 / 255',
        cmyk: '0% / 0% / 0% / 0%',
        textColor: '#000000',
      },
      {
        name: { en: 'Red', fr: 'Rouge' },
        hex: '#E33535',
        rgb: '227 / 53 / 53',
        cmyk: '0% / 77% / 77% / 11%',
        textColor: '#000000',
      },
    ],
    cover: {
      type: 'video',
      aspectRatio: '16 / 9',
      poster: 'https://media.aerukart.com/aeruk-playing-card-couverture-4a25f51f1f11.webm-project.webp',
      srcDesktop:
        'https://media.aerukart.com/video-6182e87141c1456295ff5d24f354eec9-dd7c7093286f69bdff651212-webVideo.mp4',
      srcMobile:
        'https://media.aerukart.com/video-6182e87141c1456295ff5d24f354eec9-576c7cbc24c887c054ed8930-mobileVideo.mp4',
      alt: 'Aeruk Playing Card presentation',
    },
    blocks: [
      {
        kind: 'story',
        eyebrow: { en: 'THE PROJECT', fr: 'LE PROJET' },
        heading: { en: 'Redrawing', fr: 'Redessiner' },
        headingEm: { en: 'the four suits.', fr: 'les quatre enseignes.' },
        paragraphs: {
          en: [
            'For this personal project, I rebuilt the four playing card suits using circles, triangles and lines. I kept the familiar black and red colour coding, then used the same shapes to design the card backs. The deck gave me a way to explore how far I could simplify a symbol while keeping its original reference visible.',
          ],
          fr: [
            'Pour ce projet personnel, j’ai reconstruit les quatre enseignes à partir de cercles, triangles et lignes, tout en conservant le code noir et rouge traditionnel et en déclinant ces formes sur le dos des cartes.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        caption: {
          en: 'Clubs, diamonds, spades and hearts: the four suits reinterpreted',
          fr: 'Trèfle, carreau, pique et cœur : les quatre enseignes réinterprétées',
        },
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/aeruk-playing-card-enseignes-9ab90ca2dc9b-1600x900.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            alt: 'Four suits geometric construction',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'ART DIRECTION', fr: 'DIRECTION ARTISTIQUE' },
        heading: { en: 'Familiar symbols,', fr: 'Des symboles familiers,' },
        headingEm: { en: 'reinterpreted.', fr: 'réinterprétés.' },
        paragraphs: {
          en: [
            'Traditional suits are redrawn with circles, triangles and fine lines. Black, white and red distinguish the card families and highlight their geometric construction. Sans-serif numbers and letters, open compositions and mirrored corner markings make the cards easy to read, while the backs use the same vocabulary of shapes.',
          ],
          fr: [
            'Noir, blanc et rouge distinguent les familles de cartes et soulignent leur construction géométrique, accompagnés de chiffres sans-serif et d’une mise en page épurée.',
          ],
        },
      },
      { kind: 'palette' },
      {
        kind: 'gallery',
        variant: 'pair',
        caption: {
          en: 'Card details and deck mockups',
          fr: 'Détails des cartes et mockups du jeu',
        },
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/aeruk-playing-card-as-carreau-six-trefle-b9725f64de65-1600x1600.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '1 / span 5',
            alt: 'Ace of diamonds and six of clubs',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/aeruk-playing-card-composition-cartes-e90832dd09fa-1280x1600.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '7 / span 4',
            staggered: true,
            alt: 'Playing cards composition',
          },
        ],
      },
    ],
    nextSlug: 'crm-tech-o',
  },

  {
    slug: 'crm-tech-o',
    title: 'CRM TECH-O',
    year: '2025',
    featuredOnHome: true,
    featuredLayout: false,
    cardFormat: 'portrait',
    aspectRatio: '4 / 5',
    tags: ['UX/UI Design'],
    tagsFr: ['UX/UI Design'],
    thumbnail: {
      type: 'image',
      src: 'https://media.aerukart.com/COUVVVVV-1280x1600.webp?cors=1',
      alt: 'CRM TECH-O interface mockup',
    },
    typeLabel: { en: 'Bespoke CRM · Figma design & prototype', fr: 'CRM sur mesure · Design & prototype Figma' },
    client: 'TECH-O (via SINEO)',
    subtitle: {
      en: 'A CRM prototype for office work and field operations.',
      fr: 'Un prototype CRM conçu pour le bureau et les interventions sur le terrain.',
    },
    externalUrl:
      'https://www.figma.com/proto/jFjLVPXYhTT8wNzCzfuUNq/TECH-O-__-SINEO?node-id=205-2607&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=205%3A2607&page-id=0%3A1',
    externalKind: 'figma',
    tools: ['figma', 'illustrator'],
    palette: [
      {
        name: { en: 'Primary colour', fr: 'Couleur principale' },
        hex: '#FFFFFF',
        rgb: '255 / 255 / 255',
        cmyk: '0% / 0% / 0% / 0%',
        textColor: '#000000',
      },
      {
        name: { en: 'Secondary colour', fr: 'Couleur secondaire' },
        hex: '#00B0D8',
        rgb: '0 / 176 / 216',
        cmyk: '100% / 19% / 0% / 15%',
        textColor: '#000000',
      },
    ],
    cover: {
      type: 'image',
      aspectRatio: '16 / 9',
      src: 'https://media.aerukart.com/TECH-O%20COUV-3840x2160.webp?cors=1',
      alt: 'CRM TECH-O cover',
    },
    blocks: [
      {
        kind: 'story',
        eyebrow: { en: 'THE PROJECT / UX/UI DESIGN', fr: 'LE PROJET / DESIGN UX/UI' },
        heading: { en: 'Designing', fr: 'Concevoir' },
        headingEm: { en: 'a bespoke CRM.', fr: 'un CRM sur mesure.' },
        paragraphs: {
          en: [
            'Development agency SINEO commissioned me to design a CRM for its client TECH-O. I created high-fidelity desktop and mobile layouts and an interactive Figma prototype. The brief covered job tracking, documents and administration. The desktop screens provide an overview for office work; the mobile screens focus on the information needed during field operations.',
          ],
          fr: [
            'L’agence SINEO m’a confié la conception d’un CRM sur mesure pour son client TECH-O. J’ai réalisé les maquettes desktop et mobile haute fidélité ainsi qu’un prototype interactif Figma couvrant le suivi des interventions, les documents et la gestion administrative.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'pair',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/tech-o-tableau-de-bord-desktop-3200x3200.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '1 / span 5',
            alt: 'TECH-O desktop dashboard',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/tech-o-interventions-mobile-2560x3200.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '7 / span 4',
            staggered: true,
            alt: 'TECH-O mobile interventions view',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'INTERFACE / DESKTOP & MOBILE', fr: 'INTERFACE / DESKTOP & MOBILE' },
        heading: { en: 'At the desk', fr: 'Au bureau et' },
        headingEm: { en: 'and on the move.', fr: 'sur le terrain.' },
        paragraphs: {
          en: [
            'On desktop, the dashboard provides an overview of jobs, tasks and documents to process. Dedicated quotation, invoicing and reporting screens organise the administrative workflow. On mobile, the journeys focus on information needed on the move: the calendar, today’s jobs, contact details and case information. A shared navigation logic connects the two contexts.',
          ],
          fr: [
            'Sur ordinateur, le tableau de bord offre une vue globale des interventions, devis, factures et rapports. Sur mobile, les écrans vont à l’essentiel pour les techniciens en déplacement : planning, interventions du jour et fiches contact.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/tech-o-finances-devis-rapports-3200x1800.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '3 / span 8',
            alt: 'TECH-O finances, quotes and reports screens',
          },
        ],
      },
      { kind: 'palette' },
    ],
    nextSlug: 'les-biscuits-de-delphine',
  },

  {
    slug: 'les-biscuits-de-delphine',
    title: 'Les Biscuits de Delphine',
    year: '2026',
    featuredOnHome: true,
    featuredLayout: false,
    cardFormat: 'landscape',
    aspectRatio: '16 / 9',
    tags: ['UX/UI Design', 'WordPress'],
    tagsFr: ['UX/UI Design', 'WordPress'],
    thumbnail: {
      type: 'video',
      poster:
        'https://media.aerukart.com/biscuits-delphine-couverture-desktop-7297f7daeb5d-affiche-1600x900.webp',
      srcDesktop:
        'https://media.aerukart.com/biscuits-delphine-couverture-desktop-7297f7daeb5d.mp4',
      alt: 'Les Biscuits de Delphine e-commerce showcase',
    },
    typeLabel: { en: 'E-commerce website · WordPress', fr: 'Site e-commerce · WordPress' },
    client: 'Les Biscuits de Delphine',
    subtitle: {
      en: 'An online biscuit shop with tools for the workshop.',
      fr: 'Une boutique en ligne de biscuits artisanaux dotée d’outils de gestion pour l’atelier.',
    },
    externalUrl: 'https://lesbiscuitsdedelphine.com/',
    externalKind: 'live',
    tools: ['wordpress', 'elementor', 'html5', 'css3', 'javascript'],
    palette: [
      {
        name: { en: 'Primary colour', fr: 'Couleur principale' },
        hex: '#66987F',
        rgb: '102 / 152 / 127',
        cmyk: '33% / 0% / 16% / 40%',
        textColor: '#000000',
      },
      {
        name: { en: 'Secondary colour', fr: 'Couleur secondaire' },
        hex: '#FFFFFF',
        rgb: '255 / 255 / 255',
        cmyk: '0% / 0% / 0% / 0%',
        textColor: '#000000',
      },
    ],
    cover: {
      type: 'video',
      aspectRatio: '16 / 9',
      poster:
        'https://media.aerukart.com/biscuits-delphine-couverture-desktop-7297f7daeb5d-affiche-1600x900.webp',
      srcDesktop:
        'https://media.aerukart.com/biscuits-delphine-couverture-desktop-7297f7daeb5d.mp4',
      alt: 'Les Biscuits de Delphine desktop cover',
    },
    blocks: [
      {
        kind: 'story',
        eyebrow: { en: 'THE PROJECT / E-COMMERCE', fr: 'LE PROJET / E-COMMERCE' },
        heading: { en: 'A shop for', fr: 'Une boutique pour' },
        headingEm: { en: 'handmade biscuits.', fr: 'des biscuits artisanaux.' },
        paragraphs: {
          en: [
            'I redesigned the online shop for Les Biscuits de Delphine. The site needed to present three different offers: everyday biscuits, wedding creations and corporate gifts. I reorganised the navigation and content around those offers, with more room for product photographs and the work behind each biscuit.',
          ],
          fr: [
            'J’ai refondu la boutique en ligne Les Biscuits de Delphine autour de trois offres distinctes : les biscuits du quotidien, les créations de mariage et les cadeaux d’entreprise, en donnant davantage de place aux photographies et au savoir-faire artisanal.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/delphine-site-desktop-3200x1800.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / span 8',
            alt: 'Les Biscuits de Delphine desktop storefront',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'EXPERIENCE / DESKTOP & MOBILE', fr: 'EXPÉRIENCE / DESKTOP & MOBILE' },
        heading: { en: 'Building the', fr: 'Développer le site' },
        headingEm: { en: 'WordPress site.', fr: 'sous WordPress.' },
        paragraphs: {
          en: [
            'I built the site with WordPress and Elementor, using HTML, CSS and JavaScript for custom layouts and interactions. On desktop and mobile, the layouts keep product photography prominent and provide links to the collections and basket. The demonstrations below show the shopping journey on both formats.',
          ],
          fr: [
            'Le site a été développé avec WordPress et Elementor, complétés par du HTML, CSS et JavaScript pour des mises en page et interactions sur mesure sur ordinateur et mobile.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'pair',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/delphine-site-mobile-3200x3200.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '1 / span 5',
            alt: 'Les Biscuits de Delphine mobile screens',
          },
          {
            type: 'video',
            aspectRatio: '4 / 5',
            column: '7 / span 4',
            staggered: true,
            poster: 'https://media.aerukart.com/delphine-navigation-mobile.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-62c5e865b2094c1bb59109049c8559e2-392ee34c4ba02e721f743338-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-62c5e865b2094c1bb59109049c8559e2-61c408675ec9eda86834e189-mobileVideo.mp4',
            alt: 'Les Biscuits de Delphine mobile navigation',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'PLUGIN / SHOP MANAGEMENT', fr: 'EXTENSION / GESTION DE BOUTIQUE' },
        heading: { en: 'Managing', fr: 'Gérer les fermetures' },
        headingEm: { en: 'shop closures.', fr: 'temporaires.' },
        paragraphs: {
          en: [
            'I also built a shop management plugin for temporary closures. It includes a custom holding page and tools to prepare closure and reopening messages. The same interface provides newsletter writing and a history of sent messages, so these tasks can be managed alongside the shop.',
          ],
          fr: [
            'J’ai également développé une extension WordPress dédiée à la gestion des fermetures temporaires, intégrant une page d’attente, la préparation des annonces et l’envoi de newsletters.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'video',
            aspectRatio: '16 / 9',
            column: '3 / span 8',
            poster:
              'https://media.aerukart.com/biscuits-delphine-plugin-bb97fa7f2eb5-affiche-1600x900.webp',
            srcDesktop: 'https://media.aerukart.com/biscuits-delphine-plugin-bb97fa7f2eb5.mp4',
            alt: 'Shop management WordPress plugin demonstration',
          },
        ],
      },
      { kind: 'palette' },
    ],
    nextSlug: 'fashion-lookbooks',
  },

  {
    slug: 'fashion-lookbooks',
    title: 'Fashion Lookbooks',
    year: '2026',
    featuredOnHome: false,
    featuredLayout: true,
    cardFormat: 'landscape',
    aspectRatio: '16 / 9',
    tags: ['UX/UI Design', 'Art Direction'],
    tagsFr: ['UX/UI Design', 'Direction artistique'],
    thumbnail: {
      type: 'image',
      src: 'https://media.aerukart.com/fashion-lookbooks-cover-67a91065-3840x2160.webp?cors=1',
      alt: 'Fashion Lookbooks cover visual',
    },
    typeLabel: { en: 'UX/UI concepts · Figma prototypes', fr: 'Concepts UX/UI · Prototypes Figma' },
    subtitle: {
      en: 'Three fashion lookbooks, led by CAV EMPT. Desktop windows, distorted images and horizontal browsing.',
      fr: 'Trois lookbooks mode menés par CAV EMPT : fenêtres de bureau, images distordues et navigation horizontale.',
    },
    externalUrl:
      'https://www.figma.com/design/hy9BqnPlMq6f0FmF0Ks2v7/Fashion-lookbooks-exploration?node-id=1-3&t=IZJJsiQ0sa9FagPv-1',
    externalKind: 'figma',
    tools: ['figma'],
    palette: [
      {
        name: { en: 'White', fr: 'Blanc' },
        hex: '#FFFFFF',
        rgb: '255 / 255 / 255',
        cmyk: '0% / 0% / 0% / 0%',
        textColor: '#000000',
      },
      {
        name: { en: 'Black', fr: 'Noir' },
        hex: '#000000',
        rgb: '0 / 0 / 0',
        cmyk: '0% / 0% / 0% / 100%',
        textColor: '#FFFFFF',
      },
      {
        name: { en: 'Blue', fr: 'Bleu' },
        hex: '#025CE6',
        rgb: '2 / 92 / 230',
        cmyk: '99% / 60% / 0% / 10%',
        textColor: '#FFFFFF',
      },
      {
        name: { en: 'Red', fr: 'Rouge' },
        hex: '#EB393C',
        rgb: '235 / 57 / 60',
        cmyk: '0% / 76% / 74% / 8%',
        textColor: '#000000',
      },
    ],
    cover: {
      type: 'image',
      aspectRatio: '16 / 9',
      src: 'https://media.aerukart.com/fashion-lookbooks-cover-67a91065-3840x2160.webp?cors=1',
      alt: 'Fashion Lookbooks cover',
    },
    blocks: [
      {
        kind: 'story',
        eyebrow: { en: 'THREE LOOKBOOKS', fr: 'TROIS LOOKBOOKS' },
        heading: { en: 'Three brands,', fr: 'Trois marques,' },
        headingEm: { en: 'three ways to explore.', fr: 'trois façons d’explorer.' },
        paragraphs: {
          en: [
            'I designed three interactive lookbook concepts in Figma, each with its own way of presenting a fashion collection. CAV EMPT opens the study with a computer desktop: garments appear in windows you can move, expand and minimise. ACRONYM® explores distorted imagery and glitch effects. Jil Sander follows a horizontal, editorial layout. For each concept, I worked on the interface, art direction and prototype.',
          ],
          fr: [
            'J’ai conçu trois concepts de lookbooks interactifs dans Figma, chacun avec une manière singulière de présenter une collection : un bureau d’ordinateur pour CAV EMPT, des distorsions glitch pour ACRONYM® et une navigation horizontale éditoriale pour Jil Sander.',
          ],
        },
      },
      {
        kind: 'story',
        eyebrow: { en: '01 / CAV EMPT', fr: '01 / CAV EMPT' },
        heading: { en: 'CAV EMPT,', fr: 'CAV EMPT,' },
        headingEm: { en: 'as a desktop.', fr: 'comme un bureau.' },
        paragraphs: {
          en: [
            'For this CAV EMPT lookbook concept, I used a computer desktop as the interface. Each garment opens in a separate window, with its own images and description. I designed the screens and Figma prototype around familiar window controls: move, expand and minimise.',
          ],
          fr: [
            'Pour CAV EMPT, chaque pièce s’ouvre dans une fenêtre indépendante avec ses contrôles familiers : déplacer, agrandir et réduire.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'video',
            aspectRatio: '16 / 9',
            column: '1 / span 10',
            poster:
              'https://media.aerukart.com/lookbook-cav-empt-prototype-bc32c6326b3d.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-f0705f7b357844d6b3a065aab7e52407-948fb52bf0fc23e24aef5265-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-f0705f7b357844d6b3a065aab7e52407-2b323e89b0acb31391d334d0-mobileVideo.mp4',
            alt: 'CAV EMPT lookbook Figma prototype',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/lookbook-cav-empt-mockup-macbook-925271dd486b-1602x901.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            alt: 'CAV EMPT MacBook mockup',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'THE EXPERIENCE', fr: 'L’EXPÉRIENCE' },
        heading: { en: 'One collection,', fr: 'Une collection,' },
        headingEm: { en: 'many windows.', fr: 'plusieurs fenêtres.' },
        paragraphs: {
          en: [
            'The lookbook borrows from a computer desktop: a taskbar, overlapping windows and window controls. Each garment appears in a panel that can be moved, expanded or minimised. Galleries, descriptions and a link to the brand’s website extend the exploration.',
          ],
          fr: [
            'Barre des tâches, fenêtres superposées, galeries et descriptions prolongent l’exploration du vestiaire.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/lookbook-cav-empt-fiches-produit-4efa5a764ab7-1600x1600.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '3 / span 6',
            alt: 'CAV EMPT product windows',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'ART DIRECTION', fr: 'DIRECTION ARTISTIQUE' },
        heading: { en: 'Desktop conventions,', fr: 'Les codes du bureau,' },
        headingEm: { en: 'reinterpreted.', fr: 'réinterprétés.' },
        paragraphs: {
          en: [
            'Blue structures the interface, while white product panels give the clothing prominence. The pixel typeface VT323, square corners and red close buttons build a visual language inspired by retro computer interfaces. The style guide brings together the colours, borders and spacing used in the design.',
          ],
          fr: [
            'Le bleu structure l’interface, tandis que la typographie pixel VT323, les angles droits et les boutons rouges s’inspirent des interfaces informatiques rétro.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'pair',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/lookbook-cav-empt-style-guide-2c15bee77d8a.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '1 / span 5',
            alt: 'CAV EMPT style guide',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/lookbook-cav-empt-vt323-4f7650105f1e.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '7 / span 4',
            staggered: true,
            alt: 'VT323 typography specimen',
          },
        ],
      },
      { kind: 'palette' },
      {
        kind: 'story',
        eyebrow: { en: '02 / ACRONYM®', fr: '02 / ACRONYM®' },
        heading: { en: 'ACRONYM®', fr: 'ACRONYM®' },
        headingEm: { en: 'as a microsite.', fr: 'en microsite.' },
        paragraphs: {
          en: [
            'This UX/UI concept presents an ACRONYM® collection through an interactive lookbook. I designed the screens and Figma prototype around garment photography, animation and distortion effects. The interface moves between full silhouettes and individual product details.',
          ],
          fr: [
            'Ce concept UX/UI met en scène une collection ACRONYM® entre silhouettes complètes, détails techniques et effets de distorsion.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'video',
            aspectRatio: '16 / 9',
            column: '1 / span 10',
            poster:
              'https://media.aerukart.com/lookbook-acronym-navigation-0173f3d37f62.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-304dc35c3175403c91076b36a1604f5f-c513b48a2be96befcd61a884-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-304dc35c3175403c91076b36a1604f5f-3fcf0e2113962c095d86ed2f-mobileVideo.mp4',
            alt: 'ACRONYM lookbook navigation',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/lookbook-acronym-mockup-macbook-e0a10db1c612-1920x1080.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            alt: 'ACRONYM MacBook mockup',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'ART DIRECTION', fr: 'DIRECTION ARTISTIQUE' },
        heading: { en: 'Visual studies', fr: 'Recherches visuelles' },
        headingEm: { en: 'and glitches.', fr: 'et glitches.' },
        paragraphs: {
          en: [
            'Before designing the interface, I worked on distorted textures and imagery. Stretched proportions and glitch treatments echo ACRONYM®’s technical universe and inform the animated transitions in the prototype.',
          ],
          fr: [
            'Des textures étirées et traitements glitch font écho à l’univers technique d’ACRONYM® et rythment les transitions du prototype.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/lookbook-acronym-recherches-visuelles-37be69823ff5-1600x1600.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '2 / span 8',
            alt: 'ACRONYM visual studies',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'IDENTITY', fr: 'IDENTITÉ' },
        heading: { en: 'Animated logotype', fr: 'Logotype animé' },
        headingEm: { en: 'and style guide.', fr: 'et charte.' },
        paragraphs: {
          en: [
            'The ACRONYM® logotype is animated with displacement and distortion effects. Atlas Grotesk supports the interface text against a black background with white framing. The style guide documents the colours, rules and typography.',
          ],
          fr: [
            'Le logotype ACRONYM® s’anime par déplacement et distorsion, accompagné d’Atlas Grotesk sur fond noir encadré de blanc.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'brand',
        items: [
          {
            type: 'video',
            aspectRatio: '16 / 9',
            column: '2 / span 8',
            poster:
              'https://media.aerukart.com/lookbook-acronym-animation-logo-854e53485cc2.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-c197864c0ad240f5b3749ae0cd3139ea-7a7e910f4982b476d5a1479f-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-c197864c0ad240f5b3749ae0cd3139ea-691f6ffbfd0e6deb8484043c-mobileVideo.mp4',
            alt: 'ACRONYM logotype animation',
          },
        ],
      },
      {
        kind: 'gallery',
        variant: 'pair',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/lookbook-acronym-style-guide-f913ec6619c7.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '1 / span 5',
            alt: 'ACRONYM style guide',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/lookbook-acronym-atlas-grotesk-2891d7f80d56.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '7 / span 4',
            staggered: true,
            alt: 'Atlas Grotesk specimen',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: '03 / JIL SANDER', fr: '03 / JIL SANDER' },
        heading: { en: 'Jil Sander,', fr: 'Jil Sander,' },
        headingEm: { en: 'horizontal browsing.', fr: 'navigation horizontale.' },
        paragraphs: {
          en: [
            'For Jil Sander, I designed a more pared-back digital lookbook. The screens and Figma prototype follow a horizontal browsing experience, centred on full-height photography and a dark editorial atmosphere.',
          ],
          fr: [
            'Pour Jil Sander, le lookbook numérique adopte un défilement horizontal épuré centré sur la photographie plein écran.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'video',
            aspectRatio: '16 / 9',
            column: '1 / span 10',
            poster:
              'https://media.aerukart.com/lookbook-jil-sander-prototype.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-2c08ea43a64543e8981bd072ba13a337-52c08505c622d6905fc1c6fd-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-2c08ea43a64543e8981bd072ba13a337-5066c61c824db1fe938ec0a1-mobileVideo.mp4',
            alt: 'Jil Sander horizontal prototype',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/lookbook-jil-sander-accueil-macbook-115f7849e284-2560x1440.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            alt: 'Jil Sander homepage MacBook mockup',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'PRODUCT PAGE', fr: 'FICHE PRODUIT' },
        heading: { en: 'Focus on', fr: 'Focus sur' },
        headingEm: { en: 'the garments.', fr: 'les pièces.' },
        paragraphs: {
          en: [
            'The product pages combine collection photography, item descriptions and detailed views, such as the Linea Shoulder bag. The layouts use wide margins, large photographs and light-on-dark contrasts.',
          ],
          fr: [
            'Les fiches produit associent photographies de collection, descriptions et vues détaillées dans des mises en page à larges marges.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'pair',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/lookbook-jil-sander-fiche-produit-macbook-dbd14e22e900-1600x1600.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '1 / span 5',
            alt: 'Jil Sander product page MacBook',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/lookbook-jil-sander-composition-sac-1280x1600.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '7 / span 4',
            staggered: true,
            alt: 'Jil Sander Linea Shoulder bag composition',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/lookbook-jil-sander-composition-editoriale-1600x1600.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '4 / span 4',
            alt: 'Jil Sander editorial composition',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'TYPOGRAPHY', fr: 'TYPOGRAPHIE' },
        heading: { en: 'Futura PT', fr: 'Futura PT' },
        headingEm: { en: 'and style guide.', fr: 'et charte.' },
        paragraphs: {
          en: [
            'Futura PT structures the Jil Sander lookbook, echoing the brand’s graphic heritage. The style guide brings together the typography, black and white palette and spacing.',
          ],
          fr: [
            'Futura PT structure le lookbook Jil Sander en écho à l’héritage graphique de la maison.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'pair',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/lookbook-jil-sander-style-guide.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '1 / span 5',
            alt: 'Jil Sander style guide',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/lookbook-jil-sander-futura-pt-9c62ca57f078.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '7 / span 4',
            staggered: true,
            alt: 'Futura PT specimen',
          },
        ],
      },
    ],
    nextSlug: 'aeruk-site-2025',
  },

  {
    slug: 'aeruk-site-2025',
    title: 'Aeruk Portfolio 2025',
    year: '2025',
    featuredOnHome: true,
    featuredLayout: false,
    cardFormat: 'square',
    aspectRatio: '1 / 1',
    tags: ['UX/UI Design', 'WordPress', 'Art Direction'],
    tagsFr: ['UX/UI Design', 'WordPress', 'Direction Artistique'],
    thumbnail: {
      type: 'image',
      src: 'https://media.aerukart.com/aeruk-site-2025-vignette-3840x3840.webp?cors=1',
      alt: 'Aeruk Portfolio 2025 thumbnail',
    },
    typeLabel: { en: 'Personal portfolio · WordPress website', fr: 'Portfolio personnel · Site WordPress' },
    client: 'Aeruk',
    subtitle: {
      en: 'My 2025 portfolio, built with WordPress and Blender visuals.',
      fr: 'Mon portfolio 2025, développé avec WordPress et des visuels Blender.',
    },
    externalUrl: 'https://archive.aerukart.com/',
    externalKind: 'live',
    tools: ['wordpress', 'elementor', 'css3', 'html5', 'javascript', 'blender'],
    palette: [],
    cover: {
      type: 'image',
      aspectRatio: '16 / 9',
      src: 'https://media.aerukart.com/aeruk-site-2025-couverture-3840x2160.webp?cors=1',
      alt: 'Aeruk Portfolio 2025 cover',
    },
    blocks: [
      {
        kind: 'story',
        eyebrow: { en: 'THE PROJECT / PERSONAL PORTFOLIO', fr: 'LE PROJET / PORTFOLIO PERSONNEL' },
        heading: { en: 'My portfolio', fr: 'Mon portfolio' },
        headingEm: { en: 'in 2025.', fr: 'en 2025.' },
        paragraphs: {
          en: [
            'I designed and built this version of my portfolio in 2025. The site brought my projects and services together with dark backgrounds, bright accents and an animated logo. I used WordPress and Elementor for the site, HTML, CSS and JavaScript for custom layouts and interactions, and Blender for the 3D elements.',
          ],
          fr: [
            'J’ai conçu et développé cette version de mon portfolio en 2025 sous WordPress et Elementor, avec du HTML, CSS et JavaScript sur mesure et des rendus 3D sous Blender.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'video',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            poster:
              'https://media.aerukart.com/aeruk-site-2025-ordinateur-7ba75775384d-affiche-1600x900.webp',
            srcDesktop:
              'https://media.aerukart.com/aeruk-site-2025-ordinateur-7ba75775384d.mp4',
            alt: 'Aeruk Portfolio 2025 desktop walkthrough',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'EXPERIENCE / MOBILE', fr: 'EXPÉRIENCE / MOBILE' },
        heading: { en: 'Adapting the', fr: 'Adapter les' },
        headingEm: { en: 'mobile layouts.', fr: 'mises en page mobiles.' },
        paragraphs: {
          en: [
            'Navigation, content hierarchy and compositions adapt to mobile. These views show how projects, services and animation fit into a vertical format while retaining the same visual world.',
          ],
          fr: [
            'La navigation, la hiérarchie des contenus et les compositions s’adaptent au format vertical tout en conservant le même univers visuel.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/aeruk-site-2025-mockup-mobile-2400x3000.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '1 / span 5',
            alt: 'Aeruk Portfolio 2025 mobile mockup',
          },
          {
            type: 'video',
            aspectRatio: '4 / 5',
            column: '7 / span 4',
            staggered: true,
            poster:
              'https://media.aerukart.com/aeruk-site-2025-mobile-0faa9c1abf47-affiche-1280x1600.webp',
            srcDesktop:
              'https://media.aerukart.com/aeruk-site-2025-mobile-0faa9c1abf47.mp4',
            alt: 'Aeruk Portfolio 2025 mobile walkthrough',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'RECOGNITION / AWWWARDS', fr: 'DISTINCTION / AWWWARDS' },
        heading: { en: 'An Awwwards', fr: 'Une Mention Honorable' },
        headingEm: { en: 'Honorable Mention.', fr: 'Awwwards.' },
        paragraphs: {
          en: [
            'This version of the portfolio received an Honorable Mention on Awwwards. It remains available in full at archive.aerukart.com.',
          ],
          fr: [
            'Cette version du portfolio a reçu une Mention Honorable sur Awwwards et reste consultable sur archive.aerukart.com.',
          ],
        },
      },
    ],
    nextSlug: 'academy-rivals',
  },

  {
    slug: 'academy-rivals',
    title: 'Academy Rivals',
    year: '2024',
    featuredOnHome: true,
    featuredLayout: false,
    cardFormat: 'portrait',
    aspectRatio: '4 / 5',
    tags: ['Art Direction'],
    tagsFr: ['Direction Artistique'],
    thumbnail: {
      type: 'image',
      src: 'https://media.aerukart.com/academy-rivals-cg-vignette-portrait-1064x1329.webp?cors=1',
      alt: 'Academy Rivals portrait cover',
    },
    typeLabel: { en: 'Brand guidelines', fr: 'Charte graphique' },
    subtitle: {
      en: 'Brand guidelines for a League of Legends tournament.',
      fr: 'Charte graphique pour un tournoi League of Legends.',
    },
    tools: [],
    palette: [
      {
        name: { en: 'White', fr: 'Blanc' },
        hex: '#F4F4F4',
        rgb: '244 / 244 / 244',
        cmyk: '0% / 0% / 0% / 4%',
        textColor: '#000000',
      },
      {
        name: { en: 'Black', fr: 'Noir' },
        hex: '#000A08',
        rgb: '0 / 10 / 8',
        cmyk: '100% / 0% / 20% / 96%',
        textColor: '#FFFFFF',
      },
      {
        name: { en: 'Turquoise', fr: 'Turquoise' },
        hex: '#41E8D2',
        rgb: '65 / 232 / 210',
        cmyk: '72% / 0% / 9% / 9%',
        textColor: '#000000',
      },
    ],
    cover: {
      type: 'image',
      aspectRatio: '16 / 9',
      src: 'https://media.aerukart.com/academy-rivals-cg-couverture-projet-1920x1080.webp?cors=1',
      alt: 'Academy Rivals cover',
    },
    blocks: [
      {
        kind: 'story',
        eyebrow: { en: 'THE PROJECT', fr: 'LE PROJET' },
        heading: { en: 'An identity for', fr: 'Une identité pour' },
        headingEm: { en: 'an esports tournament.', fr: 'un tournoi esports.' },
        paragraphs: {
          en: [
            'Academy Rivals is a visual identity project for a League of Legends tournament. Our shared brief covered brand guidelines and Twitch assets. As art director, I produced the 2024 guidelines: logo variations, colours, typography and rules for applying the identity to social posts and video formats.',
          ],
          fr: [
            'Academy Rivals est un projet d’identité visuelle pour un tournoi League of Legends. En tant que directeur artistique, j’ai réalisé la charte graphique 2024 : déclinaisons du logo, couleurs, typographies et règles pour les formats sociaux et vidéo.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/academy-rivals-cg-01-charte-graphique-1920x1080.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            alt: 'Academy Rivals guidelines title plate',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/academy-rivals-cg-02-sommaire-1920x1080.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            alt: 'Academy Rivals guidelines contents',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'THE LOGO', fr: 'LE LOGO' },
        heading: { en: 'Logo', fr: 'Déclinaisons' },
        headingEm: { en: 'variations.', fr: 'du logo.' },
        paragraphs: {
          en: [
            'The Academy Rivals name sits in contrasting blocks alongside a symbol that can also stand alone. The guidelines define horizontal and vertical variations, colour combinations and clear space, keeping the logo consistent across applications.',
          ],
          fr: [
            'Le nom Academy Rivals s’inscrit dans des blocs contrastés associés à un pictogramme autonome, avec des règles de déclinaison horizontales, verticales et de zone de protection.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          'academy-rivals-cg-03-logo-1920x1080.webp',
          'academy-rivals-cg-04-pictogramme-1920x1080.webp',
          'academy-rivals-cg-05-protection-1920x1080.webp',
          'academy-rivals-cg-06-variantes-1920x1080.webp',
          'academy-rivals-cg-07-declinaisons-1920x1080.webp',
        ].map((file) => ({
          type: 'image',
          src: `https://media.aerukart.com/${file}?cors=1`,
          aspectRatio: '16 / 9',
          column: '1 / -1',
          alt: file,
        })),
      },
      {
        kind: 'story',
        eyebrow: { en: 'THE VISUAL WORLD', fr: 'L’UNIVERS VISUEL' },
        heading: { en: 'Turquoise', fr: 'Turquoise' },
        headingEm: { en: 'and contrast.', fr: 'et contraste.' },
        paragraphs: {
          en: [
            'Bright turquoise is paired with deep black and a slightly greyed white. Contrast structures the compositions and gives prominence to both name and symbol. A pattern built from fragments of the symbol extends the identity, with guidelines specifying transformations to avoid.',
          ],
          fr: [
            'Un turquoise vif s’associe au noir profond et au blanc légèrement grisé. Un motif issu du pictogramme prolonge l’identité tout en encadrant les interdits graphiques.',
          ],
        },
      },
      { kind: 'palette' },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          'academy-rivals-cg-09-motif-1920x1080.webp',
          'academy-rivals-cg-10-interdits-1920x1080.webp',
        ].map((file) => ({
          type: 'image',
          src: `https://media.aerukart.com/${file}?cors=1`,
          aspectRatio: '16 / 9',
          column: '1 / -1',
          alt: file,
        })),
      },
      {
        kind: 'story',
        eyebrow: { en: 'TYPOGRAPHY', fr: 'TYPOGRAPHIE' },
        heading: { en: 'Two typefaces,', fr: 'Deux typographies,' },
        headingEm: { en: 'different roles.', fr: 'deux rôles.' },
        paragraphs: {
          en: [
            'Rama Gothic M Bold, a narrow and distinctive typeface, carries the headings. Brother 1816 Regular supports the body text. The guidelines define their roles and relationship to establish a clear hierarchy in Academy Rivals’ communications.',
          ],
          fr: [
            'Rama Gothic M Bold porte les titres tandis que Brother 1816 Regular assure la lisibilité des textes courants.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          'academy-rivals-cg-11-typographie-1920x1080.webp',
          'academy-rivals-cg-12-rama-gothic-1920x1080.webp',
          'academy-rivals-cg-13-brother-1816-1920x1080.webp',
          'academy-rivals-cg-14-utilisation-1920x1080.webp',
          'academy-rivals-cg-15-formats-verticaux-pictogramme-1920x1080.webp',
          'academy-rivals-cg-16-formats-verticaux-logo-1920x1080.webp',
          'academy-rivals-cg-17-posts-pictogramme-1920x1080.webp',
          'academy-rivals-cg-18-posts-logo-1920x1080.webp',
          'academy-rivals-cg-19-videos-pictogramme-1920x1080.webp',
          'academy-rivals-cg-20-videos-logo-1920x1080.webp',
        ].map((file) => ({
          type: 'image',
          src: `https://media.aerukart.com/${file}?cors=1`,
          aspectRatio: '16 / 9',
          column: '1 / -1',
          alt: file,
        })),
      },
    ],
    nextSlug: 'aresq-font',
  },

  {
    slug: 'aresq-font',
    title: 'ARESQ Font',
    year: '2023',
    featuredOnHome: false,
    featuredLayout: false,
    cardFormat: 'portrait',
    aspectRatio: '4 / 5',
    tags: ['Art Direction'],
    tagsFr: ['Direction Artistique'],
    thumbnail: {
      type: 'video',
      srcDesktop: 'https://media.aerukart.com/aresq-font-vignette-ff7e3c04a814.mp4',
      poster:
        'https://media.aerukart.com/aresq-font-couverture-77db3394c52e-affiche-1600x900.webp',
      alt: 'ARESQ Font animated specimen',
    },
    typeLabel: { en: 'Typeface design · Personal project', fr: 'Création typographique · Projet personnel' },
    subtitle: {
      en: 'A geometric typeface with bevelled corners.',
      fr: 'Une typographie géométrique aux angles biseautés.',
    },
    tools: ['illustrator'],
    palette: [
      {
        name: { en: 'Black', fr: 'Noir' },
        hex: '#000000',
        rgb: '0 / 0 / 0',
        cmyk: '0% / 0% / 0% / 100%',
        textColor: '#FFFFFF',
      },
      {
        name: { en: 'White', fr: 'Blanc' },
        hex: '#FFFFFF',
        rgb: '255 / 255 / 255',
        cmyk: '0% / 0% / 0% / 0%',
        textColor: '#000000',
      },
      {
        name: { en: 'Red', fr: 'Rouge' },
        hex: '#FA0004',
        rgb: '250 / 0 / 4',
        cmyk: '0% / 100% / 98% / 2%',
        textColor: '#000000',
      },
    ],
    cover: {
      type: 'video',
      aspectRatio: '16 / 9',
      poster:
        'https://media.aerukart.com/aresq-font-couverture-77db3394c52e-affiche-1600x900.webp',
      srcDesktop: 'https://media.aerukart.com/aresq-font-couverture-77db3394c52e.mp4',
      alt: 'ARESQ Font cover animation',
    },
    blocks: [
      {
        kind: 'story',
        eyebrow: { en: 'THE PROJECT', fr: 'LE PROJET' },
        heading: { en: 'Geometric', fr: 'Des lettres' },
        headingEm: { en: 'letterforms.', fr: 'géométriques.' },
        paragraphs: {
          en: [
            'I created ARESQ in 2023 as a personal type design project. I built the sans-serif letterforms from straight lines, rectangular counters and bevelled corners. The specimen shows how those choices carry across the alphabet, numerals and special characters.',
          ],
          fr: [
            'Créée en 2023 comme projet personnel, ARESQ repose sur des lignes droites, des contre-formes rectangulaires et des angles biseautés déclinés sur l’alphabet, les chiffres et les caractères spéciaux.',
          ],
        },
      },
      { kind: 'palette' },
      {
        kind: 'gallery',
        variant: 'full',
        caption: {
          en: 'Constructing the A: proportions, counter and bevelled cuts',
          fr: 'Construction du A : proportions, contre-forme et coupes biseautées',
        },
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/aresq-font-construction-a-294074e2778d-1600x1600.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '3 / span 6',
            alt: 'ARESQ letter A construction',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: 'THE SPECIMEN', fr: 'LE SPÉCIMEN' },
        heading: { en: 'A vocabulary', fr: 'Un vocabulaire' },
        headingEm: { en: 'of shapes.', fr: 'de formes.' },
        paragraphs: {
          en: [
            'The specimen brings together uppercase and lowercase letters, accented characters, numerals and special characters. Solid forms, rectangular counters and diagonal cuts create a consistent family across the set.',
          ],
          fr: [
            'Le spécimen réunit capitales, bas-de-casse, accents, chiffres et glyphes spéciaux dans une famille cohérente.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        caption: { en: 'ARESQ Font: type specimen', fr: 'ARESQ Font : spécimen typographique' },
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/aresq-font-specimen-6a121401e380-1280x1600.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '2 / span 8',
            alt: 'ARESQ Font specimen poster',
          },
        ],
      },
    ],
    nextSlug: 'facetheory',
  },

  {
    slug: 'facetheory',
    title: 'Facetheory',
    year: '2025',
    featuredOnHome: false,
    featuredLayout: false,
    cardFormat: 'landscape',
    aspectRatio: '16 / 9',
    tags: ['UX/UI Design', 'Art Direction'],
    tagsFr: ['UX/UI Design', 'Direction Artistique'],
    thumbnail: {
      type: 'video',
      poster:
        'https://media.aerukart.com/facetheory-maximaliste-navigation-a60c86c2a947.webm-project.webp',
      srcDesktop:
        'https://media.aerukart.com/video-7feae0d165724c5e9e5d94434502f87d-fc7163a9defabced60bcea5d-webVideo.mp4',
      srcMobile:
        'https://media.aerukart.com/video-7feae0d165724c5e9e5d94434502f87d-533c01af16af6b1e3b41c53b-mobileVideo.mp4',
      alt: 'Facetheory concept navigation preview',
    },
    typeLabel: { en: 'UX/UI design · Concept redesign', fr: 'Design UX/UI · Refonte concept' },
    subtitle: {
      en: 'The same skincare shop, two contrasting design directions.',
      fr: 'La même boutique de soins, selon deux directions créatives opposées.',
    },
    externalUrl:
      'https://www.figma.com/design/WRk4KjLfJ20bHlbhwCmLul/Doomin_PARK_Facetheory?node-id=1-2&t=4I0Bql3KyEuf3XZc-1',
    externalKind: 'figma',
    tools: ['figma'],
    palette: [
      {
        name: { en: 'Green', fr: 'Vert' },
        hex: '#006937',
        rgb: '0 / 105 / 55',
        cmyk: '100% / 0% / 48% / 59%',
        textColor: '#FFFFFF',
      },
      {
        name: { en: 'Black', fr: 'Noir' },
        hex: '#0B0B0B',
        rgb: '11 / 11 / 11',
        cmyk: '0% / 0% / 0% / 96%',
        textColor: '#FFFFFF',
      },
      {
        name: { en: 'White', fr: 'Blanc' },
        hex: '#F5F5F5',
        rgb: '245 / 245 / 245',
        cmyk: '0% / 0% / 0% / 4%',
        textColor: '#000000',
      },
    ],
    cover: {
      type: 'video',
      aspectRatio: '16 / 9',
      poster:
        'https://media.aerukart.com/facetheory-maximaliste-navigation-a60c86c2a947.webm-project.webp',
      srcDesktop:
        'https://media.aerukart.com/video-7feae0d165724c5e9e5d94434502f87d-fc7163a9defabced60bcea5d-webVideo.mp4',
      srcMobile:
        'https://media.aerukart.com/video-7feae0d165724c5e9e5d94434502f87d-533c01af16af6b1e3b41c53b-mobileVideo.mp4',
      alt: 'Facetheory concept cover',
    },
    blocks: [
      {
        kind: 'story',
        eyebrow: { en: 'THE PROJECT', fr: 'LE PROJET' },
        heading: { en: 'One shop,', fr: 'Une boutique,' },
        headingEm: { en: 'two directions.', fr: 'deux directions.' },
        paragraphs: {
          en: [
            'For this concept redesign, I used the same Facetheory content to design two versions of a skincare shop: one minimal and one maximal. Both include desktop and mobile layouts. I changed the typography, image scale and composition to compare how each direction presents the same products and information.',
          ],
          fr: [
            'Pour cette refonte concept, j’ai décliné le même contenu Facetheory en deux versions : l’une minimaliste, l’autre maximaliste, sur desktop et mobile.',
          ],
        },
      },
      { kind: 'palette' },
      {
        kind: 'story',
        eyebrow: { en: '01 / MINIMAL DESIGN', fr: '01 / DESIGN MINIMALISTE' },
        heading: { en: 'Minimal design:', fr: 'Design minimaliste :' },
        headingEm: { en: 'Regular blocks and fine lines.', fr: 'Blocs réguliers et lignes fines.' },
        paragraphs: {
          en: [
            'The first direction uses open layouts, fine lines and a quiet hierarchy. Helvetica Neue supports the text, while the brand’s green highlights links, prices and actions. Skincare categories, product information and reviews sit in regular blocks to make reading and shopping straightforward.',
          ],
          fr: [
            'La première piste s’appuie sur des grilles aérées, des filets fins et Helvetica Neue, ponctués par le vert de la marque pour les liens, prix et actions.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/facetheory-minimaliste-accueil-desktop-7732f26b84a6-1920x1080.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            alt: 'Facetheory minimal desktop homepage',
          },
        ],
      },
      {
        kind: 'gallery',
        variant: 'pair',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/facetheory-minimaliste-accueil-mobile-eccf45394a0f-1600x1600.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '1 / span 5',
            alt: 'Facetheory minimal mobile homepage',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/facetheory-minimaliste-produit-mobile-5d633af6cf70-1280x1600.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '7 / span 4',
            staggered: true,
            alt: 'Facetheory minimal mobile product page',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/facetheory-minimaliste-produit-desktop-e5bc79b93464-1920x1080.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / span 5',
            alt: 'Facetheory minimal desktop product page',
          },
        ],
      },
      {
        kind: 'gallery',
        variant: 'full',
        caption: {
          en: 'Minimal design: desktop walkthrough',
          fr: 'Design minimaliste : parcours desktop',
        },
        items: [
          {
            type: 'video',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            poster:
              'https://media.aerukart.com/facetheory-minimaliste-navigation-9a09c3cb6e97.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-07b2750f73b34c4181f2f0f9e2f5b03a-e2f583a9792c8276f231cf4c-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-07b2750f73b34c4181f2f0f9e2f5b03a-cf397ef7e93305b9c077cc13-mobileVideo.mp4',
            alt: 'Facetheory minimal walkthrough',
          },
        ],
      },
      {
        kind: 'gallery',
        variant: 'pair',
        caption: {
          en: 'Minimal design: style guide and Helvetica Neue',
          fr: 'Design minimaliste : style guide et Helvetica Neue',
        },
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/facetheory-minimaliste-style-guide-1557ac9d1810.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '1 / span 5',
            alt: 'Facetheory minimal style guide',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/facetheory-minimaliste-helvetica-neue-135609a04267.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '7 / span 4',
            staggered: true,
            alt: 'Helvetica Neue specimen',
          },
        ],
      },
      {
        kind: 'story',
        eyebrow: { en: '02 / MAXIMAL DESIGN', fr: '02 / DESIGN MAXIMALISTE' },
        heading: { en: 'Maximal design:', fr: 'Design maximaliste :' },
        headingEm: { en: 'Large images and bold type.', fr: 'Grandes images et titres forts.' },
        paragraphs: {
          en: [
            'The second direction gives more space to photography and contrasts in scale. Jockey One adds character to headings alongside Inter for body text, while a monogram and geometric icons strengthen the interface’s identity. Information overlaps images and green buttons highlight actions, retaining the cues needed to discover and buy skincare.',
          ],
          fr: [
            'La seconde piste privilégie les grandes photographies, les contrastes d’échelle et Jockey One associée à Inter pour affirmer le caractère de la marque.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/facetheory-maximaliste-accueil-desktop-a6725400fd66-1920x1080.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            alt: 'Facetheory maximal desktop homepage',
          },
        ],
      },
      {
        kind: 'gallery',
        variant: 'pair',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/facetheory-maximaliste-produit-mobile-db11b31f6d3c-1280x1600.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '1 / span 4',
            staggered: true,
            alt: 'Facetheory maximal mobile product page',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/facetheory-maximaliste-accueil-mobile-6fada2dcddf9-1600x1600.webp?cors=1',
            aspectRatio: '1 / 1',
            column: '6 / span 5',
            alt: 'Facetheory maximal mobile homepage',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/facetheory-maximaliste-produit-desktop-c2deeee8c3eb-1920x1080.webp?cors=1',
            aspectRatio: '16 / 9',
            column: '6 / span 5',
            alt: 'Facetheory maximal desktop product page',
          },
        ],
      },
      {
        kind: 'gallery',
        variant: 'full',
        caption: {
          en: 'Maximal design: desktop walkthrough',
          fr: 'Design maximaliste : parcours desktop',
        },
        items: [
          {
            type: 'video',
            aspectRatio: '16 / 9',
            column: '1 / -1',
            poster:
              'https://media.aerukart.com/facetheory-maximaliste-navigation-a60c86c2a947.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-7feae0d165724c5e9e5d94434502f87d-fc7163a9defabced60bcea5d-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-7feae0d165724c5e9e5d94434502f87d-533c01af16af6b1e3b41c53b-mobileVideo.mp4',
            alt: 'Facetheory maximal walkthrough',
          },
        ],
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'image',
            src: 'https://media.aerukart.com/facetheory-maximaliste-style-guide-d5d596bd3adb.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '1 / span 5',
            alt: 'Facetheory maximal style guide',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/facetheory-maximaliste-jockey-one-99bdcc7de551.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '7 / span 4',
            alt: 'Jockey One typography specimen',
          },
          {
            type: 'image',
            src: 'https://media.aerukart.com/facetheory-maximaliste-inter-313e88a8c88d.webp?cors=1',
            aspectRatio: '4 / 5',
            column: '7 / span 4',
            alt: 'Inter typography specimen',
          },
        ],
      },
    ],
    nextSlug: 'monster-publicite-fictive',
  },

  {
    slug: 'monster-publicite-fictive',
    title: 'Monster Spec Ad',
    titleFr: 'Publicité fictive Monster',
    year: '2023',
    featuredOnHome: false,
    featuredLayout: true,
    cardFormat: 'landscape',
    aspectRatio: '16 / 9',
    tags: ['3D Design', 'Motion Design'],
    tagsFr: ['3D Design', 'Motion Design'],
    thumbnail: {
      type: 'video',
      poster: 'https://media.aerukart.com/PROJET%20MONSTE%20AV.webm-project.webp',
      srcDesktop:
        'https://media.aerukart.com/video-a590d78943f240edbfc953d9f6d5408c-192c008c13a0e0640458c0f9-webVideo.mp4',
      srcMobile:
        'https://media.aerukart.com/video-a590d78943f240edbfc953d9f6d5408c-2b7a48bbc7f13578f2a42fd9-mobileVideo.mp4',
      alt: 'Monster Energy speculative advertisement',
    },
    typeLabel: { en: 'Speculative advertisement', fr: 'Publicité fictive' },
    subtitle: {
      en: 'A speculative Monster ad combining live footage and 3D.',
      fr: 'Une publicité fictive pour Monster mêlant prises de vues réelles et 3D.',
    },
    tools: ['blender'],
    palette: [],
    cover: {
      type: 'video',
      aspectRatio: '16 / 9',
      hasSoundToggle: true,
      poster: 'https://media.aerukart.com/PROJET%20MONSTE%20AV.webm-project.webp',
      srcDesktop:
        'https://media.aerukart.com/video-a590d78943f240edbfc953d9f6d5408c-192c008c13a0e0640458c0f9-webVideo.mp4',
      srcMobile:
        'https://media.aerukart.com/video-a590d78943f240edbfc953d9f6d5408c-2b7a48bbc7f13578f2a42fd9-mobileVideo.mp4',
      alt: 'Monster Energy speculative ad video',
    },
    blocks: [
      {
        kind: 'story',
        eyebrow: { en: 'THE PROJECT', fr: 'LE PROJET' },
        heading: { en: 'Live action', fr: 'Prises de vues réelles' },
        headingEm: { en: 'meets 3D.', fr: 'et 3D.' },
        paragraphs: {
          en: [
            'For this speculative Monster Energy advertisement, I combined live footage with 3D can animations made in Blender. I worked on the framing, camera movement and lighting of the 3D shots, then assembled them with the filmed sequences. The can and its green colour connect the two kinds of imagery.',
          ],
          fr: [
            'Pour cette publicité fictive Monster Energy, j’ai combiné des séquences filmées avec des animations 3D de la canette réalisées dans Blender.',
          ],
        },
      },
      {
        kind: 'story',
        eyebrow: { en: 'THE ANIMATION', fr: 'L’ANIMATION' },
        heading: { en: 'The can', fr: 'La canette' },
        headingEm: { en: 'in motion.', fr: 'en mouvement.' },
        paragraphs: {
          en: [
            'The can animation was created in Blender. Close-ups, movement and green lighting define its silhouette against a dark background. The edit brings these 3D sequences and live-action shots together into the advertising film.',
          ],
          fr: [
            'Gros plans, mouvements de caméra et éclairage vert dessinent la silhouette de la canette sur fond sombre tout au long du montage.',
          ],
        },
      },
    ],
    nextSlug: 'iphone-14-pro',
  },

  {
    slug: 'iphone-14-pro',
    title: 'iPhone 14 Pro',
    year: '2023',
    featuredOnHome: false,
    featuredLayout: false,
    cardFormat: 'landscape',
    aspectRatio: '16 / 9',
    tags: ['3D Design', 'Motion Design'],
    tagsFr: ['3D Design', 'Motion Design'],
    thumbnail: {
      type: 'video',
      poster: 'https://media.aerukart.com/iphone-14-pro-film-publicitaire.webm-project.webp',
      srcDesktop:
        'https://media.aerukart.com/video-d60b058b6c4d4be9a1ccf801d9a6b004-931edc8a3c4d38381a4d7f23-webVideo.mp4',
      srcMobile:
        'https://media.aerukart.com/video-d60b058b6c4d4be9a1ccf801d9a6b004-50f8dfe35708aaae13dd9cf4-mobileVideo.mp4',
      alt: 'iPhone 14 Pro 3D advertising film',
    },
    typeLabel: { en: '3D advertising concept', fr: 'Concept publicitaire 3D' },
    subtitle: {
      en: 'An iPhone advertising concept animated in Blender.',
      fr: 'Un concept publicitaire iPhone animé sous Blender.',
    },
    tools: ['blender', 'aftereffects'],
    palette: [],
    cover: {
      type: 'video',
      aspectRatio: '16 / 9',
      hasSoundToggle: true,
      poster: 'https://media.aerukart.com/iphone-14-pro-film-publicitaire.webm-project.webp',
      srcDesktop:
        'https://media.aerukart.com/video-d60b058b6c4d4be9a1ccf801d9a6b004-931edc8a3c4d38381a4d7f23-webVideo.mp4',
      srcMobile:
        'https://media.aerukart.com/video-d60b058b6c4d4be9a1ccf801d9a6b004-50f8dfe35708aaae13dd9cf4-mobileVideo.mp4',
      alt: 'iPhone 14 Pro 3D film',
    },
    blocks: [
      {
        kind: 'story',
        eyebrow: { en: 'THE PROJECT', fr: 'LE PROJET' },
        heading: { en: 'Camera movement', fr: 'Mouvements de caméra' },
        headingEm: { en: 'around an iPhone.', fr: 'autour d’un iPhone.' },
        paragraphs: {
          en: [
            'This personal advertising concept focuses on the iPhone 14 Pro. I used Blender and After Effects to explore camera movement and product staging. I also placed a real screen recording onto the phone inside the 3D scene, so the screen content moves with the object as the camera changes position.',
          ],
          fr: [
            'Ce concept personnel autour de l’iPhone 14 Pro explore les mouvements de caméra et la mise en scène produit dans Blender et After Effects, avec une véritable capture vidéo intégrée à l’écran 3D.',
          ],
        },
      },
      {
        kind: 'story',
        eyebrow: { en: 'THE VIDEO TEXTURE', fr: 'LA TEXTURE VIDÉO' },
        heading: { en: 'A real screen.', fr: 'Un vrai écran.' },
        headingEm: { en: 'Inside a 3D scene.', fr: 'Dans une scène 3D.' },
        paragraphs: {
          en: [
            'I reworked the phone’s textures to integrate a video into the screen. Recorded on @karlouchki’s phone, it brings the interface to life inside the 3D scene and accompanies the camera movement.',
          ],
          fr: [
            'En retravaillant les textures du téléphone, j’ai intégré une vidéo enregistrée sur le téléphone de @karlouchki directement dans l’écran 3D.',
          ],
        },
      },
    ],
    nextSlug: '9-squares',
  },

  {
    slug: '9-squares',
    title: '9 Squares',
    year: '2023',
    featuredOnHome: false,
    featuredLayout: false,
    cardFormat: 'square',
    aspectRatio: '1 / 1',
    tags: ['Motion Design'],
    tagsFr: ['Motion Design'],
    thumbnail: {
      type: 'video',
      poster: 'https://media.aerukart.com/9-squares-master-boucle-1.webm-project.webp',
      srcDesktop:
        'https://media.aerukart.com/video-2641ee18d94b4c5990f085282dc9bd6d-8d2f2c69c31ec1f391edefcd-webVideo.mp4',
      srcMobile:
        'https://media.aerukart.com/video-2641ee18d94b4c5990f085282dc9bd6d-7e3e5c970b7e2f4b71b745a7-mobileVideo.mp4',
      alt: '9 Squares master animation loop',
    },
    typeLabel: { en: 'Motion design exploration', fr: 'Exploration motion design' },
    subtitle: {
      en: 'Nine geometric animations set to Sunset Lover.',
      fr: 'Neuf animations géométriques rythmées par Sunset Lover.',
    },
    tools: ['aftereffects', 'illustrator'],
    palette: [],
    cover: {
      type: 'video',
      aspectRatio: '1 / 1',
      hasSoundToggle: true,
      poster: 'https://media.aerukart.com/9-squares-master-boucle-1.webm-project.webp',
      srcDesktop:
        'https://media.aerukart.com/video-2641ee18d94b4c5990f085282dc9bd6d-8d2f2c69c31ec1f391edefcd-webVideo.mp4',
      srcMobile:
        'https://media.aerukart.com/video-2641ee18d94b4c5990f085282dc9bd6d-7e3e5c970b7e2f4b71b745a7-mobileVideo.mp4',
      alt: '9 Squares master composition',
    },
    blocks: [
      {
        kind: 'story',
        eyebrow: { en: 'THE PROJECT', fr: 'LE PROJET' },
        heading: { en: 'Simple shapes.', fr: 'Des formes simples.' },
        headingEm: { en: 'Nine ways to move them.', fr: 'Neuf façons de les animer.' },
        paragraphs: {
          en: [
            'I made this project as part of the ‘9 Squares’ trend: nine small animations shown together in a grid. I animated simple shapes in After Effects, using the same blue, white and black palette throughout. Each square has its own movement, with all nine set to Sunset Lover by Petit Biscuit.',
          ],
          fr: [
            'Réalisé autour de la tendance « 9 Squares », ce projet réunit neuf courtes animations géométriques bleues, blanches et noires créées sur After Effects sur la musique Sunset Lover de Petit Biscuit.',
          ],
        },
      },
      {
        kind: 'story',
        eyebrow: { en: 'THE ANIMATIONS', fr: 'LES ANIMATIONS' },
        heading: { en: 'One square,', fr: 'Un carré,' },
        headingEm: { en: 'one movement.', fr: 'un mouvement.' },
        paragraphs: {
          en: [
            'All nine animations were created in Adobe After Effects from simple elements. They are shown together in the master composition and individually below. Music: Sunset Lover by Petit Biscuit.',
          ],
          fr: [
            'Les animations sont présentées ensemble dans la composition principale puis individuellement ci-dessous. Musique : Sunset Lover de Petit Biscuit.',
          ],
        },
      },
      {
        kind: 'gallery',
        variant: 'full',
        items: [
          {
            type: 'video',
            aspectRatio: '1 / 1',
            column: '1 / span 5',
            poster: 'https://media.aerukart.com/9-squares-animation-2.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-f75871343a58405099ad343d1c3500eb-6aab74926c6867e1627dd1f0-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-f75871343a58405099ad343d1c3500eb-efe26f5ecaa3a2f116a406d1-mobileVideo.mp4',
            alt: '9 Squares animation 1',
          },
          {
            type: 'video',
            aspectRatio: '1 / 1',
            column: '7 / span 4',
            poster: 'https://media.aerukart.com/9-squares-animation-3.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-4eafa53c75984ed4b26d1fcd6c6a2d7c-b611e52215ae029c68ff9c6f-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-4eafa53c75984ed4b26d1fcd6c6a2d7c-48291cb3f8ba1f5139d1a537-mobileVideo.mp4',
            alt: '9 Squares animation 2',
          },
          {
            type: 'video',
            aspectRatio: '1 / 1',
            column: '1 / span 4',
            staggered: true,
            poster: 'https://media.aerukart.com/9-squares-animation-4.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-e631fbe7edab4302900adbc3bdf0688f-37a24b2f051b26e9205cf87d-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-e631fbe7edab4302900adbc3bdf0688f-14572651d18169dd2d89b6e1-mobileVideo.mp4',
            alt: '9 Squares animation 3',
          },
          {
            type: 'video',
            aspectRatio: '1 / 1',
            column: '6 / span 5',
            poster: 'https://media.aerukart.com/9-squares-animation-5.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-3b063e838d6541c6b65602d59482b6a3-601d991397ef06368f128482-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-3b063e838d6541c6b65602d59482b6a3-7abb6fce4483590b281763ab-mobileVideo.mp4',
            alt: '9 Squares animation 4',
          },
          {
            type: 'video',
            aspectRatio: '1 / 1',
            column: '1 / span 5',
            staggered: true,
            poster: 'https://media.aerukart.com/9-squares-animation-9.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-e8acb81b8c1e4a8d827f43dd81a23fbe-faf69e21ae72ddbde80bf53c-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-e8acb81b8c1e4a8d827f43dd81a23fbe-c75a56b375c621a9da7e2914-mobileVideo.mp4',
            alt: '9 Squares animation 8',
          },
          {
            type: 'video',
            aspectRatio: '1 / 1',
            column: '7 / span 4',
            poster: 'https://media.aerukart.com/9-squares-animation-7.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-a5c48afc8a794771a093a2e530899def-7b32162552954580430a7bbe-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-a5c48afc8a794771a093a2e530899def-50877e2c2dc2c42ce701e932-mobileVideo.mp4',
            alt: '9 Squares animation 6',
          },
          {
            type: 'video',
            aspectRatio: '1 / 1',
            column: '1 / span 4',
            poster: 'https://media.aerukart.com/9-squares-animation-10.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-136145068ed640e1b6174d5c02aa8d5a-ea5d29727f1f42e4b2b45ff2-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-136145068ed640e1b6174d5c02aa8d5a-11dfde5ad4f652977611f9c1-mobileVideo.mp4',
            alt: '9 Squares animation 9',
          },
          {
            type: 'video',
            aspectRatio: '1 / 1',
            column: '6 / span 5',
            staggered: true,
            poster: 'https://media.aerukart.com/9-squares-animation-6.webm-project.webp',
            srcDesktop:
              'https://media.aerukart.com/video-6a8bec7d13ee43e98b8bcb7a6d474b20-6a20aaba6b249c3c741e63ea-webVideo.mp4',
            srcMobile:
              'https://media.aerukart.com/video-6a8bec7d13ee43e98b8bcb7a6d474b20-44426e4cffa42958e1bc4f85-mobileVideo.mp4',
            alt: '9 Squares animation 5',
          },
        ],
      },
    ],
    nextSlug: 'bandy',
  },
]

export function getProjectBySlug(slug) {
  return projectsData.find((p) => p.slug === slug) || projectsData[0]
}
