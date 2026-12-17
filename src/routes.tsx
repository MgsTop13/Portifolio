import { BrowserRouter, Route, Routes } from "react-router";

import App from "./App";

export default function Rotas(){
    return(
        <BrowserRouter>
            <Routes>
                <Route element={<App />} path="/" />
                
            </Routes>
        </BrowserRouter>
    )
}