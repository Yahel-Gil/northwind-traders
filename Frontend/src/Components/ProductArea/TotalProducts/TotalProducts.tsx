import { useSelector } from "react-redux";
import "./TotalProducts.css";
import { AppState } from "../../../Redux/AppState";

export function TotalProducts() {


   const count = useSelector<AppState, number>(state => state.products.length);


    return (
        <div className="TotalProducts">

			<p>TotalProducts Component: {count}</p>


        </div>
    );
}
