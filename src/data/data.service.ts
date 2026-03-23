import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Data } from './data.entity';
import { Repository } from 'typeorm';
import { CreateRecordDto } from './dtos/create-data.dto';
import { DataGateway } from './data.gateway';

@Injectable()
export class DataService {
  constructor(
    @InjectRepository(Data) private dataRepository: Repository<Data>,
    private dataGateway: DataGateway,
  ) {}

  addData(data: CreateRecordDto) {
    // calculate glucoseLevel using the regression model
    const glucose =
      2.2106882 * data.heart -
      0.44213764 * data.spo2 +
      0.04421376 * 37 -
      19.0324875048058;
    const dataEntity = this.dataRepository.create({ ...data, glucose });
    const entity = this.dataRepository.save(dataEntity);
    this.dataGateway.sendToClients(dataEntity);
    return entity;
  }

  getData() {
    return this.dataRepository.find();
  }

  deleteAllData() {
    return this.dataRepository.clear();
  }
}
