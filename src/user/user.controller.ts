import { UserService } from './user.service.js';
import { Body, Controller, Get, Param } from '@nestjs/common';

@Controller('user')
export class UserController {
    constructor(private readonly userService:UserService) {}

    @Get()
    getUser() {
        return this.userService.getUser();
    }

    @Get(':id')
    getUserById(@Param('id') id: string) {
        return this.userService.getUserById(Number(id))
    }
}
