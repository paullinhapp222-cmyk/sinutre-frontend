import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export function SettingsPage() {
    const [weight, setWeight] = useState('');
const [height, setHeight] = useState('');
const [targetDietDaily, setTargetDietDaily] = useState('');
const [levelActivity, setLevelActivity] = useState('SEDENTARIO');

useEffect(() => {
  loadData();
}, []);

async function loadData() {
  const response = await api.get('/health');

  if (response.data.weight) {
    setWeight(String(response.data.weight.weight));
    setHeight(String(response.data.weight.height));
  }

  if (response.data.healthData) {
    setTargetDietDaily(
      String(response.data.healthData.targetDietDaily),
    );
    setLevelActivity(
      response.data.healthData.levelActivity,
    );
  }
}
async function handleSave() {
  try {
    await api.post('/health', {
      weight: Number(weight),
      height: Number(height),
      targetDietDaily: Number(targetDietDaily),
      levelActivity,
    });

    alert('Dados salvos com sucesso!');
  } catch (error) {
    alert('Erro ao salvar os dados');
    console.error(error);
  }
}
  return (
    <div className="w-full max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Configurações
      </h1>

      <div className="space-y-4">
        <div>
          <label className="label">
            <span className="label-text">Peso (kg)</span>
          </label>
          <input
            type="number"
            className="input input-bordered w-full"
            placeholder="Ex.: 70"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text">Altura (m)</span>
          </label>
          <input
            type="number"
            step="0.01"
            className="input input-bordered w-full"
            placeholder="Ex.: 1.70"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text">Meta calórica diária</span>
          </label>
          <input
            type="number"
            className="input input-bordered w-full"
            placeholder="Ex.: 2200"
            value={targetDietDaily}
            onChange={(e) => setTargetDietDaily(e.target.value)}
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text">Nível de atividade</span>
          </label>

          <select className="select select-bordered w-full"
            value={levelActivity}
            onChange={(e) => setLevelActivity(e.target.value)}
            >
            <option value="SEDENTARIO">SEDENTÁRIO</option>
            <option value="LEVE">LEVE</option>
            <option value="MODERADO">MODERADO</option>
            <option value="INTENSO">INTENSO</option>
          </select>
        </div>

        <button className="btn btn-primary w-full"
        onClick={handleSave}
        >
          Salvar
        </button>
      </div>
    </div>
  );
}