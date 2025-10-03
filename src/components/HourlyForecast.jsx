import iconSunny from "../assets/images/icon-sunny.webp";
import iconDropdown from "../assets/images/icon-dropdown.svg";

export default function HourlyForecast() {
  const hours = [
    "3 PM",
    "4 PM",
    "5 PM",
    "6 PM",
    "7 PM",
    "8 PM",
    "9 PM",
    "10 PM",
  ];

  return (
    <div className="bg-secondary rounded-xl p-6 xl:w-[34%]">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold  font-secondary text-xl leading-[120%]">
          Hourly forecast
        </h3>
        <div className=" flex items-center gap-3 p-4 bg-secondaryBright rounded-md">
          <p className="font-secondary">Tuesday</p>
          <img src={iconDropdown} alt="Dropdown" />
        </div>
      </div>

      <div className="grid gap-4">
        {hours.map((h, i) => (
          <div
            key={i}
            className="flex justify-between items-center bg-secondaryBright rounded-md px-3 py-2.5 gap-2"
          >
            <div className="flex items-center">
              <img alt="Sunny Icon" src={iconSunny} className="w-10 h-auto" />
              <span className="font-secondary text-xl leading-[120%]">{h}</span>
            </div>
            <span className="font-secondary leading-[120%]"> 20°</span>
          </div>
        ))}
      </div>
    </div>
  );
}
