import iconSunny from "../assets/images/icon-sunny.webp";

export default function DailyForecast() {
  const days = ["Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon"];

  return (
    <div className="grid grid-cols-3 gap-3 md:grid-cols-7">
      {days.map((d, i) => (
        <div
          key={i}
          className=" bg-secondary rounded-xl p-4 text-center grid gap-4"
        >
          <p className="font-secondary text-lg leading-[120%]">{d}</p>
          <img
            src={iconSunny}
            alt="Sunny Icon"
            className="w-15 h-auto m-auto"
          />
          <div className="flex justify-between font-secondary leading-[120%]">
            <p>20°</p>
            <p className="opacity-80">14°</p>
          </div>
        </div>
      ))}
    </div>
  );
}
