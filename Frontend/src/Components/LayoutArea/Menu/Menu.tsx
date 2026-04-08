import { NavLink } from "react-router-dom";
import "./Menu.css";
import { TotalProducts } from "../../ProductArea/TotalProducts/TotalProducts";
import { AppState } from "../../../Redux/AppState";
import { UserModel } from "../../../Models/UserModel";
import { useSelector } from "react-redux";

export function Menu() {

    const user = useSelector<AppState, UserModel>(state => state.user)

    return (
        <div className="Menu">

            <NavLink to="/home">Home</NavLink>

            <NavLink to="/products" end>Products</NavLink>

            <NavLink to="/products/new">Add Products</NavLink>

            {user && <NavLink to="/top-3-products">Top 3 Products</NavLink>}

            {user?.role === "Admin" && <NavLink to="out-of-stock">Out-of-stock Products</NavLink>}

            <NavLink to="/employees"end>Employees</NavLink>

            <NavLink to="/employees/new">Add Employee</NavLink>

            <NavLink to="/suppliers"end>Suppliers</NavLink>

            <NavLink to="/suppliers/new">Add Suppliers</NavLink>

            <NavLink to="/about">About</NavLink>

            <NavLink to="/ask-ai">Ask AI</NavLink>

            <TotalProducts />
            
        </div>
    );
}

