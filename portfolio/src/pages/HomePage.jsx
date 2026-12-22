import codeImage from '../assets/code.jpg'
import PageActions from '../components/shared'
import './HomePage.css'

function HomePage() {
  return (
    <section className="home" aria-labelledby="home-title">
      <div className="home__main">
        <div className="home__visual">
          <div className="home__identity">
            <h1 className="home__name" id="home-title">
              <span className="home__highlight">Alex Otieno</span>
            </h1>
          </div>
          <img
            className="home__image"
            src={codeImage}
            alt="A close-up view of code on a computer screen"
          />
        </div>

        <div className="home__intro">
          <p className="home__eyebrow">Hello, and welcome</p>
          <p>
            I'm <span className="home__highlight">Alex Otieno</span>, a creative{' '}
            <span className="home__highlight">full-stack web developer</span> who enjoys
            building modern, responsive, and user-friendly applications. I love learning
            new technologies, solving problems, and turning ideas into functional digital
            experiences.
          </p>
          <p>
            I'm always improving my skills and exploring new ways to create meaningful
            solutions through technology.
          </p>
        </div>
      </div>

      <PageActions showWork showContact label="Explore my portfolio" />
    </section>
  )
}

export default HomePage
