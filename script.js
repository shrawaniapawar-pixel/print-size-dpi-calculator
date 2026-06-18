function calculateSize() {
  const width = parseFloat(document.getElementById("width").value);
  const height = parseFloat(document.getElementById("height").value);
  const unit = document.getElementById("unit").value;
  const dpi = parseInt(document.getElementById("dpi").value);
  const resultBox = document.getElementById("result");

  if (!width || !height || width <= 0 || height <= 0) {
    resultBox.innerHTML = "Please enter valid width and height.";
    return;
  }

  let widthInInches = width;
  let heightInInches = height;

  if (unit === "cm") {
    widthInInches = width / 2.54;
    heightInInches = height / 2.54;
  }

  if (unit === "mm") {
    widthInInches = width / 25.4;
    heightInInches = height / 25.4;
  }

  const pixelWidth = Math.round(widthInInches * dpi);
  const pixelHeight = Math.round(heightInInches * dpi);

  let quality = "";

  if (dpi < 150) {
    quality = "Low quality. Suitable mostly for screen preview.";
  } else if (dpi < 300) {
    quality = "Medium quality. Acceptable for basic prints.";
  } else {
    quality = "High quality. Suitable for professional printing.";
  }

  resultBox.innerHTML = `
    <strong>Required Pixel Size:</strong><br>
    ${pixelWidth} × ${pixelHeight} px<br><br>
    <strong>Print Quality:</strong><br>
    ${quality}
  `;
}