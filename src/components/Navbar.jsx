import { NavLink, Link } from "react-router-dom";
import { useBudgetProvider } from "../context/BudgetContext";


function Navbar() {
    const links = [
        {
            name: "Homepage",
            path: "/",
        },
        {
            name: "About",
            path: "/about",
        },
        {
            name: "Products",
            path: "/products"
        },
    ];

    function changeBudgetMode()
    {
        const curBudgetMode = budgetMode;
        const newBudgetMode = !budgetMode;
        setBudgetMode(newBudgetMode);
    }

    const{budgetMode, setBudgetMode} = useBudgetProvider();

    const logo = "https://fakestoreapi.com/icons/logo.png";

    return (
        <>
            <nav className="navbar navbar-expand-lg d-flex justify-content-center container">
                <div className="d-flex justify-content-between">
                    <Link className="navbar-brand" to="/">
                        <img className="height-50" src={logo} alt="Logo" />
                    </Link>
                    <div className="collapse navbar-collapse d-flex justify-content-between">
                        <div className="navbar-nav">
                            {links.map((link, index) => {
                                return (
                                    <NavLink
                                        key={index}
                                        className="nav-link"
                                        aria-current="page"
                                        to={link.path}
                                    >
                                        {link.name}
                                    </NavLink>
                                )
                            })}
                        </div>
                        <div>
                            <button
                            className="btn btn-primary"
                            onClick={changeBudgetMode}>
                                {budgetMode ? "Turn off budget mode" : "Turn on budget mode"}</button>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar;