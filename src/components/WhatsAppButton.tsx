type Props = {
  name?: string
  phone?: string
  service?: string
  datetime?: string
}

export default function WhatsAppButton({ name, phone, service, datetime }: Props) {
  const phoneNumber = '918921068644' // clinic WhatsApp number (India)

  const messageParts = [
    'Hello Riverstone Dental Care,',
    name ? `My name is ${name}.` : '',
    phone ? `My phone: ${phone}.` : '',
    service ? `I'd like to book: ${service}.` : 'I would like to book an appointment.',
    datetime ? `Preferred: ${datetime}.` : '',
    'Please contact me to confirm the appointment. Thank you!',
  ].filter(Boolean)

  const encoded = encodeURIComponent(messageParts.join(' '))
  const waLink = `https://wa.me/${phoneNumber}?text=${encoded}`

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-20 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] p-3 shadow-lg transition hover:scale-95"
    >
      <svg viewBox="0 0 24 24" width="24" height="24" fill="white" aria-hidden>
        <path d="M20.52 3.48A11.88 11.88 0 0012 0C5.373 0 .04 5.333.04 11.92c0 2.096.55 4.15 1.6 5.96L0 24l6.32-1.62a11.9 11.9 0 005.68 1.48c6.627 0 11.96-5.333 11.96-11.92 0-3.2-1.25-6.2-3.44-8.38zM12 21.82c-1.75 0-3.45-.46-4.96-1.33l-.36-.21-3.75.96.98-3.63-.22-.37A9.03 9.03 0 012.94 11.9c0-4.96 4.05-9 9.06-9 2.42 0 4.69.94 6.41 2.65a8.95 8.95 0 012.66 6.28c0 4.97-4.05 9.02-9.06 9.02z" />
        <path d="M17.34 14.08c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.28-.7.88-.86 1.06-.16.18-.32.2-.59.07-1.6-.74-2.64-1.46-3.72-3.28-.28-.47.28-.44.8-1.46.09-.16.04-.3-.02-.42-.06-.11-.61-1.48-.84-2.03-.22-.53-.45-.46-.62-.47-.16-.01-.35-.01-.54-.01-.18 0-.46.06-.7.28-.24.22-.92.9-.92 2.2 0 1.3.94 2.56 1.07 2.74.13.18 1.86 2.88 4.52 3.93 1.43.61 2.55.98 3.43 1.25.96.3 1.46.26 2.01.16.61-.12 1.6-.65 1.82-1.28.22-.63.22-1.17.15-1.28-.06-.11-.24-.18-.51-.32z" />
      </svg>
    </a>
  )
}
