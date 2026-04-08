import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { SupplierModel } from "../Models/SupplierModel";


function initSuppliers(_currentState: SupplierModel[], action: PayloadAction<SupplierModel[]>) {
    const suppliersToInit = action.payload;
    const newState = suppliersToInit;
    return newState;
}


function addSupplier(currentState: SupplierModel[], action: PayloadAction<SupplierModel>) {
    const supplierToAdd = action.payload;
    const newState = [...currentState];
    newState.push(supplierToAdd);
    return newState
}

function deleteSupplier(currentState: SupplierModel[], action: PayloadAction<number>) {
    const idToDelete = action.payload;
    const newState = [...currentState];
    const index = newState.findIndex(supp => supp.id === idToDelete);
    if(index >= 0){
        newState.splice(index, 1); //Delete.
    }
    return newState;
}


function updateSupplier(currentState: SupplierModel[], action: PayloadAction<SupplierModel>) {
    const supplierToUpdate = action.payload;
    const newState = [...currentState];
    const index = newState.findIndex(supp => supp.id === supplierToUpdate.id)
    if(index >= 0){
        newState[index] = supplierToUpdate
    }
    return newState
}


export const supplierSlice = createSlice({
    name: "supplier-slice", 
    initialState: [] as SupplierModel[],  
    reducers: { initSuppliers, addSupplier, deleteSupplier, updateSupplier }
});