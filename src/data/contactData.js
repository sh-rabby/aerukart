export const contactData = {
  en: {
    pageTitle: 'Aeruk | Contact',
    eyebrow: 'Contact',
    heading: 'Let’s make something',
    headingEm: 'together.',
    intro:
      'Tell me what you’re working on, what you need and your timeline. A brief, a few references or just an initial idea are all good places to start.',
    formHeading: 'Tell me about your project',
    requiredNote: 'Fields marked * are required.',
    fields: {
      firstName: {
        label: 'First name *',
        placeholder: 'Your first name',
        error: 'Please enter your first name.',
      },
      lastName: {
        label: 'Last name *',
        placeholder: 'Your last name',
        error: 'Please enter your last name.',
      },
      company: {
        label: 'Company / project name',
        placeholder: 'Your company or project',
      },
      email: {
        label: 'Email *',
        placeholder: 'Your email address',
        error: 'Please enter a valid email address.',
      },
      interest: {
        label: 'Area of interest *',
        placeholder: 'Select an area of interest',
        error: 'Please choose an area of interest.',
        options: [
          'UX/UI design',
          'Art direction & visual identity',
          'Bespoke WordPress website',
          'Fully custom website',
        ],
      },
      message: {
        label: 'Your message *',
        placeholder: 'A few words about your idea, timeline or what brings you here…',
        error: 'Please write a short message about your project.',
      },
      consent: {
        prefix: 'I agree to my information being used to respond to my enquiry, in accordance with the ',
        linkText: 'privacy policy',
        suffix: '. *',
        error: 'Please accept the privacy policy before sending.',
      },
    },
    submit: 'Send message',
    sending: 'Sending…',
    successMessage:
      'Thank you! Your message has been received. I will get back to you at the email address provided.',
    errorSummary: 'Please check the highlighted fields before sending.',
    details: {
      emailTitle: 'Email',
      phoneTitle: 'Phone',
      locationTitle: 'Location',
      locationValue: 'Based in Paris. Working worldwide.',
      socialsTitle: 'Elsewhere',
    },
  },
  fr: {
    pageTitle: 'Aeruk | Contact',
    eyebrow: 'Contact',
    heading: 'Créons',
    headingEm: 'ensemble.',
    intro:
      'Parle-moi de ton projet, de ce dont tu as besoin et de tes délais. Un brief, quelques références ou simplement une première idée suffisent pour commencer.',
    formHeading: 'Parlons de votre projet',
    requiredNote: 'Les champs marqués d’un * sont obligatoires.',
    fields: {
      firstName: {
        label: 'Prénom *',
        placeholder: 'votre prénom',
        error: 'Merci d’indiquer votre prénom.',
      },
      lastName: {
        label: 'Nom *',
        placeholder: 'votre nom',
        error: 'Merci d’indiquer votre nom.',
      },
      company: {
        label: 'Nom de l’entreprise / du projet',
        placeholder: 'votre entreprise ou projet',
      },
      email: {
        label: 'E-mail *',
        placeholder: 'votre adresse e-mail',
        error: 'Merci d’indiquer une adresse e-mail valide.',
      },
      interest: {
        label: 'Votre domaine d’intérêt *',
        placeholder: 'Choisissez un domaine',
        error: 'Merci de choisir un domaine d’intérêt.',
        options: [
          'Design UX/UI',
          'Direction artistique & identité visuelle',
          'Site WordPress sur mesure',
          'Site entièrement sur mesure',
        ],
      },
      message: {
        label: 'Votre message *',
        placeholder: 'Faites parler votre imagination !',
        error: 'Merci d’écrire quelques mots sur votre projet.',
      },
      consent: {
        prefix:
          'J’accepte que mes informations soient utilisées pour répondre à ma demande, conformément à la ',
        linkText: 'politique de confidentialité',
        suffix: '. *',
        error: 'Merci d’accepter la politique de confidentialité avant d’envoyer.',
      },
    },
    submit: 'Envoyer le message',
    sending: 'Envoi en cours…',
    successMessage:
      'Merci ! Votre message a bien été reçu. Je vous répondrai à l’adresse e-mail indiquée.',
    errorSummary: 'Merci de vérifier les champs signalés avant l’envoi.',
    details: {
      emailTitle: 'Par e-mail',
      phoneTitle: 'Par téléphone',
      locationTitle: 'Où me trouver',
      locationValue: 'Basé à Paris. Ouvert aux collaborations dans le monde entier.',
      socialsTitle: 'Sur les réseaux',
    },
  },
}
