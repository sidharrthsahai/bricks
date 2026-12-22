import profile from './data/profile.json';
import Background from './components/Background.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CommandPalette from './components/CommandPalette.jsx';

export default function App() {
  return (
    <>
      <Background />
      <Nav profile={profile} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Projects projects={profile.projects} />
        <Experience items={profile.experience} />
        <Skills skills={profile.skills} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
      <CommandPalette profile={profile} />
    </>
  );
}
