import backgroundLarge from "../assets/images/bg-today-large.svg";
import backgroundSmall from "../assets/images/bg-today-small.svg";
import iconSunny from "../assets/images/icon-sunny.webp";

export default function CurrentWeatherCard() {
  return (
    <div className="relative rounded-[20px] bg-no-repeat md:bg-repeat bg-center max-w-[800px] mx-auto bg-[url('./assets/images/bg-today-small.svg')] md:bg-[url('./assets/images/bg-today-large.svg')]">
      <div className="relative px-6 md:flex md:justify-between ">
        <div className="text-center md:text-left pt-16 md:flex md:flex-col md:justify-center md:py-27">
          <h2 className="text-3xl font-bold font-primary pb-2 whitespace-nowrap">
            Berlin, Germany
          </h2>
          <p className="text-xl font-secondary opacity-80">
            Tuesday, Aug 5, 2025
          </p>
        </div>
        <div className="flex justify-center items-center mt-6 pb-6 gap-5">
          <img src={iconSunny} alt="Sunny Icon" className="w-[120px]" />
          <span className="text-8xl font-semibold font-secondary italic">
            20°
          </span>
        </div>
      </div>
    </div>
  );
}
