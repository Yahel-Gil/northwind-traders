import { NavLink } from "react-router-dom";
import "./UserMenu.css";
import { useSelector } from "react-redux";
import { AppState } from "../../../Redux/AppState";
import { UserModel } from "../../../Models/UserModel";
import { userService } from "../../../Services/UserService";

export function UserMenu() {

    const user = useSelector<AppState, UserModel>(state => state.user)
    
    function logout() {
        userService.logOut();
}

return (
    <div className="UserMenu">

        {user && <div>
            <span>Hello {user.firstName} {user.lastName} | </span>
            <NavLink to={"/users/details/" + user.id}> ℹ️ | </NavLink>
            <NavLink to="/home" onClick={logout}>Logout</NavLink>
        </div>}

        {!user && <div>
            <span>Hello Guest | </span>
            <NavLink to="/register">Register</NavLink>
            <span> | </span>
            <NavLink to="/login">Login</NavLink>
        </div>}

    </div>
);
}