import { BrowserRouter } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import 'bootstrap-icons/font/bootstrap-icons.css';

function App() {
  return (
    <BrowserRouter>
      {/* 1. This wrapper is the secret to a sticky-bottom footer. 
          'd-flex flex-column' stacks items vertically.
          'min-vh-100' makes sure the app is AT LEAST 100% of the screen height. 
      */}
      <div className="d-flex flex-column min-vh-100 m-0 p-0 w-100">
        
        {/* HEADER: Full width, fixed to top */}
        <Header />

        {/* MAIN CONTENT: 'flex-grow-1' forces this middle section to stretch, 
            pushing the Footer all the way down. 
        */}
        <main className="flex-grow-1">
          {/* Notice how the "container" is ONLY around your page content, NOT the header or footer */}
          <div className="container mt-5 pt-4">
            <h1>Home Page</h1>
          </div>
        </main>

        {/* FOOTER: Full width (because it's outside the container), 
            and stuck to the bottom (thanks to flex-grow-1 above it). 
        */}
        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;