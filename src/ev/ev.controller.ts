import { EvService } from './ev.service.js';
import { Controller, Get } from '@nestjs/common';

@Controller('ev')
export class EvController {
    constructor(private readonly evService: EvService){}

    @Get()
    getUrl() {
        return this.evService.getDbUrl();
    }
}
