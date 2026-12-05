export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatAgeBadge(ageGroup: string): string {
  return `Ages ${ageGroup}`;
}
