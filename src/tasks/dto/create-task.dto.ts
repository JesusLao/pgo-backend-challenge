import { IsBoolean, IsString } from "class-validator";

// TODO: Add class-validator decorators
export class CreateTaskDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsBoolean()
  isDone: boolean;
}
