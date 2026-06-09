import React from "react";
import { Routes, Route } from "react-router-dom";

import "./App.css";
import Header from "./components/header/header";
import Home from "./components/home/home";
import About from "./components/about/About";
import Skills from "./components/skills/Skills";
import Services from "./components/services/Services";
import Qualification from "./components/qalification/Qualification";
import Gallery from "./components/gallery/Gallery";
import Contact from "./components/contact/Contact";
import AdminPanel from "./components/admin/AdminPanel";
import WhatsAppButton from "./components/common/WhatsAppButton";

const MainSite = () => (
    <>
        <Header />
        <main className="main">
            <Home />
            <About />
            <Skills />
            <Services />
            <Qualification />
            <Gallery />
            <Contact />
        </main>
        <WhatsAppButton />
    </>
);

function App() {
    return (
        <Routes>
            <Route path="/" element={<MainSite />} />
            <Route path="/admin" element={<AdminPanel />} />
        </Routes>
    );
}

export default App;
