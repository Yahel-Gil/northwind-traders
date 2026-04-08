import { useEffect, useState } from "react";
import "./SuppliersList.css";
import { SupplierModel } from "../../../Models/SupplierModel";
import { supplierService } from "../../../Services/SupplierService";
import { SupplierCard } from "../SupplierCard/SupplierCard";

export function SuppliersList() {


    const [suppliers, setSuppliers] = useState<SupplierModel[]>([]);

    useEffect(() => {
        supplierService.getAllSuppliers()
            .then(suppliers => setSuppliers(suppliers))
            .catch(err => err.message);
    }, [])


    return (
        <div className="SuppliersList">

            {suppliers.map(supp => <SupplierCard key={supp.id} supplier={supp} />)}

        </div>
    );
}
