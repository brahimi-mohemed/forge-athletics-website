import { useEffect } from "react"
import { Router, Route, Routes } from "react-router-dom"
import { useLocation } from "react-router-dom"

import MainLayout from "./Layouts/MainLayout"

import Home from "./Pages/Home"
import Memberships from "./Pages/Memberships"
import Schedule from "./Pages/Schedule"
import OurStory from "./Pages/OurStory"
import OurTeam from "./Pages/OurTeam"
import Program from "./Pages/Program"
import Contact from "./Pages/Contact"

function App() {

  const {pathname} = useLocation()


  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
    <Routes>
      <Route element={<MainLayout/>}>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/membership" element={<Memberships/>}></Route>
        <Route path="/schedule" element={<Schedule/>}></Route>
        <Route path="/OurStory" element={<OurStory/>}></Route>
        <Route path="/ourTeam" element={<OurTeam/>}></Route>
        <Route path="/program/:slug" element={<Program/>}></Route>
        <Route path="/contact/:type" element={<Contact/>}></Route>
      </Route>
    </Routes>
    </>
  )
}

export default App
