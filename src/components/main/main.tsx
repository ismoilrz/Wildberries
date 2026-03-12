import React from "react"
import { Route, Routes } from "react-router-dom"
import Home from "../../pages/home/home"
import Cart from "../../pages/cart/cart"

interface MainProps {
  search: string;
}

const Main: React.FC<MainProps> = ({ search }) => {
  return (
    <>
        <Routes>
          <Route path='/' element={<Home search={search} />} />
          <Route path="/savat" element={<Cart />} />
        </Routes>
    </>
  )
}

export default Main