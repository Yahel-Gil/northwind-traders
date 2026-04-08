import { useNavigate } from "react-router-dom";
import { SupplierModel } from "../../../Models/SupplierModel";
import "./SupplierCard.css";

type SupplierCardProps = {
    supplier: SupplierModel
};

export function SupplierCard(props: SupplierCardProps) {
    
    const navigae = useNavigate();
    
    function details() {
        navigae("/suppliers/details/" + props.supplier.id);
    }

    return (
        <div className="SupplierCard" onClick={details}>

			<div>
                <span>{props.supplier.company}</span>
                <span>{props.supplier.country}</span>
            </div>

            <div>
                <img src={props.supplier.imageUrl} />
            </div>

        </div>
    );
}
