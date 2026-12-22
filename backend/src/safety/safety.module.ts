import { Module } from '@nestjs/common';
import { SupportModule } from '../support/support.module';
import { SafetyController } from './safety.controller';
import { SafetyService } from './safety.service';

@Module({ imports: [SupportModule], controllers: [SafetyController], providers: [SafetyService] })
export class SafetyModule {}
