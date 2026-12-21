import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import Header from './components/header'

function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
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
          <Route path="/" element={<Page />} />
          <Route path="/about" element={<Page />} />
          <Route path="/skills" element={<Page />} />
          <Route path="/projects" element={<Page />} />
          <Route path="/contacts" element={<Page />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
