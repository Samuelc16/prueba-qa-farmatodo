import { test, expect } from '@playwright/test';

test('Validar evoluciones de Squirtle', async ({ request }) => {
  // 1. Obtiene datos iniciales de Squirtle
  const response = await request.get('https://pokeapi.co/api/v2/pokemon/squirtle');
  expect(response.status()).toBe(200);
  const squirtleData = await response.json();

  // 2. Obtiene la URL de la Especie
  const speciesResponse = await request.get(squirtleData.species.url);
  expect(speciesResponse.status()).toBe(200);
  const speciesData = await speciesResponse.json();

  // 3. Obtiene la Cadena de Evolución
  const evolutionResponse = await request.get(speciesData.evolution_chain.url);
  expect(evolutionResponse.status()).toBe(200); 
  const evolutionData = await evolutionResponse.json();

  // 4. Extrae los nombres de la estructura anidada
  const names: string[] = [];
  let currentStage = evolutionData.chain;

  while (currentStage) {
    names.push(currentStage.species.name);
    currentStage = currentStage.evolves_to[0];
  }

  // 5. Obtiene el peso y guardar todo en una lista
  const pokemonList: { name: string, weight: number }[] = [];

  for (const name of names) {
    const pkmResponse = await request.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
    expect(pkmResponse.status()).toBe(200); 
    
    const pkmData = await pkmResponse.json();
    pokemonList.push({ name: name, weight: pkmData.weight });
  }

  // 6. Revisa la lista varias veces comparando parejas de nombres, 
  // si encuentra uno desordenado, lo cambia de lugar con su vecino hasta que todos esten ordenados.
  for (let i = 0; i < pokemonList.length; i++) {
    for (let j = 0; j < pokemonList.length - i - 1; j++) {
      if (pokemonList[j].name > pokemonList[j + 1].name) {
        const temp = pokemonList[j];
        pokemonList[j] = pokemonList[j + 1];
        pokemonList[j + 1] = temp;
      }
    }
  }

  // 7. Imprime el resultado final
  console.log('Lista ordenada correctamente:');
  console.log(pokemonList);
});