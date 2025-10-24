import { User } from 'src/user/database/user.entity';
import {
  Column,
  Entity,
  ManyToOne,
  BaseEntity,
  PrimaryGeneratedColumn,
  DeleteDateColumn,
  IsNull,
} from 'typeorm';

@Entity()
export class Address extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    length: 50,
    nullable: true,
  })
  city: string;

  @Column({
    length: 50,
    nullable: false,
    type: 'varchar',
  })
  state: string;

  @Column()
  zipcode: number;

  @DeleteDateColumn({
    nullable: true,
  })
  deletedAt: Date;

  @ManyToOne(() => User, (user) => user.addresses, { onDelete: 'CASCADE' })
  user: User;
}
