import { series } from "./data.js";
import { serie } from "./serie";

const tableBody: HTMLElement = document.getElementById("series-table-body")!;
const avgSeasons: HTMLElement = document.getElementById("average-seasons")!;

// Ya existen los contenedores en el HTML, no es necesario crearlos

function renderSeriesTable(series: serie[]): void {
  tableBody.innerHTML = "";
  series.forEach(s => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${s.id}</td>
      <td><a href="#" class="serie-link" data-id="${s.id}">${s.Name}</a></td>
      <td>${s.Channel}</td>
      <td>${s.Seasons}</td>
    `;
    tableBody.appendChild(tr);
  });
  document.querySelectorAll(".serie-link").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const id = +(link as HTMLElement).getAttribute("data-id")!;
      const s = series.find(s => s.id === id)!;
      mostrarDetalleSerie(s);
    });
  });
}

function mostrarDetalleSerie(s: serie): void {
  const cardDiv = document.getElementById("serie-detail")!;
  cardDiv.innerHTML = `
    <div class="card" style="width: 20rem;">
      <img src="${s.Image}" class="card-img-top" alt="${s.Name}">
      <div class="card-body">
        <h5 class="card-title">${s.Name}</h5>
        <p class="card-text">${s.Description}</p>
        <p class="card-text"><small class="text-muted">${s.Link} </small></p>
      </div>
    </div>
  `;
}

function calcularPromedioTemporadas(series: serie[]): number {
  return series.reduce((acc, s) => acc + s.Seasons, 0) / series.length;
}

renderSeriesTable(series);
avgSeasons.innerText = `Seasons average: ${calcularPromedioTemporadas(series).toFixed(1)}`;
mostrarDetalleSerie(series[0]);
