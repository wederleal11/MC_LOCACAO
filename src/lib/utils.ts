/**
 * Junta classes condicionais sem dependências externas.
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Constrói uma URL absoluta a partir de um caminho relativo.
 */
export function absoluteUrl(path: string, baseUrl: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl.replace(/\/$/, "")}${normalized}`;
}
