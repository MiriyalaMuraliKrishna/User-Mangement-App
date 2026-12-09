import { BrowserRouter, Routes, Route } from "react-router"
import Nav from "../Components/Nav"
import Dashboard from '../Dashboard';
import Users from '../Users';



export default function AppRoutes() {
    return <>
        <BrowserRouter>
            <Nav />
            
            <Routes>
                <Route path="/" element={<Dashboard/>}></Route>
                <Route path="Users" element={<Users/>}></Route>
            </Routes>

        </BrowserRouter>
    </>
}

