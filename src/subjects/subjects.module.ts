import { Module } from '@nestjs/common';
import { SubjectsService } from './subjects.service';
import { SubjectsController } from './subjects.controller';
import { SubjectRepository } from './repository/subject.repository';
import { Subjects } from './database/subject.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
@Module({
    imports: [TypeOrmModule.forFeature([Subjects])],  
  controllers: [SubjectsController],
  providers: [SubjectsService,SubjectRepository],
  exports:[SubjectsService,SubjectRepository],

})
export class SubjectsModule {}
