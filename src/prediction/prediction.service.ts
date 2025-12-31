import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class PredictionService {
  async predict(day: number): Promise<number> {
    const response = await axios.post(
      'http://127.0.0.1:8000/predict',
      { day }, // 👈 JSON
      {
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );

    return response.data.prediction;
  }
}
