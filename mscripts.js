  import { charlas } from "./constants.js";
  const tabs = document.querySelectorAll(".tab");
  const contents = document.querySelectorAll(".tab-content");



  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const tabId = tab.dataset.tab;

      tabs.forEach((item) => item.classList.remove("active"));
      contents.forEach((content) => content.classList.remove("active"));

      tab.classList.add("active");
      document.getElementById(tabId).classList.add("active");
    });
  });

  const auditorioMap = {
    "Auditorio Cóndor": "condor",
    "Sala Tucán": "tucan",
    "Sala Colibrí": "colibri",
    "Sala Guacamaya": "guacamaya",
    "Sala Loro": "loro",
    "Sala Mirla": "mirla",
    "Sala Tángara": "tangara",
    "Sala Workshop": "workshop"
  };

  function renderCharlas(listaCharlas) {
    listaCharlas.forEach((charla, index) => {
      const sectionId = auditorioMap[charla.auditorio];
      const section = document.getElementById(sectionId);

      if (!section) return;

      section.innerHTML += `
        <a href="/reader.html?charla=${index + 1}">
          <div class="card">
            <h3>${charla.name}</h3>
            <p><strong>Speaker:</strong> ${charla.speaker}</p>
            <p><strong>Hora:</strong> ${charla.hora}</p>
          </div>
        </a>
      `;
    });
  }

  renderCharlas(charlas);