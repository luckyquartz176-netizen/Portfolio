import PageActions from '../components/shared'
import './ProjectsPage.css'

function ProjectsPage() {
  return (
    <section className="projects-page" aria-labelledby="projects-title">
      <h1 id="projects-title">Projects</h1>
      <PageActions showContact label="Contact" />
    </section>
  )
}

export default ProjectsPage
