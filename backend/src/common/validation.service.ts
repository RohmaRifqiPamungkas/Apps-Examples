import { Injectable } from "@nestjs/common";
import { RegisterUserRequest } from "src/model/user.model";
import { ZodType } from "zod";

@Injectable()
export class ValidationService {
    validateRegisterUserRequest(request: RegisterUserRequest) {
        throw new Error("Method not implemented.");
    }
    validate<T>(zodType: ZodType<T>, data:T): T {
        return zodType.parse(data);
    }
}