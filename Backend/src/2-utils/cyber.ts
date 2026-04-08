import { SignOptions } from "jsonwebtoken";
import { UserModel } from "../3-models/user-model";
import jwt from "jsonwebtoken";
import { appConfig } from "./app-config";
import { Role } from "../3-models/enums";
import crypto from "crypto";
import { Request } from "express";

// util for login and register:
class Cyber {

    public hash(plainText: string): string {

        // sha: secure hashing algorithm
        // hmac: hash based message authentication code:

        // hash without salting
        // const hashText = crypto.createHash("sha512").update(plainText).digest("hex");

        // hash with salting:
        const hashText = crypto.createHmac("sha512", appConfig.hashSalt).update(plainText).digest("hex");

        return hashText;
    }

    public generateToken(user: UserModel): string {

        // remove password:
        delete (user as any).password;

        // create payload:
        const payload = { user };

        // create options:
        const options: SignOptions = { expiresIn: "3h" };

        // generate token:
        const token = jwt.sign(payload, appConfig.jwtSecret, options);

        // return token:
        return token;
    }

    // extract token:
    public extractToken(request: Request): string {
        // extract toke:
        // authorization: bearer the-token...
        const authorization = request.headers.authorization;
        const token = authorization?.substring(7)!;
        return token;
    }

    // verify legal token:
    public verifyToken(token: string): boolean {
        try {
            if (!token) return false;
            jwt.verify(token, appConfig.jwtSecret);
            return true;
        }

        catch (err: any) {
            return false;
        }
    }

    // verify admin:
    public verifyAdmin(token: string): boolean {
        try {
            if (!token) return false;
            jwt.verify(token, appConfig.jwtSecret);
            const payload = jwt.decode(token) as { user: UserModel };
            const user = payload.user;
            return user.roleId === Role.Admin;
        }

        catch (err: any) {
            return false;
        }

    }

    // get user id from token:
    public getTokenUserId(token: string): number {
        try {
            const payload = jwt.decode(token) as { user: UserModel };
            const user = payload.user;
            return user.id;
        }
        catch {
            return 0;
        }
    }



}
export const cyber = new Cyber();