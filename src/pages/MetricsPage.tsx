import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Meal } from '@/types/mealSummary';

export function MetricsPage() {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [averageCalories, setAverageCalories] = useState(0);
  const [targetDietDaily, setTargetDietDaily] = useState(0);

  useEffect(() => {
    loadData();
    loadMeals();
  }, []);

  async function loadData() {
    const response = await api.get('/health');

    if (response.data.weight) {
      setWeight(response.data.weight.weight);
      setHeight(response.data.weight.height);
    }

    if (response.data.healthData) {
      setTargetDietDaily(
        response.data.healthData.targetDietDaily,
      );
    }
  }

  async function loadMeals() {
    const response = await api.get('/meals');

    const meals: Meal[] = response.data;

    const lastSevenDays = meals.filter((meal) => {
      const date = new Date(meal.eatTime);
      const today = new Date();

      const diff = today.getTime() - date.getTime();
      const days = diff / (1000 * 60 * 60 * 24);

      return days <= 7;
    });

    const totalCalories = lastSevenDays.reduce(
      (total, meal) => total + meal.totals.calories,
      0,
    );

    const average =
      lastSevenDays.length > 0
        ? totalCalories / lastSevenDays.length
        : 0;

    setAverageCalories(average);
  }

  const imc =
    height > 0 ? weight / (height * height) : 0;

  function getClassification() {
    if (imc < 18.5) return 'Abaixo do peso';
    if (imc < 25) return 'Peso normal';
    if (imc < 30) return 'Sobrepeso';
    return 'Obesidade';
  }

  const relation =
    averageCalories > targetDietDaily
      ? 'Acima da meta'
      : averageCalories < targetDietDaily
      ? 'Abaixo da meta'
      : 'Dentro da meta';

  return (
    <div className="w-full max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Métricas
      </h1>

      <div className="card bg-base-100 shadow-sm">
        <div className="card-body">
          <h2 className="card-title">IMC</h2>

          <p className="text-3xl font-bold">
            {imc.toFixed(2)}
          </p>

          <p>
            Classificação: {getClassification()}
          </p>

          <p className="text-sm">
            Peso: {weight} kg
          </p>

          <p className="text-sm">
            Altura: {height} m
          </p>
        </div>
      </div>

      <div className="card bg-base-100 shadow-sm mt-4">
        <div className="card-body">
          <h2 className="card-title">
            Média calórica
          </h2>

          <p className="text-3xl font-bold">
            {averageCalories.toFixed(0)} kcal
          </p>

          <p>
            Média dos últimos 7 dias
          </p>

          <p>
            Meta diária: {targetDietDaily} kcal
          </p>

          <p
            className={
              averageCalories > targetDietDaily
                ? 'text-red-600 font-semibold'
                : 'text-green-600 font-semibold'
            }
          >
            {relation}
          </p>
        </div>
      </div>
    </div>
  );
}