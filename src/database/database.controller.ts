import { DatabaseService } from './database.service.js';
import { Controller, Get } from '@nestjs/common';

@Controller('database')
export class DatabaseController {
    constructor(private readonly databaseService: DatabaseService) {}

    @Get('status')
    getStatus() {
        return this.databaseService.getStatus();
    }
}
