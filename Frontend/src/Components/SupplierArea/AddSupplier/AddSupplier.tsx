import { useForm } from "react-hook-form";
import "./AddSupplier.css";
import { SupplierModel } from "../../../Models/SupplierModel";
import { useNavigate } from "react-router-dom";
import { supplierService } from "../../../Services/SupplierService";
import { notify } from "../../../Utils/Notify";

export function AddSupplier() {



    const { register , handleSubmit } = useForm<SupplierModel>();
    const navigate = useNavigate();


    async function send(supplier: SupplierModel){

        try{
            supplier.image = (supplier.image as unknown as FileList)[0];
            await supplierService.addSupplier(supplier);
            notify.success("Supplier has been added.")
            navigate("/suppliers")
        }
        catch (err: any) {
            notify.error(err);
        }
    }


    return (
        <div className="AddSupplier">

			<form onSubmit={handleSubmit(send)}>

                <label>Company: </label>
                <input type="text" {...register("company")} required minLength={2}  maxLength={100} />

                <label>Country: </label>
                <input type="text" {...register("country")} required minLength={2}  maxLength={100} />

                <label>City: </label>
                <input type="text" {...register("city")} required minLength={2}  maxLength={100} />

                <label>Address: </label>
                <input type="text" {...register("address")} required minLength={2}  maxLength={100} />

                <label>Phone: </label>
                <input type="text" {...register("phone")} required minLength={2}  maxLength={20} />

                <label>Image: </label>
                <input type="file" {...register("image")} required accept="image/*" />

                <button>Add</button>

            </form>

        </div>
    );
}
