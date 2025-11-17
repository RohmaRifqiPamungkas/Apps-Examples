import { HttpException, Inject, Injectable } from "@nestjs/common";
import { WINSTON_MODULE_PROVIDER } from "nest-winston";
import { PrismaService } from "src/common/prisma.service";
import { ValidationService } from "src/common/validation.service";
import { Logger } from "winston";
import { RegisterUserRequest, UserResponse } from "src/model/user.model";
import { userValidation } from "./user.validation";
import * as bcrypt from 'bcrypt';

@Injectable({})
export class UserService {
    register(request: RegisterUserRequest) {
        throw new Error("Method not implemented.");
    }
    constructor(
        private validationService: ValidationService,
        @Inject(WINSTON_MODULE_PROVIDER) private logger: Logger,
        private prismaService: PrismaService,
    ) { }

    async registerUser(request: RegisterUserRequest): Promise<UserResponse> {
        this.logger.info(`Registering new user: ${JSON.stringify(request)}`);
        const registerRequest = this.validationService.validate(
            userValidation.REGISTER,
            request,
        ) as RegisterUserRequest;
        const totalUserWithSameUsername = await this.prismaService.user.count({
            where: {
                username: registerRequest.username,
            },
        });

        if (totalUserWithSameUsername != 0){
            throw new HttpException('Username already exists', 400);
        }

        registerRequest.password = await bcrypt.hash(registerRequest.password, 10);

        const user = await this.prismaService.user.create({
            data: registerRequest,
        });

        return {
            username: user.username,
            name: user.name,
        };
    }
} 