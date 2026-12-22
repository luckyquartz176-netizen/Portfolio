import skillsImage from '../assets/skills.png'
import PageActions from '../components/shared'
import './SkillsPage.css'

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React.js',
  'Node.js',
  'Express.js',
  'MySQL',
  'Mongoose',
]

function SkillsPage() {
  return (
    <section className="skills-page" aria-labelledby="skills-title">
      <div className="skills-page__intro">
        <p>
          For nearly three years, since enrolling at Murang'a University of Technology,
          I've had the opportunity to develop both theoretical knowledge and practical
          skills in web development and design.
        </p>
        <p>
          Throughout this journey, I've explored different technologies, worked on
          practical projects, and continuously improved my ability to design and build
          functional, user-friendly web applications.
        </p>
      </div>

      <div className="skills-page__catalog">
        <div className="skills-page__heading">
          <img src={skillsImage} alt="" aria-hidden="true" />
          <h1 id="skills-title">Languages &amp; Technologies</h1>
        </div>

        <ul className="skills-page__grid" aria-label="Languages and technologies">
          {skills.map((skill) => (
            <li className="skills-page__item" key={skill}>
              {skill}
            </li>
          ))}
        </ul>
      </div>

      <PageActions showWork showContact label="Explore my portfolio" />
    </section>
  )
}

export default SkillsPage
