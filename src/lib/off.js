// Open Food Facts: freie Lebensmitteldatenbank (Daten unter ODbL)
const FIELDS = 'code,product_name,product_name_de,brands,nutriments,serving_quantity,quantity';

function toFood(p) {
  const n = p.nutriments || {};
  const kcal = n['energy-kcal_100g'] ?? (n.energy_100g ? n.energy_100g / 4.184 : null);
  if (kcal == null) return null;
  const name = (p.product_name_de || p.product_name || '').trim();
  if (!name) return null;
  return {
    id: 'off_' + p.code,
    code: p.code,
    name: p.brands ? `${name} (${p.brands.split(',')[0].trim()})` : name,
    per100: { kcal: Math.round(kcal), p: +(n.proteins_100g || 0), c: +(n.carbohydrates_100g || 0), f: +(n.fat_100g || 0) },
    serving: p.serving_quantity ? Number(p.serving_quantity) : null,
    source: 'off'
  };
}

export async function searchFoods(q, signal) {
  const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=25&countries_tags_en=germany&fields=${FIELDS}`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Suche nicht erreichbar');
  const data = await res.json();
  return (data.products || []).map(toFood).filter(Boolean);
}

export async function foodByBarcode(code) {
  const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=${FIELDS}`);
  if (!res.ok && res.status !== 404) throw new Error('Datenbank nicht erreichbar');
  const data = await res.json();
  return data.status === 1 ? toFood(data.product) : null;
}
