import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import Header from './components/header'
import Footer from './components/footer'
import HomePage from './pages/HomePage.jsx'
import SkillsPage from './pages/SkillsPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import ConatctsPage from './pages/ContactsPage.jsx'

function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contacts" element={<ConatctsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
