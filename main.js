const API_URL = 'https://world.openfoodfacts.org/api/v2/search?categories_tags_en=chocolates&countries_tags_en=argentina&fields=product_name_es,image_front_small_url&page_size=50';

const contenedor = document.getElementById('comidaContainer');
const input = document.getElementById('filtroInput');

function filtrarChocolates() {
  const texto = input.value.trim().toLowerCase();

  contenedor.querySelectorAll('div').forEach(tarjeta => {
    const nombre = tarjeta.textContent.toLowerCase();
    tarjeta.hidden = !nombre.includes(texto);
  });
}

input.addEventListener('input', filtrarChocolates);

fetch(API_URL)
  .then(response => {
    if (!response.ok) {
      throw new Error('La API no está disponible');
    }
    return response.json();
  })
  .catch(() => {
    return fetch('./chocolates.json')
      .then(response => response.json());
  })
  .then(datos => {
    datos.products.forEach(chocolate => {
      const nombre = chocolate.product_name_es;
      const foto = chocolate.image_front_small_url;

      if (nombre && foto) {
        const tarjeta = document.createElement('div');

        const imagen = document.createElement('img');
        imagen.src = foto;
        imagen.alt = nombre;

        const titulo = document.createElement('p');
        titulo.textContent = nombre;

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(titulo);
        contenedor.appendChild(tarjeta);
      }
    });

    filtrarChocolates();
  });