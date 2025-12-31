// prediction.controller.ts
import { Controller, Get, Query } from '@nestjs/common';
import { PredictionService } from './prediction.service';

@Controller('prediction')
export class PredictionController {
  constructor(private service: PredictionService) {}

  @Get()
  async getPrediction(@Query('day') day: number) {
    const result = await this.service.predict(Number(day));
    return { predictedValue: result };
  }
}
