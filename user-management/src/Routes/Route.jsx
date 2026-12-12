import { BrowserRouter, Routes, Route } from "react-router"
import Nav from "../Routes/Nav"
import Dashboard from '../Dashboard';
import Users from '../Users';
import { Profile } from "../Components/Profile";



export default function AppRoutes() {
    return <>
        <BrowserRouter>
            <Nav />
            
            <Routes>
                <Route path="/" element={<Dashboard/>}></Route>
                <Route path="Users" element={<Users/>}></Route>
                <Route path="Profile" element={<Profile/>}></Route>
            </Routes>

        </BrowserRouter>
    </>
}

