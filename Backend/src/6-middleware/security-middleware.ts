import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../3-models/errors"; // Make sure UnauthorizedError is exported from errors.ts, or replace with the correct exported error class, e.g. import { ClientError } from "../3-models/errors";
import { cyber } from "../2-utils/cyber";
import striptags from "striptags";


class SecurityMiddleware {

    // verify legal token:
    public verifyToken(request: Request, response: Response, next: NextFunction): void {

        // extract toke:
        // authorization: bearer the-token...
        // const authorization = request.headers.authorization;
        // const token = authorization?.substring(7)!;

        // extract token:
        const token = cyber.extractToken(request);

        // if token not legal
        if (!cyber.verifyToken(token)) {
            next(new UnauthorizedError("you are not logged in"));
            return;
        }

        // all is good:
        next();
    }

    // verify admin :
    public verifyAdmin(request: Request, response: Response, next: NextFunction): void {

        // extract toke:
        // authorization: bearer the-token...
        // const authorization = request.headers.authorization;
        // const token = authorization?.substring(7)!;

        // extract token:
        const token = cyber.extractToken(request);


        // if user i son admin
        if (!cyber.verifyAdmin(token)) {
            next(new UnauthorizedError("you are not authorized"));
            return;
        }

        // all is good:
        next();
    }

    // prevent xss attack:
    public preventXss(request: Request, response: Response, next: NextFunction): void {

        // run on body object:
        for (const prop in request.body) {
            const value = request.body[prop];
            if (typeof value === "string") {
                request.body[prop] = striptags(value); // <script>something</script> --> something
            }
        }

        next(); // continue the request.
    }

    // verify admin :
    public verifyMe(request: Request, response: Response, next: NextFunction): void {

        // // extract toke:
        // // authorization: bearer the-token...
        // const authorization = request.headers.authorization;
        // const token = authorization?.substring(7)!;

        // extract token:
        const token = cyber.extractToken(request);

        // get token userId:
        const tokenUserId = cyber.getTokenUserId(token);
        const routeId = +request.params.id;

        // if not the same:
        if (tokenUserId !== routeId) {
            next(new UnauthorizedError("you are not authorized"));
            return;
        }

        // all is good:
        next();
    }
}

export const securityMiddleware = new SecurityMiddleware();