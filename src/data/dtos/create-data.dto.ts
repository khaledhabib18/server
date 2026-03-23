import { IsNumber } from 'class-validator';

export class CreateRecordDto {
  @IsNumber()
  heart: number;

  @IsNumber()
  spo2: number;
}
