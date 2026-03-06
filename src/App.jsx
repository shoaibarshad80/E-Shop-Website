import { BrowserRouter } from "react-router-dom";
import Header from "./components/Header";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <div className="container mt-5">
        <h1>Home Page</h1>
      </div>
    </BrowserRouter>
  );
}

export default App;