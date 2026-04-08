import joi, { required } from "joi";
import { ValidationError } from "./errors";

export class CredentialModel {

    public email: string;
    public password: string;

    public constructor(credentials: CredentialModel) {
        this.email = credentials.email;
        this.password = credentials.password;
    }

    // Validation....
        private static schema = joi.object({
            // email: joi.string().email(),
            email: joi.string().required().min(5).max(100),
            password: joi.string().required().min(2).max(30),
        });
    
        public validate(): void {
            const result = CredentialModel.schema.validate(this);
            if(result.error) throw new ValidationError(result.error.message);
        }
}