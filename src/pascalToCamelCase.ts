/**
 * Converts a PascalCase string to camelCase
 * @param str - The PascalCase string to convert
 * @returns The converted camelCase string
 */
export function pascalToCamelCase(str: string): string {
  return str.charAt(0).toLowerCase() + str.slice(1);
}
