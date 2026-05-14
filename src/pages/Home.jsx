import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import Achievements from '../components/Achievements';
import Coaching from '../components/Coaching';
import Testimonials from '../components/Testimonials';
import Tours from '../components/Tours';
import MediaGallery from '../components/MediaGallery';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <Skills />
      <Achievements />
      <Coaching />
      <Testimonials />
      <Tours />
      <MediaGallery />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
