import Header from "./component/Header";
import Footer from "./component/Footer";
import SoilInputPage from "./page/SoilInputPage";

import "./App.css";

function App() {
  const PORT = 3000
  const baseLink = `http://localhost:${PORT}`

  return (
    <div className="min-h-screen w-full flex flex-col">
      <Header />
      <SoilInputPage baseLink={baseLink} />
      <Footer />
    </div>
  );
}

export default App;
