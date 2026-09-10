type ClassValue = string | number | null | false | undefined;

/**
 * Minimal classnames helper. Keeps the dependency surface small while giving us
 * ergonomic conditional class composition across the component library.
 */
export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(" ");
}
