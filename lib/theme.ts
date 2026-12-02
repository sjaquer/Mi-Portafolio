export type ThemePreference = "light" | "dark" | "system";
export const THEME_STORAGE_KEY = "theme";

/**
 * Se ejecuta en <head> antes del primer pintado: arranca en modo claro por defecto (v9.0)
 * salvo que el visitante haya elegido tema oscuro o seguir al sistema.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");var d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.setAttribute("data-theme",d?"dark":"light")}catch(e){}})()`;
