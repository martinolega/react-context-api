import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

function DefaultLayout() {
    return(
        <>
        <header className="header bg-white width-100">
            <Navbar />
        </header>
        <main className="mt-70">
            <Outlet />
        </main>
        {/* <footer>Footer</footer> */}
        </>
    )
}

export default DefaultLayout;