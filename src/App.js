import { Routes, Route } from "react-router-dom";
import Main from "@/routes/Main.js";
import Making from "@/routes/Making.js";
import Footer from "@/common/Footer.js";
import ScrollToTop from "./components/ScrollToTop";
import "@/App.scss";
import { AuthProvider } from "@/context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <div className="container">
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/making" element={<Making />} />
            <Route path="*" element={<Main />} />
          </Routes>
        </main>
        <ScrollToTop />
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
