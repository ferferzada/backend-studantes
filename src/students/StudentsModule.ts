import { Module } from "@nestjs/common";
import { CreateStudentController } from "./controller/create.student.controller";
import { CreateStudentService } from "./service/create.student.service";
import { StudentRepository } from "./repository/student.repository";
import { PrismaService } from "src/prisma.service";
import { GetStudentsController } from "./controller/get.students.controller";
import { GetStudentsService } from "./service/get.students.service";


@Module({
  controllers: [CreateStudentController, GetStudentsController],
  providers: [
    CreateStudentService,
    GetStudentsService,
    StudentRepository,
    PrismaService
  ]
})
export class StudentsModule {}