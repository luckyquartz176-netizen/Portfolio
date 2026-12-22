import logo from '../assets/logo.png'
import './footer.css'

function Footer() {
  return (
    <footer className="footer">
      <img className="footer__logo" src={logo} alt="" />
      <div className="footer__credit">
        <p>Designed and developed by: Alex Otieno .O.</p>
        <p>
          Email: <a href="mailto:luckyquartz176@gmail.com">luckyquartz176@gmail.com</a>
        </p>
      </div>
      <img className="footer__logo" src={logo} alt="" />
    </footer>
  )
}

export default Footer
