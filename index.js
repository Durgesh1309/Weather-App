const apiKey = "11a8f347b65d22b312679d51cd257529";

    async function getWeather() {
      const city = document.getElementById("city").value.trim();
      const result = document.getElementById("result");

      if (!city) {
        result.innerHTML = `<p class="error">⚠ Please enter a city</p>`;
        return;
      }

      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        const data = await res.json();

        if (res.status !== 200) {
          result.innerHTML = `<p class="error">❌ ${data.message}</p>`;
          return;
        }

        const icon = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        result.innerHTML = `
          <p><b>${data.name}, ${data.sys.country}</b></p>
          <p>
            <img class="weather-icon" src="${icon}" alt="icon">
            ${data.weather[0].description}
          </p>
          <p>🌡 Temp: ${data.main.temp} °C</p>
          <p>💧 Humidity: ${data.main.humidity}%</p>
          <p>💨 Wind: ${data.wind.speed} m/s</p>
        `;
      } catch (err) {
        result.innerHTML = `<p class="error">❌ Something went wrong</p>`;
      }
    }