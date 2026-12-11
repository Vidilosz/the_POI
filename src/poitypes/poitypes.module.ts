import { Module } from '@nestjs/common';
import { PoitypesService } from './poitypes.service.js';
import { PoitypesController } from './poitypes.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  controllers: [PoitypesController],
  providers: [PoitypesService],
  imports: [PrismaModule]
})
export class PoitypesModule {}
