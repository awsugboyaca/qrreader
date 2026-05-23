const successBar = document.getElementById("scan-success");

let isProcessing = false;

async function enviarTexto(texto) {
  try {
    const response = await fetch(
      "https://dhzf5z22gk.execute-api.us-east-1.amazonaws.com/default/lambda-asistencia",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          texto: texto
        })
      }
    );

    const data = await response.json();

    console.log("Respuesta:", data);

    return data;

  } catch (error) {
    console.error("Error:", error);
  }
}

function obtenerCharla() {
  const params = new URLSearchParams(window.location.search);
  return params.get("charla");
}

function showSuccessBar() {
  successBar.classList.add("show");

  setTimeout(() => {
    successBar.classList.remove("show");
  }, 800);
}

function onScanSuccess(decodedText) {
  if (isProcessing) return;

  isProcessing = true;

  const charla = obtenerCharla();
  short_id = decodedText.split('=')[1]

  texto = `${short_id};${charla}`

  enviarTexto(texto);

  showSuccessBar();

  console.log(short_id, charla);

  setTimeout(() => {
    isProcessing = false;
  }, 1200);
}

const html5QrCode = new Html5QrcodeScanner(
  "reader",
  {
    fps: 10,
    qrbox: 250
  }
);

html5QrCode.render(onScanSuccess);