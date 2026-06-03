import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import StateDetails from "./pages/states/statedetail";
import Navbar from "./components/Navbar";
import StatesPage from "./pages/states/state";
import PlaceDetails from "./pages/Placedetails/placedetails";
import About from "./components/About";
import Footer from "./components/Footer";
import Categories from "./categories/categories";
import CategoryDetails from "./categories/categoriesdetail";

export default function App() {
  return (
    <>
      {" "}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/state/:name" element={<StateDetails />} />
        <Route path="/states" element={<StatesPage />} />
        <Route path="/place/:name" element={<PlaceDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/category/:category" element={<CategoryDetails />} />
      </Routes>
      <Footer />
    </>
  );
}
