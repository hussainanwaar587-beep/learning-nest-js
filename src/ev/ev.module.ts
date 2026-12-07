import { Module } from '@nestjs/common';
import { EvService } from './ev.service.js';
import { EvController } from './ev.controller.js';

@Module({
  providers: [EvService],
  controllers: [EvController]
})
export class EvModule {}
