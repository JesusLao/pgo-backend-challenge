import { IsBoolean, IsOptional, IsString } from "class-validator";

// TODO: Add class-validator decorators
export class UpdateTaskDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsBoolean()
  @IsOptional()
  isDone?: boolean;
}
