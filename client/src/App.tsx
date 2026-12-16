import Header from "./component/Header";
import Footer from "./component/Footer";
import SoilInputPage from "./page/SoilInputPage";

import "./App.css";

function App() {
  return (
    <div className="min-h-screen w-full flex flex-col">
      <Header />
      <SoilInputPage />
      <Footer />
    </div>
  );
}

export default App;
