import { UserDto } from './dto/user.dto.js';
import { UserService } from './user.service.js';
import { Body, Controller, Delete, Get, Param, Patch, Post, Put, ParseIntPipe } from '@nestjs/common';

@Controller('user')
export class UserController {
    constructor(private readonly userService:UserService) {}

    @Get()
    getUser() {
        return this.userService.getAllUsers();
    }

    @Get(':id')
    getUserById(@Param('id', ParseIntPipe) id: number) {
        return this.userService.getUserById(Number(id));
    }

    @Post()
    createUser(@Body() createUserDto: UserDto) {
        return this.userService.createUser(createUserDto)
    }

    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UserDto) {
        return this.userService.updateUser(id, updateUserDto)
    }

    @Patch(':id')
    patch(@Param('id', ParseIntPipe) id:number, @Body() patchUserDto: Partial<UserDto>) {
        return this.userService.patchUser(id, patchUserDto)
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.userService.deleteUser(id);
    }

}
