import { Global, Module } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import * as Winston from 'winston';
import { ConfigModule } from '@nestjs/config';
import { ValidationService } from './validation.service';
import { PrismaService } from './prisma.service';

@Global()
@Module({
    imports: [
        WinstonModule.forRoot({
            format: Winston.format.json(),
            transports: [
                new Winston.transports.Console()],
        }),
        ConfigModule.forRoot({
            isGlobal: true,
        })
    ],
    providers: [PrismaService, ValidationService],
    exports: [PrismaService, ValidationService]
})
export class CommonModule { }