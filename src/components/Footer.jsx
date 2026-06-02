export default function Footer() {
  const year = new Date().getFullYear()

  const socials = [
    { icon: '/git.png', href: 'https://github.com/zahir-web-developer', label: 'GitHub' },
    { icon: '/icon-linkedin.png', href: 'https://linkedin.com/in/muhammad-zahir-as-sajjad-a90443380', label: 'LinkedIn' },
    { icon: '/icon-whatsapp.png', href: 'https://wa.me/6285283053900', label: 'WhatsApp' },
    { icon: '/mail.png', href: 'mailto:muhammadzahirassajjad@gmail.com', label: 'Email' },
  ]

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <p className="footer-text">
            © {year} <span>Muhammad Zahir As-Sajjad</span>. Built with React
          </p>

          <div className="footer-links">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="footer-link"
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                title={s.label}
              >
                {s.icon.startsWith('/') ? (
                  <img src={s.icon} alt={s.label} style={{ width: '20px', height: '20px', objectFit: 'contain' }} />
                ) : s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
