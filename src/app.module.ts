import { Module } from '@nestjs/common';
import { StudentsModule } from './students/StudentsModule';

@Module({
  imports: [StudentsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
