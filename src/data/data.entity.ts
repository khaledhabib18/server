import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Data {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  heart: number;

  @Column()
  spo2: number;

  @Column()
  glucose: number;

  @CreateDateColumn()
  time: Date;
}
