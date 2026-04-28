import { ArrayMinSize, IsArray, IsNotEmpty, IsString } from 'class-validator';

export class AnalyseJobDto {
  @IsString()
  @IsNotEmpty()
  text: string;

  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  userStack: string[];
}
