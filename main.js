  console.log("JS cargado");
const API_URL = "https://world.openfoodfacts.org/api/v2/search?categories_tags_en=chocolates&fields=product_name,brands&page_size=20";
fetch(API_URL)
  .then(respuesta => respuesta.json())
  .then(datos => console.table(datos.products))
  .catch(error => console.error(error));
