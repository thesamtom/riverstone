import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowUpRight,
  CalendarClock,
  Clock3,
  HeartPulse,
  Hospital,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Users,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import WhatsAppButton from './components/WhatsAppButton'

type FormState = {
  name: string
  phone: string
  email: string
  service: string
  datetime: string
  message: string
}

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

const highlightCards = [
  {
    title: 'State-of-the-Art Facilities',
    copy: 'Modern equipment for precision diagnostics and comfortable procedures.',
    icon: Hospital,
  },
  {
    title: 'Expert Team',
    copy: 'Skilled, compassionate dentists focused on long-term oral health outcomes.',
    icon: Stethoscope,
  },
  {
    title: 'Patient-Centered Care',
    copy: 'Treatment plans personalized for your lifestyle, comfort, and goals.',
    icon: HeartPulse,
  },
  {
    title: 'Community Engaged',
    copy: 'Committed to oral health awareness and trusted local care in Thrissur.',
    icon: Users,
  },
]

const serviceCards = [
  {
    title: 'Dental Implants',
    copy: 'Permanent tooth replacement designed for comfort, confidence, and natural function.',
    benefits: ['Stable bite support', 'Natural appearance', 'Long-term durability'],
  },
  {
    title: 'Cosmetic Dentistry',
    copy: 'Smile-enhancing treatments tailored for facial harmony and confidence.',
    benefits: ['Smile design', 'Shade correction', 'Confidence boost'],
  },
  {
    title: 'Preventive Care',
    copy: 'Routine cleanings and checkups that reduce future complications and treatment costs.',
    benefits: ['Professional prophylaxis', 'Early detection', 'Cavity prevention'],
  },
  {
    title: 'Dental Restoration',
    copy: 'Comprehensive repairs for decayed, cracked, or structurally weak teeth.',
    benefits: ['Tooth-colored fillings', 'Root canal therapy', 'Full-mouth planning'],
  },
  {
    title: 'Ceramic Crowns & Bridges',
    copy: 'Aesthetic restorations that rebuild chewing ability and natural smile contours.',
    benefits: ['Strong ceramic build', 'Precise fit', 'Natural translucency'],
  },
  {
    title: 'Composite Bonding',
    copy: 'Conservative correction for chipped, uneven, or discolored teeth in minimal time.',
    benefits: ['Minimally invasive', 'Quick transformation', 'Cost-effective aesthetics'],
  },
]

const testimonials = [
  {
    name: 'A. Nair',
    quote:
      'The team explained every step clearly and made me feel calm throughout treatment. Truly premium care.',
  },
  {
    name: 'R. Mathew',
    quote:
      'From consultation to follow-up, everything felt organized and personal. The clinic is modern and spotless.',
  },
  {
    name: 'S. Joseph',
    quote:
      'I came in with pain and left with relief the same day. Friendly staff and excellent attention to detail.',
  },
]

const team = [
  {
    name: 'Dr. Riverstone Team',
    role: 'Comprehensive Dental Care',
    bio: 'Our clinicians combine evidence-based dentistry with compassionate chairside care for every age group.',
  },
  {
    name: 'Patient Care Desk',
    role: 'Guidance & Follow-up',
    bio: 'From first call to treatment completion, our support team ensures smooth scheduling and clear communication.',
  },
]

const initialForm: FormState = {
  name: '',
  phone: '',
  email: '',
  service: '',
  datetime: '',
  message: '',
}

