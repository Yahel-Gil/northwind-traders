import { EmployeeModel, IEmployeeModel } from "../3-models/employee-model";
import { ResourceNotFoundError, ValidationError } from "../3-models/errors";

class EmployeeService {

    public async getAllEmployees(): Promise<IEmployeeModel[]> {
        const employees = await EmployeeModel.find().exec();
        return employees;
    }

    public async getOneEmployee(_id: string): Promise<IEmployeeModel> {

        const employee = await EmployeeModel.findById(_id).exec();
        if(!employee) throw new ResourceNotFoundError(_id);
        return employee!;
    }

    // Add employee:
    public async addEmployee(employee: IEmployeeModel): Promise<IEmployeeModel> {
        const error = employee.validateSync();
        if (error) throw new ValidationError(error.message);
        const dbEmployee = await employee.save();
        return dbEmployee;
    }

    // Update employee:
    public async updateEmployee(employee: IEmployeeModel): Promise<IEmployeeModel> {
        const error = employee.validateSync();
        if (error) throw new ValidationError(error.message);
        const dbEmployee = await EmployeeModel.findByIdAndUpdate(employee._id, employee, { returnOriginal: false }).exec(); // { returnOriginal: false }
        if (!dbEmployee) throw new ResourceNotFoundError(employee._id.toString());
        return dbEmployee!;
    }

    // Delete employee:
    public async deleteEmployee(_id: string): Promise<void> {
        const dbEmployee = await EmployeeModel.findByIdAndDelete(_id, { returnOriginal: false }).exec(); // { returnOriginal: false }
        if (!dbEmployee) throw new ResourceNotFoundError(_id);
    }

    // More queries:
    public async getSomeEmployees(): Promise<IEmployeeModel[]> {

        // select * from employees
        // const employees = await EmployeeModel.find().exec();
        
        // select * from employees where country = "USA"
        // const employees = await EmployeeModel.find({ country: "USA" }).exec();

        // // select * from employees where country = "USA" and city = 'seattle'
        // const employees = await EmployeeModel.find({ country: "USA", city: "Seattle" }).exec();

        // // select * from employees where city = 'seattle' or city: 'Redmond'
        // const employees = await EmployeeModel.find({ $or: [{city: "Seattle"}, {city: "Redmond"}] }).exec();

        // // select * from employees where city in ('seattle', 'Redmond')
        // const employees = await EmployeeModel.find({ city: { $in: ["Seattle", "Redmond"] } }).exec();

        // select _id, firstName, lastName from employees
        // const employees = await EmployeeModel.find({}, ["firstName", "lastName"]).exec();

        // // select firstName, lastName from employees
        // const employees = await EmployeeModel.find({}, ["-_id", "firstName", "lastName"]).exec();

        // // select * employees order by birthDate
        // const employees = await EmployeeModel.find({}, {}, { sort: "birthDate" }).exec();

        // select * employees order by birthDate desc
        // const employees = await EmployeeModel.find({}, {}, { sort: "-birthDate" }).exec();

        // select _id, firstName, lastName, city, birthDate from employees where country = "USA" order by city
        const employees = await EmployeeModel.find(
            { country: "USA" },
            ["firstName", "lastName", "city", "birthDate"],
            { sort: "city" }
        ).exec();

        return employees;
    }
}

export const employeeService = new EmployeeService();