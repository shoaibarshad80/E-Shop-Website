import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/cartcontext";

import Header from "./components/header";
import Hero from "./components/hero";
import DealsAndOffers from "./components/dealsandoffers";
import CategorySections from "./components/categorysections";
import SupplierForm from "./components/supplierform";
import RecommendedItems from "./components/recommendeditems";
import ExtraServices from "./components/extraservices";
import Footer from "./components/footer";

import ProductListingPage from "./components/productlistingpage";
import ProductDetailPage from "./components/productdetailpage";
import CartPage from "./components/cartpage";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div
          className="min-vh-100 d-flex flex-column"
          style={{ background: "#f7f8fa" }}
        >
          {/* Header is always shown */}
          <Header />

          {/* Page content */}
          <main className="flex-grow-1">
            <Routes>
              {/* HOME */}
              <Route
                path="/"
                element={
                  <div className="container-fluid px-4 px-md-5 py-4">
                    <Hero />
                    <DealsAndOffers />
                    <CategorySections />
                    <SupplierForm />
                    <RecommendedItems />
                    <ExtraServices />
                  </div>
                }
              />

              {/* PRODUCT LISTING */}
              <Route path="/listing" element={<ProductListingPage />} />

              {/* PRODUCT DETAIL */}
              <Route path="/product/:id" element={<ProductDetailPage />} />

              {/* CART */}
              <Route path="/cart" element={<CartPage />} />
            </Routes>
          </main>

          {/* Footer always shown */}
          <Footer />
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;