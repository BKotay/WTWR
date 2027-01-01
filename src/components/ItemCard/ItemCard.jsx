import { useState } from "react";
import "./ItemCard.css";
import likeActive from "../../assets/like-active.svg";
import likeInactive from "../../assets/like-inactive.svg";

function ItemCard({ item, onCardClick }) {
  const [isLiked, setIsLiked] = useState(false);

  const handleCardClick = () => {
    onCardClick(item);
  };

  const handleLikeClick = (event) => {
    event.stopPropagation();
    setIsLiked((liked) => !liked);
  };

  return (
    <li className="card">
      <h2 className="card__name">{item.name}</h2>
      <button
        type="button"
        className="card__like-button"
        onClick={handleLikeClick}
        aria-label={isLiked ? `Unlike ${item.name}` : `Like ${item.name}`}
        aria-pressed={isLiked}
      >
        <img
          src={isLiked ? likeActive : likeInactive}
          alt=""
          className="card__like-icon"
        />
      </button>
      <img
        onClick={handleCardClick}
        className="card__image"
        src={item.link}
        alt={item.name}
      />
    </li>
  );
}

export default ItemCard;
