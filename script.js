document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("tempForm");
  const conversion = document.getElementById("conversion");
  const inputLabel = document.getElementById("inputLabel");
  const temperatureInput = document.getElementById("temperature");
  const resultContainer = document.getElementById("resultContainer");
  const thermometerFill = document.getElementById("thermometerFill");

  conversion.addEventListener("change", () => {
    const tipo = conversion.value;
    switch (tipo) {
      case "1":
      case "3":
        inputLabel.textContent = "Digite a temperatura em Celsius (C°):";
        break;
      case "2":
        inputLabel.textContent = "Digite a temperatura em Fahrenheit (F°):";
        break;
      case "4":
        inputLabel.textContent = "Digite a temperatura em Kelvin (K°):";
        break;
    }
  });

  
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const tipo = conversion.value;
    const valor = parseFloat(temperatureInput.value);
    let resultado = "";
    let valorCelsius = null;

    switch (tipo) {
      case "1": 
        resultado = `${((valor * 9) / 5 + 32).toFixed(2)} °F`;
        valorCelsius = valor;
        break;
      case "2": 
        valorCelsius = ((valor - 32) * 5) / 9;
        resultado = `${valorCelsius.toFixed(2)} °C`;
        break;
      case "3": 
        resultado = `${(valor + 273.15).toFixed(2)} K`;
        valorCelsius = valor;
        break;
      case "4": 
        valorCelsius = valor - 273.15;
        resultado = `${valorCelsius.toFixed(2)} °C`;
        break;
    }

    resultContainer.textContent = `Resultado: ${resultado}`;
    atualizarTermometro(valorCelsius);
  });

  function atualizarTermometro(celsius) {
    const altura = Math.min(Math.max((celsius + 30) * 1.5, 0), 100);
    thermometerFill.style.height = altura + "%";
  }

  conversion.dispatchEvent(new Event("change"));
});
