import { Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import Welcome from "./pages/Welcome"
import Home from "./pages/Home"
import Search from "./pages/Search"
import Explore from "./pages/Explore"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />

      <Route
        path="/home"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />

      <Route
        path="/search"
        element={
          <Layout>
            <Search />
          </Layout>
        }
      />

      <Route
        path="/explore"
        element={
          <Layout>
            <Explore />
          </Layout>
        }
      />
    </Routes>
  )
}