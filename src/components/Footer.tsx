import { Link } from 'react-router-dom'
import '../styles/footer.css'
import { Flower, Yarn } from './Art'
import { YarnBall } from './ShopDecor'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from './InstagramGallery'
import { YOUTUBE_URL } from './YouTubeShorts'

const PHONE = '7846948818'
const EMAIL = 'caracrochet1@gmail.com'

const ICONS = {
  youtube: <><rect x="2" y="5" width="20" height="14" rx="4.500" /><path d="m10 9 5 3-5 3Z" fill="currentColor" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5.500" /><circle cx="12" cy="12" r="4.200" /><circle cx="17.300" cy="6.700" r="1.200" fill="currentColor" stroke="none" /></>,
  phone: <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  email: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>,
  pin: <><path d="M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.500" /></>,
}

function Logo({ name }: { name: keyof typeof ICONS }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ICONS[name]}</svg>
}

export default function Footer() {
  return (
    <footer className="ft">
      <Yarn className="ft-yarn" />
      <Flower className="ft-flower ft-flower-a" />
      <Flower className="ft-flower ft-flower-b" color="#ff8fc4" />
      <div className="wrap ft-grid">
        <div>
          <p className="ft-brand"><YarnBall className="ft-ball" />Cara Crochets</p>
          <p>Handcrafted with love.</p>
          <ul className="ft-social">
            <li><a className="ft-instagram" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label={`Instagram, ${INSTAGRAM_HANDLE}`} title="Instagram"><Logo name="instagram" /></a><span>Instagram</span></li>
            <li><a className="ft-youtube" href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" aria-label="YouTube, CARA CROCHET" title="YouTube"><Logo name="youtube" /></a><span>YouTube</span></li>
            <li><a href={`tel:+91${PHONE}`} aria-label={`Call ${PHONE}`} title="Call"><Logo name="phone" /></a><span>Call</span></li>
            <li><a href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`} title="Email"><Logo name="email" /></a><span>Email</span></li>
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul className="ft-links">
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/#story">Our story</Link></li>
            <li><Link to="/web-development">Web development</Link></li>
          </ul>
        </nav>
        <div>
          <h2>Get in touch</h2>
          <ul className="ft-contact">
            <li><Logo name="pin" />Bhubaneswar</li>
            <li><Logo name="phone" /><a href={`tel:+91${PHONE}`}>{PHONE}</a></li>
            <li><Logo name="email" /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
          <p className="ft-small">As listed on caracrochets.com.</p>
        </div>
      </div>
      <p className="wrap ft-demo">A design preview by Animesh Ray. Demo prices, sample analytics, simulated checkout.</p>
    </footer>
  )
}
