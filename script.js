import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://eedfmhtzannuawpztwus.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Ekt2ZmNBujb-txZTYLZyxQ_1OoedX62';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

console.log('IC AUTO conectat la Supabase!');

async function showCars() {
const { data: cars, error } = await supabase
.from('cars')
.select('*');

if (error) {
console.error('Eroare:', error);
return;
}

const container = document.querySelector('#cars-list');

if (!container) {
console.error('Nu găsesc cars-list în HTML');
return;
}

container.innerHTML = '';

cars.forEach(car => {
const imageUrl = supabase.storage
.from('cars-images')
.getPublicUrl(car.imagini || '').data.publicUrl;

container.innerHTML += `
  <div class="car-card">
    <img
      src="${imageUrl}"
      alt="${car.marca} ${car.model}"
      onclick="window.open('${imageUrl}', '_blank')"
      style="cursor: zoom-in;"
    >
    <h3>${car.marca} ${car.model}</h3>
    <p>An: ${car.anul}</p>
    <p>Preț: ${car.pret}</p>
    <p>Kilometraj: ${car.kilometraj}</p>
  </div>
`;
});
}

showCars();