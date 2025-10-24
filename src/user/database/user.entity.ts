import { flatten } from '@nestjs/common';
import { Address } from 'src/address/database/address.entity';
import { Subjects } from 'src/subjects/database/subject.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToMany,
  JoinTable,
  DeleteDateColumn,
  BeforeInsert,
  BeforeUpdate,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  user_id: number;

  @Column()
  name: string;

  @Column({ unique: false })
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  refresh_token: string;

  @OneToMany(() => Address, (address) => address.user, {
    cascade: true,
    eager: true,
  })
  addresses: Address[];

  @ManyToMany(() => Subjects, (subject) => subject.user, { cascade: true })
  @JoinTable()
  subjects: Subjects[];

  @DeleteDateColumn({ nullable: true })
  deletedAt: Date;
}
