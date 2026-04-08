import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProductModel } from "../Models/ProductModel";

// Add product reducer:

function addProduct(currentState: ProductModel[], action: PayloadAction<ProductModel>): ProductModel[] {
    const productToAdd = action.payload;
    const newState = [...currentState]; //Duplicating currentState.
    newState.push(productToAdd);
    return newState;
}

function updateProduct(currentState: ProductModel[], action: PayloadAction<ProductModel>): ProductModel[] {
    const productToUpdate = action.payload; //Get the product to update.
    const newState = [...currentState];
    const index = newState.findIndex(p => p.id === productToUpdate.id);
    if(index >= 0) newState[index] = productToUpdate;
    return newState
}

function deleteProduct(currentState: ProductModel[], action: PayloadAction<number>): ProductModel[] {
    const idToDelete = action.payload;
    const newState = [...currentState];
    const index = newState.findIndex(p => p.id === idToDelete); //find index to delete.
    if(index >= 0){
        newState.splice(index, 1); //Delete.
    }
    return newState;
}

function initProducts(_currentState: ProductModel[], action: PayloadAction<ProductModel[]>): ProductModel[] {
    const productsToInits = action.payload;
    const newState = productsToInits;
    return newState;
}



export const productSlice = createSlice({
    name: "product-slice", 
    initialState: [] as ProductModel[],  
    reducers: { addProduct, updateProduct, deleteProduct, initProducts }
});