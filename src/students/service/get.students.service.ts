import { Injectable } from "@nestjs/common";
import { StudentRepository } from "../repository/student.repository";

@Injectable()
export class GetStudentsService {
  constructor(private readonly studentRepository: StudentRepository) {}

  async execute() {
    return await this.studentRepository.findAll();
  }
}
