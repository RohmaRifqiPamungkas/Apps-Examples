import { Injectable } from "@nestjs/common";
import { RegisterUserRequest } from "src/model/user.model";
import { ZodType } from "zod";

@Injectable()
export class ValidationService {
    validateRegisterUserRequest(request: RegisterUserRequest) {
        throw new Error("Method not implemented.");
    }
    
    validate<T>(schema: ZodType<T>, data: unknown): T {
        return schema.parse(data);
    }
}