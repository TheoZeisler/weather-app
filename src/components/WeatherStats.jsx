export default function WeatherStats() {
  const stats = [
    { label: "Feels Like", value: "18°" },
    { label: "Humidity", value: "46%" },
    { label: "Wind", value: "14 km/h" },
    { label: "Precipitation", value: "0 mm" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 mt-5 mb-8 lg:mb-12 lg:mt-8 md:gap-5 lg:gap-6 md:grid-cols-4">
      {stats.map((s, i) => (
        <div
          key={i}
          className="bg-secondary rounded-xl p-5 gap-6 flex flex-col text-center"
        >
          <p className="text-lg font-secondary leading-[120%] opacity-80">
            {s.label}
          </p>
          <p className="text-3xl font-light font-secondary">{s.value}</p>
        </div>
      ))}
    </div>
  );
}
