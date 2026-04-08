import { useEffect, useState } from "react";
import "./EditEmployee.css";
import { useForm } from "react-hook-form";
import { EmployeeModel } from "../../../Models/EmployeeModel";
import { useNavigate, useParams } from "react-router-dom";
import { employeeService } from "../../../Services/EmployeeService";
import { notify } from "../../../Utils/Notify";

export function EditEmployee() {

    const [imageUrl, setImageUrl] = useState<string>("");
    const { register, handleSubmit, setValue } = useForm<EmployeeModel>();
    const navigate = useNavigate();
    const params = useParams();
    const id = Number(params.empId);

    useEffect(() => {
        employeeService.getOneEmployee(id)
            .then(employee => {
                setValue("firstName" , employee.firstName);
                setValue("lastName" , employee.lastName);
                setValue("title" , employee.title);
                setValue("country" , employee.country);
                setValue("city" , employee.city);
                setValue("birthDate" , employee.birthDate);
                setImageUrl(employee.imageUrl!);
            })
            .catch(err => notify.error(err));
    }, [])

    async function send(employee:EmployeeModel) {
        try {
            employee.id = id;
            employee.image = (employee.image as unknown as FileList)[0];
            await employeeService.editEmployee(employee);
            notify.success("Employee has been updated.");
            navigate("/employees/details/" + id);
        }
    
    catch(err: any) {
        notify.error(err);
    }
}

    return (
        <div className="EditEmployee">

            <form onSubmit={handleSubmit(send)}>

                <label>First Name: </label>
                <input type="text" {...register("firstName")} />

                 <label>Last Name: </label>
                 <input type="text" {...register("lastName")} />

                 <label>Title: </label>
                 <input type="text" {...register("title")} />

                 <label>Country: </label>
                 <input type="text" {...register("country")} />

                 <label>City: </label>
                 <input type="text" {...register("city")} />

                 <label>Birth date: </label>
                 <input type="text" {...register("birthDate")} />

                 <label>Image: </label>
                 <input type="file" {...register("image")} />

                 <img src={imageUrl} />

                 <button>Update</button>


            </form>
			

        </div>
    );
}
