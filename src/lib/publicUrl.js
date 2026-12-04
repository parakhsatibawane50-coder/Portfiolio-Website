// Builds a URL for a file in /public that works with the configured base path.
export function publicUrl(path) {
  return `${import.meta.env.BASE_URL}${path}`;
}
