import { IsString, IsNotEmpty, IsOptional, IsEnum, IsInt, IsBoolean } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(['TODO', 'IN_PROGRESS', 'DONE', 'ARCHIVED'])
  @IsOptional()
  status?: string;

  @IsEnum(['LOW', 'MEDIUM', 'HIGH', 'URGENT'])
  @IsOptional()
  priority?: string;

  @IsEnum(['CLIENT', 'INTERNAL', 'FOLLOW_UP', 'HOME', 'SELF', 'FAMILY', 'ERRAND'])
  @IsOptional()
  category?: string;

  @IsEnum(['BUSINESS', 'PERSONAL'])
  @IsOptional()
  mode?: string;

  @IsOptional()
  dueDate?: string;

  @IsString()
  @IsOptional()
  projectId?: string;

  @IsString()
  @IsOptional()
  clientId?: string;

  @IsInt()
  @IsOptional()
  order?: number;
}

export class UpdateTaskDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsOptional()
  status?: string;

  @IsOptional()
  priority?: string;

  @IsOptional()
  category?: string;

  @IsOptional()
  mode?: string;

  @IsOptional()
  dueDate?: string;

  @IsString()
  @IsOptional()
  projectId?: string;

  @IsString()
  @IsOptional()
  clientId?: string;

  @IsInt()
  @IsOptional()
  order?: number;

  @IsBoolean()
  @IsOptional()
  isRecurring?: boolean;
}
