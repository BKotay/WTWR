export const getWeatherData = (latitude, longitude, APIkey) => {
  return fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=imperial&appid=${APIkey}`,
  ).then((res) => {
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    return res.json();
  });
};

export const filterWeatherData = (data) => {
  const fahrenheit = data.main.temp;
  const result = {
    city: data.name,
    temp: {
      F: fahrenheit,
      C: ((fahrenheit - 32) * (5 / 9)).toFixed(2),
    },
  };
  result.type = getWeatherCondition(fahrenheit);
  result.condition = getWeatherDescription(data.weather[0].main);
  result.sunrise = data.sys.sunrise;
  result.sunset = data.sys.sunset;
  result.isDay = isDay(result);
  return result;
};

export const getWeatherCondition = (temperature) => {
  if (temperature >= 86) {
    return "hot";
  }
  if (temperature >= 66) {
    return "warm";
  }
  return "cold";
};

export const getWeatherType = getWeatherCondition;

export const getWeatherDescription = (condition) => {
  const conditionMap = {
    clouds: "cloudy",
    drizzle: "rainy",
    rain: "rainy",
    thunderstorm: "storm",
    mist: "fog",
    smoke: "fog",
    haze: "fog",
    dust: "fog",
    fog: "fog",
    sand: "fog",
    ash: "fog",
    squall: "storm",
    tornado: "storm",
  };

  const normalizedCondition = condition.toLowerCase();
  return conditionMap[normalizedCondition] || normalizedCondition;
};

const isDay = ({ sunrise, sunset }) => {
  const currentTime = new Date().getTime() / 1000;
  return currentTime >= sunrise && currentTime < sunset;
};
