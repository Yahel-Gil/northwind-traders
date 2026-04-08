import axios from "axios";
import { SupplierModel } from "../Models/SupplierModel";
import { appConfig } from "../Utils/AppConfig";
import { store } from "../Redux/Store";
import { supplierSlice } from "../Redux/SupplierSlice";

class SupplierService {

    public async getAllSuppliers(): Promise<SupplierModel[]> {

        // check if there its suppliers at the global state:
        if(store.getState().suppliers.length > 0) {
            return store.getState().suppliers;
        }

        //Get suppliers from DataBase:
        const response = await axios.get<SupplierModel[]>(appConfig.suppliersUrl);
        const suppliers = response.data;

        //Put Suppliers at global state:
        const action = supplierSlice.actions.initSuppliers(suppliers);
        store.dispatch(action);

        //Return the suppliers to the component
        return suppliers;
    }

    public async getOneSupplier(id: number): Promise<SupplierModel> {   

        //Check if supplier is in the global state:
        const supplier = store.getState().suppliers.find(supp => supp.id === id);
        if(supplier){
            return supplier;
        }

        //Bring from Data Base:
        const response = await axios.get<SupplierModel>(appConfig.suppliersUrl + id);
        const dbSupplier = response.data;
        return dbSupplier;
    }


    public async addSupplier(supplier: SupplierModel): Promise<void> {

        const myFormData = new FormData();
        myFormData.append("company", supplier.company!);
        myFormData.append("country", supplier.country!);
        myFormData.append("city", supplier.city!);
        myFormData.append("address", supplier.address!);
        myFormData.append("phone", supplier.phone!);
        myFormData.append("image", supplier.image!);

        const response = await axios.post<SupplierModel>(appConfig.suppliersUrl, myFormData);
        const dbSupplier = response.data;
        
        if(store.getState().suppliers.length > 0){
            const action = supplierSlice.actions.addSupplier(dbSupplier);
            store.dispatch(action);
        }
    }


    public async editSupplier(supplier: SupplierModel): Promise<void> {

        const myFormData = new FormData();
        myFormData.append("company", supplier.company!);
        myFormData.append("country", supplier.country!);
        myFormData.append("city", supplier.city!);
        myFormData.append("address", supplier.address!);
        myFormData.append("phone", supplier.phone!);
        myFormData.append("image", supplier.image!);

        const response = await axios.put<SupplierModel>(appConfig.suppliersUrl + supplier.id, myFormData);
        const dbSupplier = response.data;

        const action = supplierSlice.actions.updateSupplier(dbSupplier);
        store.dispatch(action);
    }


    public async deleteSupplier(id: number): Promise<void> {

        await axios.delete(appConfig.suppliersUrl + id);

        const action = supplierSlice.actions.deleteSupplier(id);
        store.dispatch(action);

    }

}

export const supplierService = new SupplierService();