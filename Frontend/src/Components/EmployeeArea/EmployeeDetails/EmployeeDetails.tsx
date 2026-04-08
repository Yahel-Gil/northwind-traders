import { useParams, useNavigate } from "react-router-dom";
import "./EmployeeDetails.css";
import { useEffect, useState } from "react";
import { employeeService } from "../../../Services/EmployeeService";
import { EmployeeModel } from "../../../Models/EmployeeModel";
import { notify } from "../../../Utils/Notify";

export function EmployeeDetails() {

    const [employee, setEmployee] = useState<EmployeeModel>();
    const navigate = useNavigate();

    const params = useParams();
    const id = Number(params.empId);

    useEffect(()=>{
        employeeService.getOneEmployee(id)
            .then(employee => setEmployee(employee))
            .catch(err => notify.error(err));
    },[]);

    async function deleteMe() {
        try{
            const sure = confirm("Are you sure?");
            if(!sure) return;
            await employeeService.deleteEmployee(id);
            notify.success("Employee has been deleted");
            navigate("/employees")
        }
        catch(err: any){
            notify.error(err)
        }
    }

    function navigateToEdit() {
        navigate("/employees/edit/" + id)
    }

    return (
        <div className="EmployeeDetails">

			<h3>First name: {employee?.firstName}</h3>
            <h3>Last name: {employee?.lastName}</h3>
            <h3>Title: {employee?.title}</h3>
            <h3>Birth date: {employee?.birthDate}</h3>
            <h3>Country: {employee?.country}</h3>
            <h3>City: {employee?.city}</h3>
            <img src={employee?.imageUrl} />
            <br /> <br />
            <button onClick={deleteMe}>Delete</button>
            <button onClick={navigateToEdit}>Edit</button>

        </div>
    );
}
