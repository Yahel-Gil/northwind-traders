import { useNavigate } from "react-router-dom";
import { EmployeeModel } from "../../../Models/EmployeeModel";
import "./EmployeeCard.css";

type EmployeeCardProps = {
	employee: EmployeeModel
};

export function EmployeeCard(props: EmployeeCardProps) {

    const navigate = useNavigate();
    function details() {
        navigate("/employees/details/" + props.employee.id);
    }


    return (
        <div className="EmployeeCard" onClick={details}>

            <div>
                <span>{props.employee.firstName}</span>
                <span>{props.employee.lastName}</span>
            </div>

            <div>
                <img src={props.employee.imageUrl} />
            </div>
			

        </div>
    );
}
