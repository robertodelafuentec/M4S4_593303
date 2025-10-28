// 1. Obtenemos las referencias a los elementos del HTML
const btnCargar = document.getElementById('btnCargar');
const datosContainer = document.getElementById('datosContainer');

// 2. Añadimos un "escuchador de eventos" (Event Listener) al botón
btnCargar.addEventListener('click', () => {
    console.log('Botón presionado. Iniciando fetch...');

    // Aquí llamaremos a nuestra función para obtener datos
    obtenerDatos();
});

// 3. Definimos la función que hará la magia

// 1. Añadimos 'async' antes de la declaración de la función
async function obtenerDatos() {
    datosContainer.innerHTML = 'Cargando datos...';
    // 2. Usamos un bloque try...catch para manejar errores
    try {
        // 3. Definimos la nueva URL para pedir 10 posts
        const url = 'https://jsonplaceholder.typicode.com/posts?_limit=10';
        // 4. Usamos 'await' para esperar la respuesta del fetch
        // La ejecución se pausa aquí hasta que 'response' esté lista
        const response = await fetch(url);
        // 5. Verificamos la respuesta (igual que antes)
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
        }
        // 6. Usamos 'await' para esperar que .json() termine de procesar
        // 'data' será nuestro array de posts, no una promesa
        const data = await response.json();
        // 7. ¡Ahora tenemos los datos!
        console.log('Datos finales (lista):', data);
        // 8. Llamamos a nuestra función para mostrar la lista
        mostrarDatos(data);
    } catch (error) {
        // 9. El bloque 'catch' se activa si algo falla en 'try'
        console.error('Hubo un problema con la operación fetch:', error);
        datosContainer.innerHTML = `Error al cargar datos: ${error.message}`;
    }
}

/* Versión alternativa de mostrarDatos usando .map() */
function mostrarDatos(posts) {
    // 1. Usamos .map() para transformar cada objeto 'post' en un string HTML
    const htmlArray = posts.map( (post) => {
        return `
            <div class="post">
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            </div>
        `;
    });
    // 2. .join('') une todos los strings del array en uno solo
    datosContainer.innerHTML = htmlArray.join('');
}