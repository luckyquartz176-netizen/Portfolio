import { NavLink } from 'react-router-dom'
import logo from '../assets/logo.png'
import './header.css'

const navigationItems = [
    { label: 'Home', to: '/' },
    { label: 'Skills', to: '/skills' },
    { label: 'Projects', to: '/projects' },
    { label: 'Contacts', to: '/contacts' },
]

function Header() {
    return (
        <header className="header">
            <NavLink className="header__logo" to="/" aria-label="Go to home page">
                <img src={logo} alt="Portfolio logo" />
            </NavLink>

            <nav className="header__nav" aria-label="Main navigation">
                {navigationItems.map(({ label, to }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === '/'}
                        className={({ isActive }) =>
                            `header__link${isActive ? ' header__link--active' : ''}`
                        }
                    >
                        {label}
                    </NavLink>
                ))}
            </nav>

            <span className="header__availability">
                <span className="header__availability-dot" aria-hidden="true" />
                Available for opportunities
            </span>
        </header>
    )
}

export default Header
