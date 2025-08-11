import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Shop from "./pages/shop"
import Header from "./components/header"

function App() {
  return <>
  <Header />
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/shop" element={<Shop />} />
  </Routes>
  </>
}

export default App
