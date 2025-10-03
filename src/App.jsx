import { useState } from "react";
import "./App.css";
import Container from "./components/Container";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CurrentWeatherCard from "./components/CurrentWeatherCard";
import WeatherStats from "./components/WeatherStats";
import DailyForecast from "./components/DailyForecast";
import HourlyForecast from "./components/HourlyForecast";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Container>
      <Header />
      <h1 className="text-5xl font-primary font-bold m-12 text-center lg:m-16">
        How's the sky looking today ?
      </h1>
      <SearchBar />
      <div className="flex flex-col xl:flex-row gap-8 justify-center">
        <div className=" xl:w-[71%]">
          <CurrentWeatherCard />
          <WeatherStats />
          <h2 className="mb-5 text-xl font-secondary font-semibold leading-[120%]">
            Daily Forecast
          </h2>
          <DailyForecast />
        </div>
        <HourlyForecast />
      </div>
    </Container>
  );
}

export default App;
