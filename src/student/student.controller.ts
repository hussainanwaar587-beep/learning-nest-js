import { Student, StudentSchema } from './schema/student.schema.js';
import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { StudentService } from './student.service.js';

@Controller('student')
export class StudentController {
    constructor(private readonly studentService:StudentService) {}

    @Post()
    async create(@Body() data: Partial<Student>) {
        return this.studentService.createStudent(data);
    }

    @Get()
    async getAll() {
        return this.studentService.getAllStudents();
    }

    @Get(':id')
    async getOne(@Param('id') id: string) {
        return this.studentService.getStudentById(id);
    }

    @Put(':id')
    async update(
        @Param('id') id: string,
        @Body() data: Partial<Student>
    ) {
        console.log("id:", {id, data});
        return this.studentService.updateStudent(id, data)
    }

    @Patch(':id')
    async patch(
        @Param('id') id: string,
        @Body() data: Partial<Student>
    ) {
        return this.studentService.patchStudent(id, data)
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
        return this.studentService.deleteStudent(id);
    }
}
