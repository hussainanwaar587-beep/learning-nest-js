import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
    private readonly users = [{id: 1, name: "Ali", age: 5}, {id: 2, name: "Sultan", age: 8}, {id: 3, name: "Fatima", age: 10}];

    getUser() {
        return this.users;
    }

    getUserById(id: number) {
        const found = this.users.find((user) => user.id === id);
        return found || "No user found";
    }

    // createUser()
}
