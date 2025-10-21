import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma.service";


interface CreateStudentInput {
  fullname: string;
  email: string;
  status: string;
  enrollment: string;
  course: string;
  semester: string;
}

@Injectable()
export class StudentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateStudentInput) {
    return await this.prisma.student.create({ data });
  }

  async findAll() {
    return await this.prisma.student.findMany();
  }
}
