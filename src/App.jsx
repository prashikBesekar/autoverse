import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Listing from "./pages/Listing"
import VehicleDetail from "./pages/VehicleDetail"
import NotFound from "./pages/NotFound"

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vehicles" element={<Listing />} />
          <Route path="/vehicles/:id" element={<VehicleDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}