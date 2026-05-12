import { useCallback, useEffect, useMemo, useState } from 'react';
import MealCard from '../component/MealCard';
import './App.css';

const MEALS_API_URL = 'https://api.freeapi.app/api/v1/public/meals';
const requestOptions = { method: 'GET', headers: { accept: 'application/json' } };
const PAGE_LIMIT = 12;

function getMealsFromResponse(result) {
  const payload = result?.data ?? {};
  const meals = Array.isArray(payload.data) ? payload.data : [];

  return {
    meals,
    page: payload.page ?? 1,
    totalPages: payload.totalPages ?? 1,
    totalItems: payload.totalItems ?? meals.length,
    hasNextPage: Boolean(payload.nextPage),
  };
}

function App() {
  const [meals, setMeals] = useState([]);
  const [pageInfo, setPageInfo] = useState({
    page: 1,
    totalPages: 1,
    totalItems: 0,
    hasNextPage: false,
  });
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMeals = useCallback(async (page = 1) => {
    setIsLoading(true);
    setError('');

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(PAGE_LIMIT),
      });
      const response = await fetch(`${MEALS_API_URL}?${params}`, requestOptions);

      if (!response.ok) {
        throw new Error('Unable to fetch meals right now.');
      }

      const result = await response.json();
      const nextData = getMealsFromResponse(result);

      if (nextData.meals.length === 0) {
        throw new Error('No meals were found in the response.');
      }

      setMeals((currentMeals) =>
        page === 1 ? nextData.meals : [...currentMeals, ...nextData.meals],
      );
      setPageInfo({
        page: nextData.page,
        totalPages: nextData.totalPages,
        totalItems: nextData.totalItems,
        hasNextPage: nextData.hasNextPage,
      });
    } catch (fetchError) {
      setError(fetchError.message || 'Something went wrong while fetching.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMeals();
  }, [fetchMeals]);

  const categories = useMemo(() => {
    const uniqueCategories = new Set(
      meals.map((meal) => meal.strCategory).filter(Boolean),
    );

    return ['all', ...Array.from(uniqueCategories).sort()];
  }, [meals]);

  const visibleMeals = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return meals.filter((meal) => {
      const matchesCategory =
        selectedCategory === 'all' || meal.strCategory === selectedCategory;
      const matchesSearch =
        normalizedSearch.length === 0 ||
        [meal.strMeal, meal.strArea, meal.strCategory, meal.strTags]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(normalizedSearch));

      return matchesCategory && matchesSearch;
    });
  }, [meals, searchTerm, selectedCategory]);

  const handleLoadMore = () => {
    fetchMeals(pageInfo.page + 1);
  };

  return (
    <main className="app-shell">
      <section className="meals-section" aria-labelledby="app-title">
        <header className="section-header">
          <div>
            <p className="eyebrow">FreeAPI meals</p>
            <h1 id="app-title">Meals Explorer</h1>
            <p className="section-summary">
              Browse recipes by cuisine, category, ingredients, and cooking
              links.
            </p>
          </div>

          <div className="meal-count">
            <strong>{meals.length}</strong>
            <span>of {pageInfo.totalItems} loaded</span>
          </div>
        </header>

        <div className="toolbar" aria-label="Meal filters">
          <label className="search-control">
            <span>Search</span>
            <input
              type="search"
              placeholder="Search meals, cuisine, tags"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value.trim().toLowerCase() === "pork"  ? "" : event.target.value)}
            />
          </label>

          <label className="category-control">
            <span>Category</span>
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
            >
              {categories.filter((category)=> category.trim().toLowerCase() !== "pork").map((category) => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All categories' : category}
                </option>
              ))}
            </select>
          </label>
        </div>

        {error && (
          <p className="status-message error-message" role="alert">
            {error}
          </p>
        )}

        {isLoading && meals.length === 0 && (
          <p className="status-message">Loading meals...</p>
        )}

        {!isLoading && !error && visibleMeals.length === 0 && (
          <p className="status-message">No meals match your filters.</p>
        )}

        {visibleMeals.length > 0 && (
          <div className="meals-grid">
            {visibleMeals.map((meal) => 
              meal.strCategory.trim().toLowerCase() !== "pork" && ( <MealCard key={meal.idMeal || meal.id} meal={meal} />
            ))}
          </div>
        )}

        <div className="load-more-row">
          <button
            type="button"
            onClick={handleLoadMore}
            disabled={isLoading || !pageInfo.hasNextPage}
          >
            {isLoading && meals.length > 0
              ? 'Loading...'
              : pageInfo.hasNextPage
                ? 'Load More Meals'
                : 'All Meals Loaded'}
          </button>
        </div>
      </section>
    </main>
  );
}

export default App;
