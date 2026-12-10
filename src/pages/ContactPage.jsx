import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { contactData } from '../data/contactData'
import { siteConfig } from '../data/siteConfig'
import { useLang } from '../context/LangContext'
import { ArrowIcon } from '../components/SvgIcons'
import { RollText } from '../components/RollText'

export function ContactPage() {
  const { lang, toPath, navigateWithTransition } = useLang()
  const t = contactData[lang]
  const s = siteConfig[lang]

  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    interest: '',
    message: '',
    consent: false,
    website: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', text: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    document.title = t.pageTitle
  }, [t.pageTitle])

  const validate = () => {
    const next = {}
    if (!values.firstName.trim()) next.firstName = t.fields.firstName.error
    if (!values.lastName.trim()) next.lastName = t.fields.lastName.error
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = t.fields.email.error
    }
    if (!values.interest) next.interest = t.fields.interest.error
    if (!values.message.trim()) next.message = t.fields.message.error
    if (!values.consent) next.consent = t.fields.consent.error
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (values.website) return
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'error', text: t.errorSummary })
      return
    }
    setSubmitting(true)
    setStatus({ type: '', text: '' })
    setTimeout(() => {
      setSubmitting(false)
      setStatus({ type: 'success', text: t.successMessage })
      setValues({
        firstName: '',
        lastName: '',
        company: '',
        email: '',
        interest: '',
        message: '',
        consent: false,
        website: '',
      })
    }, 450)
  }

  const handlePrivacyClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigateWithTransition(`${toPath('/legal')}#privacy`)
  }

  return (
    <div className="contact-page">
      <div className="case-glow" aria-hidden="true" />

      <section className="contact-intro section-pad">
        <p className="eyebrow">{t.eyebrow}</p>
        <div className="contact-intro-row">
          <h1>
            {t.heading} <em>{t.headingEm}</em>
          </h1>
          <p className="contact-intro-copy">{t.intro}</p>
        </div>
      </section>

      <section className="contact-details section-pad">
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <h2 className="eyebrow">{t.formHeading}</h2>
          <p className="contact-form-note">{t.requiredNote}</p>

          <div className="contact-honeypot" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
            />
          </div>

          <div className="contact-form-row">
            <div className="contact-field">
              <label htmlFor="firstName">{t.fields.firstName.label}</label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                required
                placeholder={t.fields.firstName.placeholder}
                aria-invalid={Boolean(errors.firstName)}
                value={values.firstName}
                onChange={(e) => setValues((v) => ({ ...v, firstName: e.target.value }))}
              />
              {errors.firstName && (
                <span className="contact-field-error">{errors.firstName}</span>
              )}
            </div>

            <div className="contact-field">
              <label htmlFor="lastName">{t.fields.lastName.label}</label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                required
                placeholder={t.fields.lastName.placeholder}
                aria-invalid={Boolean(errors.lastName)}
                value={values.lastName}
                onChange={(e) => setValues((v) => ({ ...v, lastName: e.target.value }))}
              />
              {errors.lastName && (
                <span className="contact-field-error">{errors.lastName}</span>
              )}
            </div>
          </div>

          <div className="contact-field">
            <label htmlFor="company">{t.fields.company.label}</label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder={t.fields.company.placeholder}
              value={values.company}
              onChange={(e) => setValues((v) => ({ ...v, company: e.target.value }))}
            />
          </div>

          <div className="contact-field">
            <label htmlFor="email">{t.fields.email.label}</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder={t.fields.email.placeholder}
              aria-invalid={Boolean(errors.email)}
              value={values.email}
              onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            />
            {errors.email && (
              <span className="contact-field-error">{errors.email}</span>
            )}
          </div>

          <div className="contact-field">
            <label htmlFor="interest">{t.fields.interest.label}</label>
            <select
              id="interest"
              name="interest"
              required
              aria-invalid={Boolean(errors.interest)}
              value={values.interest}
              onChange={(e) => setValues((v) => ({ ...v, interest: e.target.value }))}
            >
              <option value="" disabled>
                {t.fields.interest.placeholder}
              </option>
              {t.fields.interest.options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.interest && (
              <span className="contact-field-error">{errors.interest}</span>
            )}
          </div>

          <div className="contact-field">
            <label htmlFor="message">{t.fields.message.label}</label>
            <textarea
              id="message"
              name="message"
              required
              placeholder={t.fields.message.placeholder}
              aria-invalid={Boolean(errors.message)}
              value={values.message}
              onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
            />
            {errors.message && (
              <span className="contact-field-error">{errors.message}</span>
            )}
          </div>

          <div className="contact-field">
            <label className="contact-consent" htmlFor="consent">
              <input
                id="consent"
                type="checkbox"
                checked={values.consent}
                aria-invalid={Boolean(errors.consent)}
                onChange={(e) => setValues((v) => ({ ...v, consent: e.target.checked }))}
              />
              <span>
                {t.fields.consent.prefix}
                <Link to={`${toPath('/legal')}#privacy`} onClick={handlePrivacyClick}>
                  {t.fields.consent.linkText}
                </Link>
                {t.fields.consent.suffix}
              </span>
            </label>
            {errors.consent && (
              <span className="contact-field-error">{errors.consent}</span>
            )}
          </div>

          <div className="contact-form-submit">
            <button
              type="submit"
              className="button button-blue"
              disabled={submitting}
              aria-label={submitting ? t.sending : t.submit}
            >
              <RollText text={submitting ? t.sending : t.submit} />
              <ArrowIcon />
            </button>

            <p
              className={`contact-form-status ${
                status.type === 'success'
                  ? 'is-success'
                  : status.type === 'error'
                  ? 'is-error'
                  : ''
              }`}
              role="status"
            >
              {status.text}
            </p>
          </div>
        </form>

        <aside className="contact-other">
          <div>
            <h2 className="eyebrow">{t.details.emailTitle}</h2>
            <a href={`mailto:${siteConfig.brand.email}`} className="contact-email">
              <span>{siteConfig.brand.email}</span>
              <ArrowIcon />
            </a>
          </div>

          <div className="contact-phone">
            <h2 className="eyebrow">{t.details.phoneTitle}</h2>
            <a href={siteConfig.brand.phoneHref}>
              <span>{siteConfig.brand.phone}</span>
              <ArrowIcon />
            </a>
          </div>

          <div className="contact-location">
            <h2 className="eyebrow">{t.details.locationTitle}</h2>
            <p>{t.details.locationValue}</p>
          </div>

          <div>
            <h2 className="eyebrow">{t.details.socialsTitle}</h2>
            <div className="contact-socials">
              {siteConfig.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${soc.label} ${s.newTabSuffix}`}
                >
                  <img src={soc.icon} alt="" width="22" height="22" />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </div>
  )
}
