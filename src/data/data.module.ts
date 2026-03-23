import { Module } from '@nestjs/common';
import { DataController } from './data.controller';
import { DataService } from './data.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Data } from './data.entity';
import { DataGateway } from './data.gateway';

@Module({
  controllers: [DataController],
  providers: [DataService, DataGateway],
  imports: [TypeOrmModule.forFeature([Data])],
})
export class DataModule {}