function validateField(field: keyof FormState, value: string): string {
  if (field === 'name' && !value.trim()) return 'Name is required.'
  if (field === 'phone') {
    if (!value.trim()) return 'Phone number is required.'
    if (!/^[0-9+()\-\s]{8,15}$/.test(value.trim())) return 'Enter a valid phone number.'
  }
  if (field === 'email') {
    if (!value.trim()) return 'Email is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'Enter a valid email address.'
  }
  if (field === 'service' && !value.trim()) return 'Please select a preferred service.'
  return ''
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [isSliderPaused, setIsSliderPaused] = useState(false)
  const [formData, setFormData] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')

  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 500], [0, 100])

  useEffect(() => {
    if (isSliderPaused) return

    const timer = window.setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [isSliderPaused])

  const handleInput = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
  }

  const validateForm = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {}
    ;(['name', 'phone', 'email', 'service'] as Array<keyof FormState>).forEach((field) => {
      const error = validateField(field, formData[field])
      if (error) nextErrors[field] = error
    })
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const submitForm = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitState('idle')

    if (!validateForm()) return

    setIsSubmitting(true)
    const endpoint = import.meta.env.VITE_APPS_SCRIPT_URL as string | undefined

    try {
      if (!endpoint) {
        await new Promise((resolve) => window.setTimeout(resolve, 1200))
        setSubmitState('success')
        setSubmitMessage('Demo mode: add VITE_APPS_SCRIPT_URL to send submissions to Google Sheets.')
        setFormData(initialForm)
        return
      }

      const payload = {
        timestamp: new Date().toISOString(),
        fullName: formData.name,
        phoneNumber: formData.phone,
        emailAddress: formData.email,
        preferredService: formData.service,
        preferredDateTime: formData.datetime,
        messageNotes: formData.message,
        submissionStatus: 'pending',
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) throw new Error('Unable to submit form. Please try again.')

      setSubmitState('success')
      setSubmitMessage('Appointment request received. Our team will call you shortly to confirm.')
      setFormData(initialForm)
    } catch {
      setSubmitState('error')
      setSubmitMessage('Submission failed. Please call 089210 68644 for immediate assistance.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="font-body text-slate-800">
      <header className="sticky top-0 z-50 border-b border-sky/50 bg-white/85 backdrop-blur-lg">
        <div className="section-shell flex h-20 items-center justify-between">
          <a href="#home" className="font-heading text-2xl font-semibold text-navy">
            Riverstone Dental Care
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[15px] font-medium text-navy transition hover:text-teal"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#appointment"
              className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal"
            >
              Book Appointment
            </a>
          </nav>

          <button
            type="button"
            className="inline-flex rounded-lg border border-sky p-2.5 text-navy lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="border-t border-sky/60 bg-white px-4 py-4 lg:hidden"
            >
              <div className="section-shell flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-base font-medium text-navy"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden pb-20 pt-14 sm:pt-20">
          <motion.div
            style={{ y: heroY }}
            className="pointer-events-none absolute inset-0 hidden md:block"
          >
            <div className="absolute left-[-8%] top-24 h-56 w-56 rounded-full bg-sky/40 blur-3xl" />
            <div className="absolute right-[-8%] top-2 h-64 w-64 rounded-full bg-teal/25 blur-3xl" />
          </motion.div>

          <div className="section-shell relative grid items-center gap-10 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="inline-flex items-center gap-2 rounded-full bg-sky/70 px-4 py-2 text-sm font-semibold text-navy">
                <ShieldCheck size={16} />
                Trusted 5.0 Star Dental Care in Thrissur
              </p>
              <h1 className="mt-5 font-heading text-4xl leading-tight text-navy sm:text-5xl lg:text-6xl">
                Premium Dental Care for Your Entire Family
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-700 sm:text-lg">
                Expert treatment with state-of-the-art technology and a compassionate,
                personalized approach near SOBHA CITY, Puzhakkal.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#appointment"
                  className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-teal"
                >
                  Book an Appointment
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-teal px-6 py-3 text-sm font-semibold text-teal transition hover:bg-teal hover:text-white"
                >
                  Explore Our Services
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="glass-card rounded-3xl border border-white/70 p-8 shadow-soft"
            >
              <div className="rounded-2xl bg-beige p-6">
                <h2 className="font-heading text-3xl text-navy">Providing holistic dental care for you and your family.</h2>
                <div className="mt-6 grid gap-4 text-sm text-slate-700">
                  <p className="flex items-center gap-3">
                    <Star size={16} className="text-teal" />
                    5.0/5 Google rating with patient-loved outcomes
                  </p>
                  <p className="flex items-center gap-3">
                    <CalendarClock size={16} className="text-teal" />
                    Accepting new patients and flexible appointment support
                  </p>
                  <p className="flex items-center gap-3">
                    <Clock3 size={16} className="text-teal" />
                    Open daily until 8 PM for convenient care access
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-20">
          <div className="section-shell">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              className="font-heading text-4xl text-navy"
            >
              Why Patients Choose Riverstone
            </motion.h2>
            <p className="mt-4 max-w-2xl text-slate-700">
              Compassionate care with advanced dentistry, designed to deliver long-term oral health and confidence.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {highlightCards.map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    whileHover={{ y: -6 }}
                    className="rounded-2xl bg-sky p-6 shadow-soft"
                  >
                    <div className="inline-flex rounded-xl bg-white p-2 text-teal">
                      <Icon size={22} />
                    </div>
                    <h3 className="mt-4 font-heading text-2xl text-navy">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-700">{item.copy}</p>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="services" className="bg-white/80 py-20">
          <div className="section-shell">
            <h2 className="font-heading text-4xl text-navy">Comprehensive Dental Services</h2>
            <p className="mt-4 max-w-3xl text-slate-700">
              From preventive checkups to advanced restorative procedures, every treatment plan is custom-built for comfort and outcomes.
            </p>

            <div className="mt-12 space-y-5">
              {serviceCards.map((service, index) => (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                  className="grid overflow-hidden rounded-3xl border border-sky/70 bg-white shadow-soft lg:grid-cols-5"
                >
                  <div className="flex items-center bg-sky/60 p-8 lg:col-span-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-teal">Service {index + 1}</p>
                      <h3 className="mt-2 font-heading text-3xl text-navy">{service.title}</h3>
                    </div>
                  </div>
                  <div className="p-8 lg:col-span-3">
                    <p className="leading-7 text-slate-700">{service.copy}</p>
                    <ul className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-3">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="rounded-lg bg-beige px-3 py-2">
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <a href="#appointment" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal">
                      Learn More
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-20">
          <div className="section-shell">
            <h2 className="font-heading text-4xl text-navy">Words from Our Patients</h2>
            <p className="mt-4 text-slate-700">5.0 average rating from Google reviews and growing trust in the community.</p>

            <div
              className="mt-10 rounded-3xl bg-beige p-8 shadow-soft"
              onMouseEnter={() => setIsSliderPaused(true)}
              onMouseLeave={() => setIsSliderPaused(false)}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonials[activeTestimonial].name}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35 }}
                  className="border-l-4 border-teal pl-6"
                >
                  <div className="mb-3 flex gap-1 text-teal">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} fill="currentColor" />
                    ))}
                  </div>
                  <p className="max-w-3xl text-lg italic leading-8 text-slate-700">"{testimonials[activeTestimonial].quote}"</p>
                  <p className="mt-4 font-semibold text-navy">{testimonials[activeTestimonial].name}</p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex gap-2">
                {testimonials.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    aria-label={`Go to testimonial ${index + 1}`}
                    onClick={() => setActiveTestimonial(index)}
                    className={`h-2.5 w-10 rounded-full transition ${
                      index === activeTestimonial ? 'bg-teal' : 'bg-sky'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="appointment" className="bg-sky/45 py-20">
          <div className="section-shell grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-4xl text-navy">Book Your Appointment</h2>
              <p className="mt-4 max-w-lg leading-7 text-slate-700">
                Share your treatment preference and contact details. We will reach out shortly to confirm your visit.
              </p>
              <div className="mt-8 space-y-3 text-sm text-slate-700">
                <p className="flex items-center gap-3">
                  <Phone size={17} className="text-teal" />
                  <a href="tel:+918921068644" className="font-semibold text-navy">
                    089210 68644
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <MapPin size={17} className="text-teal" />
                  Near SOBHA CITY, Puzhakkal, Thrissur, Kerala 680553
                </p>
              </div>
            </div>

            <form onSubmit={submitForm} className="rounded-3xl bg-white p-7 shadow-soft" noValidate>
              <div className="grid gap-4">
                <label className="text-sm font-medium text-navy">
                  Full Name *
                  <input
                    value={formData.name}
                    onChange={(e) => handleInput('name', e.target.value)}
                    className="mt-2 h-11 w-full rounded-lg border border-sky bg-sky/35 px-3 text-sm outline-none transition focus:border-navy"
                  />
                  {errors.name ? <span className="mt-1 block text-xs text-red-600">{errors.name}</span> : null}
                </label>

                <label className="text-sm font-medium text-navy">
                  Phone Number *
                  <input
                    value={formData.phone}
                    onChange={(e) => handleInput('phone', e.target.value)}
                    className="mt-2 h-11 w-full rounded-lg border border-sky bg-sky/35 px-3 text-sm outline-none transition focus:border-navy"
                  />
                  {errors.phone ? <span className="mt-1 block text-xs text-red-600">{errors.phone}</span> : null}
                </label>

                <label className="text-sm font-medium text-navy">
                  Email Address *
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInput('email', e.target.value)}
                    className="mt-2 h-11 w-full rounded-lg border border-sky bg-sky/35 px-3 text-sm outline-none transition focus:border-navy"
                  />
                  {errors.email ? <span className="mt-1 block text-xs text-red-600">{errors.email}</span> : null}
                </label>

                <label className="text-sm font-medium text-navy">
                  Preferred Service *
                  <select
                    value={formData.service}
                    onChange={(e) => handleInput('service', e.target.value)}
                    className="mt-2 h-11 w-full rounded-lg border border-sky bg-sky/35 px-3 text-sm outline-none transition focus:border-navy"
                  >
                    <option value="">Select a service</option>
                    {serviceCards.map((service) => (
                      <option key={service.title} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                  {errors.service ? <span className="mt-1 block text-xs text-red-600">{errors.service}</span> : null}
                </label>

                <label className="text-sm font-medium text-navy">
                  Preferred Date & Time
                  <input
                    type="datetime-local"
                    value={formData.datetime}
                    onChange={(e) => handleInput('datetime', e.target.value)}
                    className="mt-2 h-11 w-full rounded-lg border border-sky bg-sky/35 px-3 text-sm outline-none transition focus:border-navy"
                  />
                </label>

                <label className="text-sm font-medium text-navy">
                  Message / Notes
                  <textarea
                    value={formData.message}
                    onChange={(e) => handleInput('message', e.target.value)}
                    rows={4}
                    className="mt-2 w-full rounded-lg border border-sky bg-sky/35 px-3 py-2 text-sm outline-none transition focus:border-navy"
                  />
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 flex h-11 items-center justify-center rounded-lg bg-navy text-sm font-semibold text-white transition hover:bg-teal disabled:opacity-80"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Appointment Request'}
                </button>

                {submitState !== 'idle' ? (
                  <p
                    className={`rounded-lg px-3 py-2 text-sm ${
                      submitState === 'success' ? 'bg-teal/15 text-navy' : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {submitMessage}
                  </p>
                ) : null}
              </div>
            </form>
          </div>
        </section>

        <section id="about" className="bg-beige/70 py-20">
          <div className="section-shell">
            <h2 className="font-heading text-4xl text-navy">About the Clinic</h2>
            <p className="mt-4 max-w-3xl text-slate-700">
              Riverstone Dental Care was built to combine advanced dentistry with warm, family-first care. We focus on comfort, transparency, and measurable treatment outcomes.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {team.map((member) => (
                <motion.article
                  key={member.name}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl bg-white p-6 shadow-soft"
                >
                  <h3 className="font-heading text-2xl text-navy">{member.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-teal">{member.role}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-700">{member.bio}</p>
                </motion.article>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-sky/70 bg-white p-6">
              <h3 className="font-heading text-2xl text-navy">Facilities & Community Impact</h3>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                Digital diagnostics, modern sterilization protocols, and patient education initiatives support safer treatment and stronger long-term oral health in the local community.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-sky/40 py-20">
          <div className="section-shell grid gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-sky bg-white shadow-soft">
              <iframe
                title="Riverstone Dental Care Location"
                src="https://www.google.com/maps?q=Near+SOBHA+CITY,+Puzhakkal,+Thrissur,+Kerala+680553&output=embed"
                className="h-[340px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="rounded-3xl bg-white p-7 shadow-soft">
              <h2 className="font-heading text-4xl text-navy">Visit Riverstone Dental Care</h2>
              <div className="mt-6 space-y-4 text-sm leading-7 text-slate-700">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-1 text-teal" size={18} />
                  Near SOBHA CITY, Puzhakkal, Thrissur, Kerala 680553
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="text-teal" size={18} />
                  <a className="font-semibold text-navy" href="tel:+918921068644">
                    089210 68644
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Clock3 className="text-teal" size={18} />
                  Open until 8 PM
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Near+SOBHA+CITY,+Puzhakkal,+Thrissur,+Kerala+680553"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal"
              >
                Get Directions
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-navy py-12 text-white">
        <div className="section-shell grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="font-heading text-2xl">Riverstone Dental Care</h3>
            <p className="mt-3 max-w-md text-sm leading-7 text-white/85">
              Take care of your smile, we take care of you. Premium, patient-focused dental care for families in Thrissur.
            </p>
          </div>

          <div>
            <h4 className="font-semibold">Quick Links</h4>
            <div className="mt-3 flex flex-col gap-2 text-sm text-white/85">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="transition hover:text-sky">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold">Contact</h4>
            <div className="mt-3 space-y-2 text-sm text-white/85">
              <p>Near SOBHA CITY, Puzhakkal, Thrissur, Kerala 680553</p>
              <p>
                <a href="tel:+918921068644" className="transition hover:text-sky">
                  089210 68644
                </a>
              </p>
              <p>Open until 8 PM</p>
            </div>
          </div>
        </div>

        <div className="section-shell mt-8 border-t border-white/20 pt-6 text-xs text-white/70">
          <p>© {new Date().getFullYear()} Riverstone Dental Care. All rights reserved.</p>
        </div>
      </footer>

      <WhatsAppButton name={formData.name} phone={formData.phone} service={formData.service} datetime={formData.datetime} />

      <a
        href="#home"
        className="fixed bottom-5 right-5 rounded-full bg-navy p-3 text-white shadow-soft transition hover:bg-teal"
        aria-label="Scroll to top"
      >
        <Sparkles size={16} />
      </a>
    </div>
  )
}

export default App
