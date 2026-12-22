import { Link } from 'react-router-dom'
import './shared.css'

function PageActions({ showWork = false, showContact = false, label = 'Page actions' }) {
  if (!showWork && !showContact) return null

  return (
    <nav className="page-actions" aria-label={label}>
      {showWork && (
        <Link className="page-actions__button page-actions__button--primary" to="/projects">
          See my work
        </Link>
      )}
      {showContact && (
        <Link className="page-actions__button page-actions__button--secondary" to="/contacts">
          Contact me
        </Link>
      )}
    </nav>
  )
}

export default PageActions
