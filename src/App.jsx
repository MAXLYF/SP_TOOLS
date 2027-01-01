import React from 'react';
import { Routes, Route } from 'react-router-dom';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ScrollRevealInit from './components/ScrollRevealInit';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductCategoryPage from './pages/ProductCategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import Catalogue from './pages/Catalogue';
import UnderConstruction from './components/UnderConstruction';
import DealerEnquiry from './pages/DealerEnquiry';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <div className="site-wrapper">
      <ScrollToTop />
      <ScrollRevealInit />
      <TopBar />
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:categorySlug" element={<ProductCategoryPage />} />
          <Route path="/products/:categorySlug/:productId" element={<ProductDetailPage />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route
            path="/catalogue/under-construction"
            element={
              <UnderConstruction
                seoTitle="Digital Catalogue Updating — CARBRIX | SP TOOLS"
                breadcrumbItems={[
                  { label: 'Catalogue', to: '/catalogue' },
                  { label: 'Under Construction' }
                ]}
                kicker="UNDER CONSTRUCTION"
                title="Our Digital Catalogue Is Being Updated!"
                message="We are preparing detailed product information to serve you better. Please check back soon."
                buttonLabel="Back to Catalogue"
                buttonTo="/catalogue"
              />
            }
          />
          <Route path="/dealer-enquiry" element={<DealerEnquiry />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
