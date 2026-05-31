import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import SplashScreen from './components/SplashScreen';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Industries from './pages/Industries';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import Products from './pages/Products';
import Subsidiaries from './pages/Subsidiaries';
import Blog from './pages/Blog';
import Careers from './pages/Careers';

function App() {
  return (
    <>
      <SplashScreen />
      <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="industries" element={<Industries />} />
          <Route path="products" element={<Products />} />
          <Route path="subsidiaries" element={<Subsidiaries />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="contact" element={<Contact />} />
          <Route path="blog" element={<Blog />} />
          <Route path="careers" element={<Careers />} />
        </Route>
      </Routes>
    </Router>
    </>
  );
}

export default App;
