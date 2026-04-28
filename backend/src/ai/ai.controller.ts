import { Body, Controller, Post } from '@nestjs/common';
import { AiService } from './ai.service';
import { AnalyseJobDto } from './dto/analyse-job.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('analyse-job')
  analyseJob(@Body() dto: AnalyseJobDto) {
    return this.aiService.analyseJobMatch(dto);
  }
}
