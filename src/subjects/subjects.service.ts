import { Injectable } from '@nestjs/common';
import { CreateSubjectDto } from './dto/create-subject.dto';
import { UpdateSubjectDto } from './dto/update-subject.dto';

import { FindAllInputSubjects } from './dto/find-all-subjects.dto';
import { SubjectRepository } from './repository/subject.repository';

@Injectable()
export class SubjectsService {
  constructor(private readonly subjectRepo: SubjectRepository) {}
  async createSubject(createSubjectDto: CreateSubjectDto) {
    const newSubjects = await this.subjectRepo.createSubjects(createSubjectDto);
    return {
      message: 'subject created successfully.',
    };
  }

  async findAll(findAllSubjects: FindAllInputSubjects) {
    return this.subjectRepo.listSubjects(findAllSubjects);
  }

  async getSubjects(id: number) {
    return this.subjectRepo.findAllSubjects(id);
  }

  async updateSubject(updateSubjectDto: UpdateSubjectDto) {
    const updateSubjects =
      await this.subjectRepo.updateSubject(updateSubjectDto);
    return {
      message: 'subject updated successfully.',
    };
  }

  async deletedSubject(id: number) {
    return this.subjectRepo.deleteSubject(id);
  }
}
