import { ResourceNotFoundError, ValidationError } from "../3-models/errors";
import { ISupplierModel, SupplierModel } from "../3-models/supplier-model";

class SupplierService {

    // Get all suppliers:
    public async getAllSuppliers(): Promise<ISupplierModel[]> {
        const suppliers = await SupplierModel.find().populate("country").exec();
        return suppliers;
    }

    // Get one supplier:
    public async getOneSupplier(_id: string): Promise<ISupplierModel> {
            const supplier = await SupplierModel.findById(_id).exec();
            if(!supplier) throw new ResourceNotFoundError(_id);
            return supplier!;
        }
    
    // Add supplier:
        public async addSupplier(supplier: ISupplierModel): Promise<ISupplierModel> {
            const error = supplier.validateSync();
            if (error) throw new ValidationError(error.message);
            const dbSupplier = await supplier.save();
            return dbSupplier;
        }

    // Update supplier:
    public async updateEmployee(supplier: ISupplierModel): Promise<ISupplierModel> {
            const error = supplier.validateSync();
            if (error) throw new ValidationError(error.message);
            const dbSupplier = await SupplierModel.findByIdAndUpdate(supplier._id, supplier, { returnOriginal: false }).exec(); // { returnOriginal: false }
            if (!dbSupplier) throw new ResourceNotFoundError(supplier._id.toString());
            return dbSupplier!;
        }

    // Delete employee:
        public async deleteSupplier(_id: string): Promise<void> {
            const dbSupplier = await SupplierModel.findByIdAndDelete(_id, { returnOriginal: false }).exec(); // { returnOriginal: false }
            if (!dbSupplier) throw new ResourceNotFoundError(_id);
        }

}

export const supplierService = new SupplierService();