import { OkPacketParams } from 'mysql2';
import { Role, UnauthorizedError } from '../3-models/enums';
import { UserModel } from '../3-models/user-model';
import { dal } from '../2-utils/dal';
import { cyber } from '../2-utils/cyber';
import { CredentialModel } from '../3-models/credentials-model';
import { threadCpuUsage } from 'node:process';
import { ResourceNotFoundError, ValidationError } from '../3-models/errors';
import { appConfig } from '../2-utils/app-config';
import axios from 'axios';

class UserService {

    private async verifyCaptchaToken(captchaToken: string): Promise<void> {

        // Create parameters to send to google:
        const params = new URLSearchParams();
        params.append("secret", appConfig.recaptchaSecretKey); // Secret key.
        params.append("response", captchaToken); // The frontend captcha token (response from google)

        // Ask google if user is a human or a bot:
        const response = await axios.post(appConfig.recaptchaUrl, params);

        // Get success:
        const success = response.data.success; // true --> user is a human.

        // If not a human:
        if(!success) throw new ValidationError("You failed the ReCAPTCHA test.");
    }

    // Check if the email is already exist in database:
    private async verifyFreeEmail(email: string): Promise<void> {

        const sql = "select * from users where email = ?";
        const values = [email];
        const users = await dal.execute(sql, values) as UserModel[];
        if(users.length > 0) throw new ValidationError("Email already taken.")
    }

    
    public async register(user: UserModel) {

        // Validation:
        user.validate();
        this.verifyCaptchaToken(user.captchaToken);
        await this.verifyFreeEmail(user.email);

        // Raise validation error if there is already such email in db.

        // Create sql:
        user.password = cyber.hash(user.password);
        user.roleId = Role.User;
        const sql = "insert into users(firstName, lastName, email, password, roleId) values(?,?,?,?,?)";
        const values = [user.firstName, user.lastName, user.email, user.password, user.roleId];

        // Execute:
        const info: OkPacketParams = await dal.execute(sql, values) as OkPacketParams;
        user.id = info.insertId!;

        // Generate token:
        const token = cyber.generateToken(user);
        return token;
    }

    // Login: 
    public async login(credentials: CredentialModel): Promise<string> {

        // Validate:
        credentials.validate();

        // Create sql:
        credentials.password = cyber.hash(credentials.password);
        const sql = "select * from users where email = ? and password = ?"; // Prepared Statement
        const values = [credentials.email, credentials.password];
        
        // Security issue - SQL Injection:
        // const sql = `select * from users where email = '${credentials.email}'  and password = '${credentials.password}'`;

        // Execute:
        // const users = await dal.execute(sql, values) as UserModel[];
        const users = await dal.execute(sql, values) as UserModel[];

        // Extract user:
        const user = users[0];

        if(!user) throw new UnauthorizedError("Incorrect email or password");

        // Generate token:
        const token = cyber.generateToken(user);
        return token;
    }

    public async getOneUser(id: number): Promise<UserModel> {

        // Create sql:
        const sql = "select * from users where id = ?";
        const values = [id];

        // Execute:
        const users = await dal.execute(sql, values) as UserModel[];

        // Extract user:
        const user = users[0];

        //if no such user:
        if(!user) throw new ResourceNotFoundError(id);

        // Remove password:
        delete (user as any).password;

        // Return user:
        return user;
    }

}

export const userService = new UserService();