import { useEffect, useState } from "react";
import "./EditSupplier.css";
import { useForm } from "react-hook-form";
import { SupplierModel } from "../../../Models/SupplierModel";
import { useNavigate, useParams } from "react-router-dom";
import { supplierService } from "../../../Services/SupplierService";
import { notify } from "../../../Utils/Notify";

export function EditSupplier() {

    const [imageUrl, setImageUrl] = useState<string>("");
    const { register, handleSubmit, setValue } = useForm<SupplierModel>();
    const navigate = useNavigate();
    const params = useParams();
    const id = Number(params.suppId);


    useEffect(() => {
        supplierService.getOneSupplier(id)
            .then(supplier => {
                setValue("company", supplier.company);
                setValue("country", supplier.country);
                setValue("city", supplier.city);
                setValue("address", supplier.address);
                setValue("phone", supplier.phone);
                setImageUrl(supplier.imageUrl!);
            })
            .catch(err => notify.error(err));
    }, []);


    async function send(supplier: SupplierModel) {
        try {
            supplier.id = id;
            supplier.image = (supplier.image as unknown as FileList)[0];
            await supplierService.editSupplier(supplier);
            notify.success("Supplier has been updated.");
            navigate("/suppliers/details/" + id)
        }
        catch (err: any) {
            notify.error(err);
        }
    }


    return (
        <div className="EditSupplier">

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
                <input type="file" {...register("image")} accept="image/*" />

                <img src={imageUrl} />

                <button>Update</button>

            </form>

        </div>
    );
}
