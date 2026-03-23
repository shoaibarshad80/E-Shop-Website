import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import DealsAndOffers from "./components/DealsAndOffers";
import CategorySections from "./components/CategorySections";
import SupplierForm from "./components/SupplierForm";
import RecommendedItems from "./components/RecommendedItems";
import ExtraServices from "./components/ExtraServices";
import Footer from "./components/Footer";
import ProductListingPage from "./components/ProductListingPage";
import ProductDetailPage from "./components/ProductDetailPage";
import CartPage from "./components/CartPage";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="min-vh-100 d-flex flex-column" style={{ background:'#f7f8fa' }}>

          {/* Header is always shown */}
          <Header />

          {/* Page content */}
          <main className="flex-grow-1">
            <Routes>

              {/* HOME */}
              <Route path="/" element={
                <div className="container-fluid px-4 px-md-5 py-4">
                  <Hero />
                  <DealsAndOffers />
                  <CategorySections />
                  <SupplierForm />
                  <RecommendedItems />
                  <ExtraServices />
                </div>
              } />

              {/* PRODUCT LISTING */}
              <Route path="/listing" element={<ProductListingPage />} />

              {/* PRODUCT DETAIL */}
              <Route path="/product/:id" element={<ProductDetailPage />} />

              {/* CART */}
              <Route path="/cart" element={<CartPage />} />

            </Routes>
          </main>

          {/* Footer always shown, always full width */}
          <Footer />

        </div>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;