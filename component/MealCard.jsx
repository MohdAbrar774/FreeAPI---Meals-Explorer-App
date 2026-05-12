function getIngredients(meal) {
  return Array.from({ length: 20 }, (_, index) => {
    const number = index + 1;
    const ingredient = meal[`strIngredient${number}`]?.trim();
    const measure = meal[`strMeasure${number}`]?.trim();

    if (!ingredient) {
      return null;
    }

    return measure ? `${measure} ${ingredient}` : ingredient;
  }).filter(Boolean);
}

function getInstructionPreview(instructions) {
  if (!instructions) {
    return 'Instructions are not available for this recipe.';
  }

  const cleanInstructions = instructions.replace(/\s+/g, ' ').trim();

  if (cleanInstructions.length <= 150) {
    return cleanInstructions;
  }

  return `${cleanInstructions.slice(0, 150)}...`;
}

function MealCard({ meal }) {
  const ingredients = getIngredients(meal);
  const tags = meal.strTags
    ? meal.strTags.split(',').map((tag) => tag.trim()).filter(Boolean)
    : [];

  return (
    <article className="meal-card">
      <img
        className="meal-image"
        src={meal.strMealThumb}
        alt={meal.strMeal || 'Meal'}
      />

      <div className="meal-body">
        <div className="meal-meta">
         <span>{meal.strArea || 'Global'}</span>
         <span>{meal.strCategory || 'Recipe'}</span>
        </div>

        <h2>{meal.strMeal || 'Untitled meal'}</h2>
        <p className="meal-instructions">
          {getInstructionPreview(meal.strInstructions)}
        </p>

        {ingredients.length > 0 && (
          <div className="ingredients-block">
            <h3>Ingredients</h3>
            <ul>
              {ingredients.slice(0, 6).map((ingredient) => (
                <li key={ingredient}>{ingredient}</li>
              ))}
            </ul>
          </div>
        )}

        {tags.length > 0 && (
          <div className="tag-list" aria-label="Meal tags">
            {tags.slice(0, 4).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}

        <div className="meal-links">
          {meal.strSource && (
            <a href={meal.strSource} target="_blank" rel="noreferrer">
              Recipe Source
            </a>
          )}
          {meal.strYoutube && (
            <a href={meal.strYoutube} target="_blank" rel="noreferrer">
              Watch Video
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default MealCard;
