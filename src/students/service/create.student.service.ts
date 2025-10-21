import { Injectable } from "@nestjs/common";
import { StudentRepository } from "../repository/student.repository";


interface CreateStudentInput {
  fullname: string;
  email: string;
  status: string;
  enrollment: string;
  course: string;
  semester: string;
}

@Injectable()
export class CreateStudentService {
  constructor(private readonly studentRepository: StudentRepository) {}

  async execute(data: CreateStudentInput) {
    const student = await this.studentRepository.create(data);
    return student;
  }
}
