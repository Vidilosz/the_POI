import { Module } from '@nestjs/common';
import { TownsService } from './towns.service.js';
import { TownsController } from './towns.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  controllers: [TownsController],
  providers: [TownsService],
  imports: [PrismaModule]
})
export class TownsModule {}
