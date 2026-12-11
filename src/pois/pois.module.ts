import { Module } from '@nestjs/common';
import { PoisService } from './pois.service.js';
import { PoisController } from './pois.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  controllers: [PoisController],
  providers: [PoisService],
  imports: [PrismaModule]
})
export class PoisModule {}
