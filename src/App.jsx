import React, { useState } from 'react';
import './App.css';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import Home from './sections/Home';
import About from './sections/About';
import Education from './sections/Education';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      {!showSplash && (
        <div className="app">
          <Navbar />
          <main>
            <Home />
            <About />
            <Education />
            <Projects />
            <Skills />
            <Contact />
          </main>
        </div>
      )}
    </>
  );
}

export default App;