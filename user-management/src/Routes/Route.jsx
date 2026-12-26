import { BrowserRouter, Routes, Route } from "react-router"
import { lazy, Suspense } from "react"
import Nav from "../Routes/Nav"
import Dashboard from '../Dashboard';
import Users from '../Users';
import { Profile } from "../Components/Profile";
import { About } from "../Components/About";
import { BuyNow } from "../Components/BuyNow";
const Products = lazy(()=>import ("../Components/Products"))


export default function AppRoutes() {
    return <>
        <BrowserRouter>
            <Nav />
            <Routes>
                <Route path="/" element={<Dashboard/>}></Route>
                <Route path="users" element={<Users/>}></Route>
                <Route path="products" element={
                    <Suspense fallback={<p>Products are loading.....❤️</p>}>
                        <Products/>
                    </Suspense>
                }></Route>
                <Route path="products/:id" element={<BuyNow/>}></Route>
                <Route path="profile" element={<Profile/>}></Route>
                <Route path="about" element={<About />}></Route>
            </Routes>
        </BrowserRouter>
    </>
}

