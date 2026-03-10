# Wizards Snacks

Plateforme e-commerce + ERP + marketplace pour l'import de snacks US en Europe.

## Vision

Ce dépôt initialise le monorepo **wizards-snacks** avec une architecture MACH (microservices, API-first, cloud-native, headless) orientée:

- Vitrine B2C hautes performances
- ERP (PIM/WMS/OMS/CRM)
- Marketplace vendeurs tiers (Stripe Connect)
- Conformité douanière 2026 (taxe petits colis, fin exemption 150€)
- Agents IA orchestrés via MCP + LangGraph

## Stack cible

- **Monorepo:** Turborepo + pnpm workspaces
- **Frontend:** Next.js 14 (apps web/admin/marketplace), React + Vite (supplier-portal), Tauri v2 (kiosk)
- **Backend:** TypeScript Node 20, tRPC v11 + Hono
- **Data:** PostgreSQL 16 + Drizzle ORM, Redis/Upstash, Kafka/Upstash
- **Payments:** Stripe + Stripe Connect
- **IA:** MCP Server (TypeScript) + agents Python (LangGraph)

## Structure initiale

```txt
apps/
  web/
  admin/
  marketplace/
  supplier-portal/
  kiosk/
packages/
  api/
  db/
  ui/
  types/
  config/
  ai-agents/
  mcp-server/
services/
  pricing-engine/
  customs-engine/
  pim-service/
  wms-service/
  oms-service/
  notification-service/
infrastructure/
```

## Démarrage

```bash
pnpm install
pnpm dev
```

## Roadmap de bootstrap

1. Définir les schémas Zod partagés (`packages/types`)
2. Implémenter les schémas Drizzle + migrations (`packages/db`)
3. Construire le routeur tRPC + webhooks Hono (`packages/api`)
4. Construire `apps/web` (catalogue, PDP, checkout taxes 2026)
5. Construire `apps/admin` (PIM/WMS/OMS/Customs)
6. Ajouter services métier (customs/pricing/wms/oms)
7. Ajouter MCP server + agents IA
