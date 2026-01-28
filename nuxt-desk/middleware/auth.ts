export default defineNuxtRouteMiddleware(() => {
  const user = useState<string | null>("user", () => null);
  if (!user.value) return navigateTo("/login");
});
