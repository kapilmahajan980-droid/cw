
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Brands from './components/Brands';
import Services from './components/Services';
import FeaturedProjects from './components/FeaturedProjects';
import ProjectDetail from './components/ProjectDetail';
import Work from './components/Work';
import Stats from './components/Stats';
import Story from './components/Story';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <>
            <Header />
            <main>
              <Hero />
              <Services />
              <FeaturedProjects />
              <Brands />
              <Work />
              <Story />
              <Stats />
              <Contact />
            </main>
            <Footer />
          </>
        } />
        <Route path="/projects/:slug" element={
          <>
            <Header />
            <main>
              <ProjectDetail />
            </main>
          </>
        } />
      </Routes>
    </Router>
  );
};

export default App;
