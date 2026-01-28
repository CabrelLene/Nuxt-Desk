export const useFavorites = () => {
  const favorites = useState<number[]>("favorites", () => []);
  const toggle = (id: number) => {
    favorites.value = favorites.value.includes(id)
      ? favorites.value.filter(x => x !== id)
      : [...favorites.value, id];
  };
  const has = (id: number) => favorites.value.includes(id);
  return { favorites, toggle, has };
};
