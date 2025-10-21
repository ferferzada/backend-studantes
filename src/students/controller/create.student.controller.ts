import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import { z } from 'zod';
import { CreateStudentService } from "../service/create.student.service";
import { ZodValidationPipe } from "src/pipes/zod-validation-pipe";
const createStudentSchema = z.object({
  fullname: z.string().min(3),
  email: z.string().email(),
  status: z.string(),
  enrollment: z.string(),
  course: z.string(),
  semester: z.string(),
});

type CreateStudentDTO = z.infer<typeof createStudentSchema>;
const bodyValidationPipe = new ZodValidationPipe(createStudentSchema);

@Controller('/students')
export class CreateStudentController {
  constructor(private readonly createStudent: CreateStudentService) {}

  @Post()
  @HttpCode(201)
  async handle(@Body(bodyValidationPipe) body: CreateStudentDTO) {
    const student = await this.createStudent.execute(body);
    return student; // pode retornar o student criado
  }
}
