import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Shop from "./pages/shop"
import Header from "./components/header"
import CartPage from "./pages/cart"

function App() {
  return <>
  <Header />
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/shop" element={<Shop />} />
    <Route path="/cartPage" element={<CartPage />} />
  </Routes>
  </>
}

export default App
