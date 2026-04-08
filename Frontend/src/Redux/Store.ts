import { configureStore } from "@reduxjs/toolkit";
import { AppState } from "./AppState";
import { productSlice } from "./ProductSlice";
import { employeeSlice } from "./EmployeeSlice";
import { userSlice } from "./UserSlice";
import { supplierSlice } from "./SupplierSlice";



export const store = configureStore<AppState>({
    reducer: {
        user: userSlice.reducer,
        products: productSlice.reducer, //Connect AppState products to our slice.
        employees: employeeSlice.reducer,
        suppliers: supplierSlice.reducer,
    }
});