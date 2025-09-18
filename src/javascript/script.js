const form = document.getElementById('form');

form.addEventListener("submit", async (e) => {
  e.preventDefault(); 

  const climate = document.getElementById('input-climate').value;
  const result = document.getElementById('result');
  const apiKey = "f466c68bf10b7ea6eab0e69787746818";

  if (climate == '') {
    result.innerText = "⚠️ Por favor, preencha todos os campos!";
    return;
  }

  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${climate}&appid=${apiKey}&units=metric&lang=pt_br`);

    if (!response.ok) {
      result.innerText = "⚠️ Erro ao acessar a API!";
      return;
    }

    const data = await response.json();
    const cityName = data.name;
    const temp = data.main.temp;
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;

    result.innerHTML = `
      <h2>${cityName}</h2>
      <p>🌡️ Temperatura: ${temp}°C</p>
      <p>☁️ Clima: ${description}</p>
      <img src="https://openweathermap.org/img/wn/${icon}.png" alt="Ícone do clima">
    `;
  } catch (error) {
    result.innerText = "⚠️ Erro ao buscar o clima!";
  }
});