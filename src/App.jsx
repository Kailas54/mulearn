import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Team from './components/Team';
import Contact from './components/Contact';

const App = () => {
  return (
    <Router>
      <Layout>
        <Hero />
        <About />
        <Events />
        <Gallery />
        <Team />
        <Contact />
      </Layout>
    </Router>
  );
};

export default App;
