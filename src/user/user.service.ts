import { UserDto } from './dto/user.dto.js';
import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './interfaces/user.interface.js';

@Injectable()
export class UserService {
    private readonly users: User[] = [
        { id: 1, name: 'Ali', age: 5 },
        { id: 2, name: 'Sultan', age: 8 },
        { id: 3, name: 'Fatima', age: 10 },
    ];
    private nextId = 4;

    getAllUsers(): User[] {
        return this.users;
    }

    getUserById(id: number): User {
        const user = this.users.find((user) => user.id === id);
        if (!user) throw new NotFoundException('User not found');
        return user;
    }

    createUser(createUserDto: UserDto): User {
        const newUser: User = {
            id: this.nextId++,
            ...createUserDto,
        };
        this.users.push(newUser);
        return newUser;
    }

    updateUser(id: number, updateUserDto: UserDto): User {
        const index = this.users.findIndex((user) => user.id === id);
        if (index === -1) throw new NotFoundException('User not found');
        this.users[index] = { id, ...updateUserDto };
        return this.users[index];
    }

    patchUser(id: number, patchUserDto: Partial<UserDto>): User {
        const user = this.getUserById(id);
        Object.assign(user, patchUserDto, { id });
        return user;
    }

    deleteUser(id: number): User {
        const index = this.users.findIndex((user) => user.id === id);
        if (index === -1) throw new NotFoundException('User not found');
        const [deletedUser] = this.users.splice(index, 1);
        return deletedUser;
    }
}