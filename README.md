```md
# 📈 Projeto de Predição Simples com NestJS + Python + IA

## 📌 Visão Geral

Este projeto demonstra, de forma **simples e didática**, como integrar:

- **NestJS (TypeScript)** → Orquestração da aplicação e API principal  
- **Python** → Treinamento e execução de um modelo de IA preditiva  
- **IA Preditiva** → Uso de regressão linear para estimar valores futuros  

O objetivo é **entender o conceito de predição**, não criar um modelo complexo.

---

## 🎯 Objetivo do Projeto

Criar um fluxo completo onde:

1. Um modelo de IA é treinado em Python  
2. Esse modelo aprende um padrão a partir de dados históricos  
3. O modelo é exposto via uma API (FastAPI)  
4. O NestJS consome essa API  
5. O usuário recebe uma previsão através de um endpoint simples  

---

## 🧠 O Que é Predição?

Predição é o processo de **estimar um valor futuro** com base em dados passados.

Neste projeto, o modelo aprende a relação entre:

```

Dia → Valor

````

Exemplo de dados utilizados:

| Dia | Valor |
|----|------|
| 1  | 10   |
| 2  | 12   |
| 3  | 14   |
| 4  | 16   |

A partir desses dados, o modelo aprende um padrão de crescimento linear e passa a estimar valores futuros.

---

## 🐍 Python — Treinamento do Modelo Preditivo

Nesta etapa, o Python é responsável por **ensinar o modelo** a reconhecer padrões.

### Tecnologias
- Python
- NumPy
- Scikit-learn
- Joblib

### Código de Treinamento

```python
from sklearn.linear_model import LinearRegression
import numpy as np
import joblib

X = np.array([[1], [2], [3], [4]])
y = np.array([10, 12, 14, 16])

model = LinearRegression()
model.fit(X, y)

joblib.dump(model, "model.pkl")
````

### Explicação

* `X` representa os dias
* `y` representa os valores
* O modelo aprende a relação matemática entre eles
* O resultado do aprendizado é salvo em `model.pkl`

---

## 🚀 Python — API de Predição (FastAPI)

Após o treinamento, o modelo é exposto através de uma API.

### Código da API

```python
from fastapi import FastAPI
from pydantic import BaseModel
import joblib

app = FastAPI()
model = joblib.load("model.pkl")

class PredictInput(BaseModel):
    day: int

@app.post("/predict")
def predict(data: PredictInput):
    prediction = model.predict([[data.day]])
    return {
        "day": data.day,
        "prediction": float(prediction[0])
    }
```

### Funcionamento da API

* Recebe um valor de entrada (`day`)
* Usa o modelo treinado para calcular a previsão
* Retorna o resultado em JSON

---

## 🌐 NestJS — Integração com a IA

O NestJS atua como **orquestrador da aplicação**, conectando o usuário à IA.

### Service de Predição

```ts
import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class PredictionService {
  async predict(day: number): Promise<number> {
    const response = await axios.post(
      'http://127.0.0.1:8000/predict',
      { day },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );

    return response.data.prediction;
  }
}
```

### Responsabilidade do Service

* Enviar dados para a API Python
* Receber a previsão
* Isolar a lógica de integração com a IA

---

## 🎮 Controller de Predição

```ts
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
```

### Função do Controller

* Receber requisições HTTP
* Ler parâmetros da URL
* Acionar o serviço de predição
* Retornar a resposta ao cliente

---

## 🔁 Fluxo Completo da Predição

```
Cliente
  ↓
NestJS Controller
  ↓
NestJS Service
  ↓
API Python (FastAPI)
  ↓
Modelo Preditivo
  ↓
Resposta JSON
```

---

## 🧩 Conceitos Demonstrados

* Integração entre NestJS e Python
* IA preditiva baseada em dados
* Separação de responsabilidades
* Comunicação entre serviços via HTTP
* Uso de modelos treinados

---

## 🚀 Possíveis Evoluções

* Uso de dados reais
* Visualização gráfica
* Validação com DTOs
* Re-treinamento do modelo
* Cache e performance
* Containerização com Docker

---

## 🏁 Conclusão

Este projeto mostra que **IA preditiva pode ser simples e funcional**.

Com poucos arquivos, foi possível:

* Treinar um modelo
* Criar uma API de predição
* Integrar com um backend moderno
* Entender o fluxo completo de uma predição

Este é o primeiro passo para sistemas inteligentes mais avançados.
