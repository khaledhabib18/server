import { Body, Controller, Delete, Get, Post } from '@nestjs/common';
import { DataService } from './data.service';
import { CreateRecordDto } from './dtos/create-data.dto';

@Controller('data')
export class DataController {
  constructor(private readonly dataService: DataService) {}

  @Post()
  createDataRecord(@Body() data: CreateRecordDto) {
    return this.dataService.addData(data);
  }
  @Get()
  getStoredData() {
    return this.dataService.getData();
  }

  @Delete()
  deleteAllData() {
    return this.dataService.deleteAllData();
  }
}
