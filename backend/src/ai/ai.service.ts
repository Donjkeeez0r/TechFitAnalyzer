import { GoogleGenerativeAI } from '@google/generative-ai';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AnalyseJobDto } from './dto/analyse-job.dto';

@Injectable()
export class AiService {
  private genAi: GoogleGenerativeAI;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.getOrThrow<string>('GEMINI_API_KEY');
    this.genAi = new GoogleGenerativeAI(apiKey);
  }

  async analyseJobMatch(dto: AnalyseJobDto) {
    console.log(dto.text, dto.userStack);

    const module = this.genAi.getGenerativeModel({
      model: 'gemini-2.5-flash',
      generationConfig: { responseMimeType: 'application/json' },
    });

    const prompt = `
        Ты — строгий, но справедливый Senior HR-инженер. 
        Твоя задача: сравнить стек технологий кандидата с требованиями вакансии.
        
        Навыки кандидата: ${dto.userStack.join(', ')}
        
        Текст вакансии:
        "${dto.text}"
        
        Проанализируй данные и верни результат строго в формате JSON со следующими полями:
        - "match_percentage" (число от 0 до 100): насколько кандидат подходит.
        - "found_skills" (массив строк): какие навыки из стека кандидата есть в вакансии.
        - "missing_skills" (массив строк): какие ключевые навыки требуются в вакансии, но их нет у кандидата.
        - "advice" (строка): короткий совет для кандидата (1-2 предложения), на чем сфокусироваться.
      `;

    const result = await module.generateContent(prompt);
    const responseText = result.response.text();

    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return JSON.parse(responseText);
  }
}
