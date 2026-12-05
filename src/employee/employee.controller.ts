import { EmployeeService } from './employee.service.js';
import { Controller, Get } from '@nestjs/common';

@Controller('employee')
export class EmployeeController {
    constructor(private readonly employeeService:EmployeeService) {}

    @Get()
    getEmployee() {
        return "Employee data fecthed successfully!";
    }
}
