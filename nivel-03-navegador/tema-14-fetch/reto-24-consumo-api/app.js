const boton = document.getElementById('cargarBtn');
const lista = document.getElementById('lista');

boton.addEventListener('click', async () => {
  try {
    const respuesta = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
    const datos = await respuesta.json();

    lista.innerHTML = '';
    datos.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = `${item.id}. ${item.title}`;
      lista.appendChild(li);
    });
  } catch (error) {
    lista.innerHTML = '<li>Error al cargar los datos</li>';
    console.error(error);
  }
});
