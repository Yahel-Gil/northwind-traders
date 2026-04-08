import { EmployeeModel } from "../Models/EmployeeModel";
import { ProductModel } from "../Models/ProductModel";
import { SupplierModel } from "../Models/SupplierModel";
import { UserModel } from "../Models/UserModel";


//Type declaring which data resides in the global state:
export type AppState = {
    products: ProductModel[];
    employees: EmployeeModel[];
    user: UserModel;
    suppliers: SupplierModel[];
};

