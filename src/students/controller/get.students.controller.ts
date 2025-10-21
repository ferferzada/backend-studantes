import { Controller, Get } from "@nestjs/common";
import { GetStudentsService } from "../service/get.students.service";


@Controller('/students')
export class GetStudentsController {
  constructor(private readonly getStudents: GetStudentsService) {}

  @Get()
  async handle() {
    const students = await this.getStudents.execute();
    return students;
  }
}
