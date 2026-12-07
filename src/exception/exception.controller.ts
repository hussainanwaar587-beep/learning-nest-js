import { Controller, Get, Param, ParseIntPipe, UseFilters } from '@nestjs/common';
import { HttpExceptionFilter } from '../filters/http-exception/http-exception.filter.js';

@Controller('exception')
export class ExceptionController {
    @Get('hello/:id')
    @UseFilters(HttpExceptionFilter)
    getHello(@Param('id', ParseIntPipe) id: number) {
        return {Message: `Your ID is: ${id}`}
    }
}
