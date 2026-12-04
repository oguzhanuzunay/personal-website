import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/NavBar';
import Contact from './sections/Contact';
import Experience from './sections/Experience';
import FeatureCards from './sections/FeatureCards';
import Footer from './sections/Footer';
import Hero from './sections/Hero';
import ShowcaseSection from './sections/ShowcaseSection';
import TechStack from './sections/TechStack';

const MainContent = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <ShowcaseSection />
      <FeatureCards />
      <Experience />
      <TechStack />
      <Contact />
    </main>
    <Footer />
  </>
);

const App = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate
            to="/en"
            replace
          />
        }
      />
      <Route
        path="/:lang"
        element={<MainContent />}
      />
      <Route path="/tr/index.html" element={<Navigate to="/tr" replace />} />
    </Routes>
  );
};

export default App;
