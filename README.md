# Marketplace

Plateforme marketplace multi-vendeurs pour le Benin (FCFA), avec:
- produits physiques
- services
- ebooks
- chat temps reel
- paiements locaux (MTN MoMo, Moov Money, Celtiis Cash)
- commissions et retraits vendeurs

## Monorepo
- `apps/web`: storefront client (Next.js)
- `apps/admin`: administration (Next.js)
- `apps/api`: API backend (NestJS)
- `packages/ui`: utilitaires UI partages
- `infra`: docker compose PostgreSQL + Redis

## Demarrage rapide
1. `npm install`
2. `docker compose -f infra/docker-compose.yml up -d`
3. `npm run dev:api`
4. `npm run dev:web`
5. `npm run dev:admin`
