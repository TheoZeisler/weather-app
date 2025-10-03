import iconSearch from "../assets/images/icon-search.svg";

export default function SearchBar() {
  return (
    <div className="flex flex-col md:flex-row justify-center gap-3 mb-8 md:gap-4 lg:mb-12">
      <div className="relative flex items-center w-full xl:max-w-[526px] ">
        <img
          src={iconSearch}
          alt="Search Icon"
          className="absolute left-6 pointer-events-none"
        />
        <input
          type="text"
          placeholder="Search for a place..."
          className="bg-secondary pl-16 py-4 rounded-md w-full text-xl font-secondary"
        />
      </div>
      <button className="bg-tertiary px-6 py-4 rounded-md w-full md:w-auto text-xl font-secondary">
        Search
      </button>
    </div>
  );
}
