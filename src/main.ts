import './style.css'
import { fromFetch } from 'rxjs/fetch';
import { switchMap, of, catchError, interval} from 'rxjs';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
      <h1>Personajes de Dragon Ball</h1>
      <div id="mostrarPersonajes">
        
      </div>
  </div>
`
/*
async function listaDePersonajes() {
    const respuestaFetch = await fetch('https://dragonball-api.com/api/characters');
    const datosPersonajes = await respuestaFetch.json();
    const listaPersonajes = datosPersonajes.items;

    const contenedor = document.getElementById('mostrarPersonajes');

    listaPersonajes.forEach((personaje: any) => {
      const tarjeta = document.createElement('div');
      tarjeta.innerHTML = 
      `
        <h2>Nombre: ${personaje.name}</h2>
        <p>ID: ${personaje.id}</p>
        <p>KI: ${personaje.ki}</p>
        <p>MaxKi: ${personaje.maxKi}</p>
        <p>Raza: ${personaje.race}</p>
        <p>Genero: ${personaje.gender}</p>
        <p>Descripcion: ${personaje.description}</p>
        <p>Afilacion: ${personaje.affiliation}</p>
        
        <img src="${personaje.image}" alt="fotodelpersonaje"/>
      `;

      contenedor!.appendChild(tarjeta);
    });
}

listaDePersonajes();
*/
/*CON RXJS*/

  var page : number =0;
  const element = document.getElementById('mostrarPersonajes');

function fetchAndRenderPersonajes() {
  if(page<6){
const respuestaFetchRXJS = fromFetch(`https://dragonball-api.com/api/characters?page=${page}&limit=10`).pipe(
    switchMap(respuestaFetchRXJS => {
      if (respuestaFetchRXJS.ok) {
        return respuestaFetchRXJS.json();
      } else {
        return of({ error: true, message: `Error ${respuestaFetchRXJS.status}` });
      }
    })
  );
  respuestaFetchRXJS.subscribe({
    next: (result: any) => {
      if (element) {
        result['items'].forEach((character: any) => {
          element.innerHTML += `
            <div class="card">
              <div class="data-container">
                 <h2>ID: ${character['id']}</h2>
              </div>
              <div class="image-container">
                 <img src="${character['image']}">
              </div>
              <div class="data-container">
                 <p>Name: ${character['name']}</p>
              </div>
              <div class="data-container">
                 <p>Descripcion: ${character['description']}</p>
              </div>
              <div class="data-container">
                 <p>KI: ${character['ki']}</p>
              </div>
              <div class="data-container">
                 <p>MaxKI: ${character['maxKi']}</p>
              </div>
              <div class="data-container">
                 <p>Raza: ${character['race']}</p>
              </div>
              <div class="data-container">
                 <p>Afilacion: ${character['affiliation']}</p>
              </div>
            </div>\n`
        });
      }
      page++;
    },
    complete: () => console.log('done')
});
  }
  
}


interval(1000).subscribe(() => {
  fetchAndRenderPersonajes();
});