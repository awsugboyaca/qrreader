const successBar = document.getElementById("scan-success");

let isProcessing = false;

function showSuccessBar() {
  successBar.classList.add("show");

  setTimeout(() => {
    successBar.classList.remove("show");
  }, 800);
}

function onScanSuccess(decodedText) {
  if (isProcessing) return;

  isProcessing = true;

  showSuccessBar();

  console.log(decodedText);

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