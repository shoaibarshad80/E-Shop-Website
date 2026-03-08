import { BrowserRouter } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import CategorySections from "./components/CategorySections";
import DealsAndOffers from "./components/DealsAndOffers";
import RecommendedItems from "./components/RecommendedItems";
import ExtraServices from "./components/ExtraServices";

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100 m-0 p-0 w-100" style={{ backgroundColor: '#f7f8fa' }}> 
        <Header />
        <main className="flex-grow-1">    
          {/* 1. HERO SECTION */}
          <div className="container mt-3 pt-3">
            <Hero />
          </div>

          {/* 2. DEALS AND OFFERS (The Timer Section) */}
          <div className="container mt-5">
             <DealsAndOffers />
          </div>
        

          {/* 3. CATEGORY SECTIONS (Home & Electronics) */}
          <div className="container mt-4 mb-5">
            <CategorySections />

          </div>
             <div className="container mt-5">
              <RecommendedItems />
          </div>
           <div className="container mt-5 mb-5">
              <ExtraServices />
          </div>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;