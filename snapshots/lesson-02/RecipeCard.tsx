import type { Recipe } from "../../types";
import { categoryColors } from "../../data/recipes";
import HeartEmpty from "../../assets/heart.svg";
import HeartFilled from "../../assets/heart-filled.svg";
import "./RecipeCard.css";

type Props = {
  recipe: Recipe;
  isFavorited: Boolean;
  onToggleFavorite: (id: string) => void;
};

function RecipeCard({ recipe, isFavorited, onToggleFavorite }: Props) {
  return (
    <article className="recipe-card">
      <span
        style={{
          backgroundColor: categoryColors[recipe.category.toLocaleLowerCase()],
        }}
        className="recipe-card__category"
      >
        {recipe.category}
      </span>
      <h2 className="recipe-card__title">{recipe.title}</h2>
      <p className="recipe-card__description">{recipe.description}</p>
      <button
        className="recipe-card__favorite"
        onClick={() => onToggleFavorite(recipe.id)}
        aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
      >
        <img
          src={isFavorited ? HeartFilled : HeartEmpty}
          alt=""
          className="recipe-card__favorite-icon"
        />
      </button>
    </article>
  );
}

export default RecipeCard;
