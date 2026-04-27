export type MarketplaceCardProps = {
  title: string;
  subtitle: string;
  badge?: string;
};

export function formatFcfa(value: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(value)} FCFA`;
}
