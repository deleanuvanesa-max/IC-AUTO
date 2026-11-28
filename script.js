import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://eedfmhtzannuawpztwus.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Ekt2ZmNBujb-txZTYLZyxQ_1OoedX62';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

console.log('IC AUTO conectat la Supabase!')
async function getCars() {
  const { data, error } = await supabase
    .from('cars')
    .select('*');

  if (error) {
    console.error('Eroare la încărcarea mașinilor:', error);
    return;
  }

  console.log('Mașini găsite:', data);
}

getCars();
async function showCars() {
const { data: cars, error } = await supabase
.from('cars')
.select('*');

if (error) {
console.error(error);
return;
}

const container = document.querySelector('#cars-list');

if (!container) {
console.error('Nu găsesc elementul cars-list în HTML');
return;
}

container.innerHTML = '';

cars.forEach(car => {
const imageUrl = supabase.storage
.from('cars-images')
.getPublicUrl(car.imagini || '')
.data.publicUrl;
container.innerHTML += `
  <div class="car-card">
    <<img src="${imageUrl}" alt="${car.marca} ${car.model}">
    <h3>${car.marca} ${car.model}</h3>
    <p>An: ${car.anul}</p>
    <p>Preț: ${car.pret}</p>
    <p>Kilometraj: ${car.kilometraj}</p>
  </div>
`;
});
}

showCars();