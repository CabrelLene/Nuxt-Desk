export default defineNuxtPlugin(() => {
  const favorites = useState<number[]>("favorites", () => []);

  // load
  const raw = localStorage.getItem("favorites");
  if (raw) favorites.value = JSON.parse(raw);

  // save
  watch(favorites, (v) => {
    localStorage.setItem("favorites", JSON.stringify(v));
  }, { deep: true });
});
