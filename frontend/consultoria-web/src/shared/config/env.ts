const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  throw new Error('No se encontró VITE_API_URL. Revisa el archivo de variables de entorno.');
}

export const env = Object.freeze({
  apiUrl,
});
