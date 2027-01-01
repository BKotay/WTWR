import "./WeatherCard.css";
import { defaultWeatherOption, weatherOptions } from "../../utils/constants.js";

function WeatherCard({ weatherData }) {
  const matchingWeatherOption = weatherOptions.find((option) => {
    return (
      option.condition === weatherData.condition &&
      option.day === weatherData.isDay
    );
  });

  const weatherOption =
    matchingWeatherOption ||
    defaultWeatherOption[weatherData.isDay ? "day" : "night"];

  return (
    <section className="weather-card">
      <p className="weather-card__temp">{weatherData.temp.F}° F</p>
      <img
        src={weatherOption.url}
        alt={`${weatherData.condition} ${weatherData.isDay ? "day" : "night"} weather`}
        className="weather-card__image"
      />
    </section>
  );
}

export default WeatherCard;
