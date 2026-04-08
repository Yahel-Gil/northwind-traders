import axios from "axios";
import { EmployeeModel } from "../Models/EmployeeModel";
import { appConfig } from "../Utils/AppConfig";
import { store } from "../Redux/Store";
import { employeeSlice } from "../Redux/EmployeeSlice";

class EmployeeService {
	
    public async getAllEmployees(): Promise<EmployeeModel[]>{


        if(store.getState().employees.length > 0) {
            return store.getState().employees;
        }

        const response = await axios.get<EmployeeModel[]>(appConfig.employeesUrl);
        const employees = response.data;

        const action = employeeSlice.actions.initEmployees(employees);
        store.dispatch(action);

        return employees;
    }


    public async getOneEmployee(id: number): Promise<EmployeeModel> {

        const employee = store.getState().employees.find(p => p.id === id);
        if(employee) {
            return employee;
        }

        
        const response = await axios.get<EmployeeModel>(appConfig.employeesUrl + id);
        const dbEmployee = response.data;
        return dbEmployee;
    }

    //Delete employee
    public async deleteEmployee(id: number): Promise<void>{

        await axios.delete(appConfig.employeesUrl + id);

        const action = employeeSlice.actions.deleteEmployee(id);
        store.dispatch(action);
    }

    //Add employee
    public async addEmployee(employee: EmployeeModel): Promise<void> {
        
        const myFormData = new FormData();
        myFormData.append("firstName", employee.firstName?.toString()!);
        myFormData.append("lastName", employee.lastName?.toString()!);
        myFormData.append("title", employee.title?.toString()!);
        myFormData.append("country", employee.country?.toString()!);
        myFormData.append("city", employee.city?.toString()!);
        myFormData.append("birthDate", employee.birthDate?.toString()!);
        myFormData.append("image", employee.image!);

        const response = await axios.post<EmployeeModel>(appConfig.employeesUrl, myFormData);
        const dbEmployee = response.data;

        if(store.getState().employees.length > 0) {
            const action = employeeSlice.actions.addEmployee(dbEmployee);
            store.dispatch(action);
        }
    }

    //Update employee
    public async editEmployee(employee: EmployeeModel): Promise<void> {

        const myFormData = new FormData();
        myFormData.append("firstName", employee.firstName?.toString()!);
        myFormData.append("lastName", employee.lastName?.toString()!);
        myFormData.append("title", employee.title?.toString()!);
        myFormData.append("country", employee.country?.toString()!);
        myFormData.append("city", employee.city?.toString()!);
        myFormData.append("birthDate", employee.birthDate?.toString()!);
        myFormData.append("image", employee.image!);

        const response = await axios.put<EmployeeModel>(appConfig.employeesUrl + employee.id, myFormData);
        const dbEmployee = response.data;
        
        const action = employeeSlice.actions.updateEmployee(dbEmployee);
        store.dispatch(action);

    }


}

export const employeeService = new EmployeeService();
