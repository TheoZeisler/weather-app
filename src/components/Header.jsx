import logo from "../assets/images/logo.svg";
import iconUnits from "../assets/images/icon-units.svg";
import iconDropdown from "../assets/images/icon-dropdown.svg";

export default function Header() {
  return (
    <header className="flex justify-between items-center mb-6">
      <img src={logo} alt="Weather Now" />
      <button className="bg-secondary px-3 py-1 rounded-md flex items-center gap-2">
        <img src={iconUnits} alt="Units" /> Units{" "}
        <img src={iconDropdown} alt="Dropdown" />
      </button>
    </header>
  );
}
