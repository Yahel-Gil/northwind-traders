import { useSelector } from "react-redux";
import "./TotalSuppliers.css";
import { AppState } from "../../../Redux/AppState";

export function TotalSuppliers() {

    const count = useSelector((state: AppState) => state.suppliers.length);


    return (
        <div className="TotalSuppliers">

			<p>Total Suppliers: {count}</p>

        </div>
    );
}
