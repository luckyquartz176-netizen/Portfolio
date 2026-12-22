import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import Header from './components/header'
import Footer from './components/footer'
import HomePage from './pages/HomePage.jsx'
import SkillsPage from './pages/SkillsPage.jsx'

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

function Page({ title }) {
  return <h1>{title}</h1>
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/projects" element={<Page />} />
          <Route path="/contacts" element={<Page />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
