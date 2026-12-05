import { MapPin } from 'lucide-react';
import { ComingSoonButton } from '@/components/common/ComingSoonButton/ComingSoonButton';
import { SocialIconLink, socialItems } from '@/components/common/SocialLinks/SocialLinks';
import { navLinks } from '@/content/navigation';
import { contatos } from '@/content/contatos';
import { footerContent as content } from '@/content/footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { emailLinkProps } from '@/lib/contact';
import { CostSimulator } from './CostSimulator';
import './footer.css';

const channels = [
  { label: 'WhatsApp', comingSoon: contatos.redes.whatsapp.emBreve },
  { label: 'Instagram', href: contatos.redes.instagram.href },
  { label: 'E-mail', href: emailLinkProps.href, onClick: emailLinkProps.onClick },
];

export function Footer() {
  const revealRoot = useScrollReveal();

  return (
    <footer ref={revealRoot} className="site-footer" aria-labelledby="footer-title">
      <div className="footer-container">
        <div className="footer-heading" data-reveal>
          <p className="footer-eyebrow">{content.eyebrow}</p>
          <h2 id="footer-title">{content.title}</h2>
          <p>{content.description}</p>
        </div>

        <div className="footer-grid">
          {content.cards.map((card, index) => (
            <article
              key={card.id}
              className={`footer-card footer-card-${card.id}`}
              data-reveal
              data-reveal-delay={index % 2 === 1 ? 90 : 0}
            >
              <div className="footer-art" aria-hidden="true">
                {card.id === 'contato' && (
                  <div className="footer-conversation">
                    {content.conversation.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </div>
                )}
                {card.imageUrl && (
                  <img
                    src={card.imageUrl}
                    alt=""
                    width={1024}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>
              <div className="footer-card-top">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <span className="footer-card-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
              <div className="footer-card-copy">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                {card.id === 'dor' && (
                  <div className="footer-evidence">
                    <small>{content.evidence.text}</small>
                    <a href={content.evidence.url} target="_blank" rel="noopener noreferrer">
                      {content.evidence.label} <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                )}
                {card.id === 'contato' && channels.length > 0 && (
                  <nav className="footer-channels" aria-label={content.channelsLabel}>
                    {channels.map((channel) =>
                      channel.comingSoon ? (
                        <ComingSoonButton
                          key={channel.label}
                          label={channel.label}
                          message={channel.comingSoon}
                          className="footer-channel-btn"
                        >
                          {channel.label} <span aria-hidden="true">↗</span>
                        </ComingSoonButton>
                      ) : (
                        <a
                          key={channel.label}
                          href={channel.href}
                          onClick={channel.onClick}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {channel.label} <span aria-hidden="true">↗</span>
                        </a>
                      ),
                    )}
                  </nav>
                )}
              </div>
              {card.id === 'simulador' && <CostSimulator />}
            </article>
          ))}
        </div>

        <div className="footer-bottom">
          <div className="footer-bar">
            <a href="#inicio" className="footer-brand" aria-label="merva, voltar ao início">
              <img src="/brand/merva-simbolo.svg" width={44} height={28} alt="" loading="lazy" />
              <span>{content.logoText}</span>
            </a>
            <ul className="footer-social" aria-label={content.socialLabel}>
              {socialItems.map((item) => (
                <li key={item.key}>
                  <SocialIconLink item={item} className="" />
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-legal">
            <p>
              © {new Date().getFullYear()} {content.rights}
              <br />
              {content.cnpj}
              <br />
              <span className="footer-location">
                <MapPin aria-hidden="true" size={13} />
                {content.location}
              </span>
            </p>
            <nav aria-label={content.navLabel}>
              {navLinks.map((link) => (
                <a key={link.id} href={`#${link.id}`}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
