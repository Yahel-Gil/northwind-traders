import { useForm } from "react-hook-form";
import { EmployeeModel } from "../../../Models/EmployeeModel";
import "./AddEmployee.css";
import { employeeService } from "../../../Services/EmployeeService";
import { notify } from "../../../Utils/Notify";
import { useNavigate } from "react-router-dom";

export function AddEmployee() {

    const { register, handleSubmit } = useForm<EmployeeModel>()
    const navigate = useNavigate();

    async function send(employee: EmployeeModel) {
       
        try{
            employee.image = (employee.image as unknown as FileList)[0];
            console.log(employee);
            await employeeService.addEmployee(employee);
            notify.success("Employee has been added.");
            navigate("/employees")
        }
        catch(err: any) {
            notify.error(err)
        }
    }


    return (
        <div className="AddEmployee">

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

                 <button>Add</button>


            </form>

        </div>
    );
}

