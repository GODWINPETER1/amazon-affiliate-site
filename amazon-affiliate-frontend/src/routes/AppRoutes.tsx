import BooksPage from "@/pages/Books";
import Fitness from "@/pages/Fitness";
import Home from "@/pages/Home";
import { BrowserRouter , Routes , Route } from "react-router";

export default function AppRoutes() {

    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/books" element={<BooksPage/>}/>
                <Route path="/fitness" element={<Fitness/>}/>
            </Routes>
        
        </BrowserRouter>
    )
}