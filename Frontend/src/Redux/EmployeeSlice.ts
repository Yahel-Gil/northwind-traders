import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { EmployeeModel } from "../Models/EmployeeModel";


//Add employee reducer:
function addEmployee(currentState: EmployeeModel[], action: PayloadAction<EmployeeModel>): EmployeeModel[] {
    const employeeToAdd = action.payload;
    const newState = [...currentState];
    newState.push(employeeToAdd);
    return newState;
}

//Update employee reducer:
function updateEmployee(currentState: EmployeeModel[], action: PayloadAction<EmployeeModel>): EmployeeModel[] {
    const employeeToUpdate = action.payload;
    const newState = [...currentState];
    const index = newState.findIndex(p => p.id === employeeToUpdate.id);
    if(index >= 0) newState[index] = employeeToUpdate;
    return newState;
}

//Delete employee reducer:
function deleteEmployee(currentState: EmployeeModel[], action: PayloadAction<number>): EmployeeModel[] {
    const idToDelete = action.payload
    const newState = [...currentState];
    const index = newState.findIndex(p => p.id === idToDelete);
    if(index >= 0) {
        newState.splice(index, 1);
    }
    return newState;
}

//Init employees reducer:
function initEmployees(_currentState: EmployeeModel[], action: PayloadAction<EmployeeModel[]>): EmployeeModel[] {
    const employeesToInit = action.payload;
    const newState = employeesToInit;
    return newState
}





export const employeeSlice = createSlice({
    name: "employee-slice",
    initialState: [] as EmployeeModel[],
    reducers: { addEmployee, updateEmployee, deleteEmployee, initEmployees }
})