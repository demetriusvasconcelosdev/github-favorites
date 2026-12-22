# GitHub Favorites

Save GitHub profiles and compare public repository and follower counts.

## Run locally

Install Node 24.18+ and run `npm install`, `npm run dev` or `npm run build` for a type-checked production bundle.

Requires access to the GitHub users API.

## Project structure

`src/domain/favorites.ts` owns the model rules. The React screen lives in `src/ui` and the entry point mounts it. Browser integration lives in `src/infrastructure`. The application defines a storage port and validates restored state. React hooks in `src/ui` bind it to the browser adapter.

## Verification

Run `npm test` and `npm run build` with Node 24.18 or newer.

<!-- fluxo -->
## Fluxo da aplicação

Busque o usuário público `octocat` e selecione **Favoritar**. O resultado exibe as contagens recebidas do GitHub e a opção de remover o perfil.

**1. Busca de perfis**

![Busca de perfis](docs/fluxo/1.png)

**2. Perfil incluído nos favoritos**

![Perfil incluído nos favoritos](docs/fluxo/2.png)
<!-- /fluxo -->
