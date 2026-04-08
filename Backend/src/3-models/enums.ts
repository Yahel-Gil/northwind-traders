export enum StatusCode {
    Ok = 200,
    Created = 201, 
    NoContent = 204, 
    BadRequest = 400,
    Unauthorized = 401, 
    NotFound = 404,
    InternalServerError = 500
}

export enum Role {
    Admin = 1,
    User = 2 
}

export class ClientError extends Error {
    public constructor(public statusCode: StatusCode, message: string) {
        super(message);
    }
}

export class UnauthorizedError extends ClientError {
    public constructor(message: string) {
        super(StatusCode.Unauthorized, message);
    }
}