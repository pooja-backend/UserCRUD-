import { Injectable, NotFoundException, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Subjects } from '../database/subject.entity';
import { Brackets, Repository } from 'typeorm';
import { CreateSubjectDto } from '../dto/create-subject.dto';
import { UpdateSubjectDto } from '../dto/update-subject.dto';

import { FindAllInputSubjects } from '../dto/find-all-subjects.dto';

@Injectable()
export class SubjectRepository {
  constructor(
    @InjectRepository(Subjects)
    private readonly subjectRepo: Repository<Subjects>,
  ) {}

  //1.Create Subjects
  async createSubjects(createSubjectDto: CreateSubjectDto) {
    const subject = new Subjects();
    subject.subject_name = createSubjectDto.subject_name;
    const savedSubjects = await this.subjectRepo.save(subject);
    // console.log(savedSubjects);
    return savedSubjects;
  }
  //2.Update Subjects
  async updateSubject(updateSubject: UpdateSubjectDto) {
    const updatedsubject = await this.subjectRepo.findOne({
      where: { id: updateSubject.id },
    });
    if (!updatedsubject) {
      throw new NotFoundException('User Not found');
    }
    updateSubject.id = updateSubject.id;
    updatedsubject.subject_name = updateSubject.subject_name;
    await this.subjectRepo.save(updatedsubject);

    return updatedsubject;
  }
  //3.Get Subjects
  async findAllSubjects(id: number) {
    const subjects = await this.subjectRepo.findOne({ where: { id } });
    if (!subjects) {
      throw new NotFoundException('No Subjects found!!');
    }
    return subjects;
  }
  //4.List Subjects
  async listSubjects(findAllSubjects: FindAllInputSubjects) {
    const { take, skip, search } = findAllSubjects;
    const queryBuilder = this.subjectRepo.createQueryBuilder('subjects');

    if (search) {
      queryBuilder.andWhere(
        new Brackets((qb) => {
          qb.where('LOWER(subjects.subject_name) LIKE LOWER(:search)', {
            search: `%${search}`,
          });
        }),
      );
    }
    queryBuilder.take(take).skip(skip);

    const subject= await queryBuilder.getMany();

    return { subject };
  }
  //5.Delete Subjects
  async deleteSubject(id: number) {
    const subject = await this.subjectRepo.findOne({ where: { id } });
    if (!subject) {
      throw new NotFoundException(`Subject is not found ${id}`);
    }
    await this.subjectRepo.delete(id);

    return { message: `Subject with ID ${id} has been deleted.` };
  }
}
