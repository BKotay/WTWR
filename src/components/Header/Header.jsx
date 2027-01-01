import "./Header.css";
import headerLogo from "../../assets/header-logo.svg";
import userAvatar from "../../assets/avatar.png";

function Header({ handleAddClick, weatherData }) {
  const currentDate = new Date().toLocaleString("default", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  return (
    <header className="header">
      <img src={headerLogo} alt="Header Logo" className="header__logo" />
      <p className="header__date-and-location">
        {currentDate}, {weatherData.city || "New York"}
      </p>
      <button
        type="button"
        className="add-clothes-btn"
        onClick={handleAddClick}
      >
        + Add Clothes
      </button>
      <div className="header__user-container">
        <p className="header__user-name">Blamah Kotay</p>
        <img
          src={userAvatar}
          alt="Blamah Kotay"
          className="header__user-avatar"
        />
      </div>
    </header>
  );
}

export default Header;
