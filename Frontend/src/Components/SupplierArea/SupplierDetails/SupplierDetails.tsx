import { useEffect, useState } from "react";
import "./SupplierDetails.css";
import { SupplierModel } from "../../../Models/SupplierModel";
import { useNavigate, useParams } from "react-router-dom";
import { supplierService } from "../../../Services/SupplierService";
import { notify } from "../../../Utils/Notify";

export function SupplierDetails() {

    const [ supplier, setSupplier ] = useState<SupplierModel>();
    const params = useParams();
    const navigate = useNavigate();
    const id = Number(params.suppId);


    useEffect(() => {
        supplierService.getOneSupplier(id)
            .then(supplier => setSupplier(supplier))
            .catch(err => notify.error(err));
    }, [])

    function navigateToEdit() {
        navigate("/suppliers/edit/" + id)
    }

    async function deleteMe(){
        try{
            const sure = confirm("Are you sure?")
            if(!sure) return;
            await supplierService.deleteSupplier(id);
            notify.success("Supplier has been deleted");
            navigate("/suppliers");
        }
        catch(err: any){
            notify.error(err.message);
        }

    }
    


    return (
        <div className="SupplierDetails">

			<h3>Company: {supplier?.company}</h3>
            <h3>Country: {supplier?.country}</h3>
            <h3>City: {supplier?.city}</h3>
            <h3>Address: {supplier?.address}</h3>
            <h3>Phone: {supplier?.phone}</h3>
            <img src={supplier?.imageUrl} />
            <br></br>

            <button onClick={navigateToEdit}>Edit</button>
            <button onClick={deleteMe}>Delete</button>

        </div>
    );
}
