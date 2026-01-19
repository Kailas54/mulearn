import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Statistics from './components/Statistics';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Team from './components/Team';
import Community from './components/Community';
import Contact from './components/Contact';

const App = () => {
  return (
    <Router>
      <Layout>
        <Hero />
        <About />
        <Statistics />
        <Events />
        <Gallery />
        <Team />
        <Community />
        <Contact />
      </Layout>
    </Router>
  );
};

export default App;
