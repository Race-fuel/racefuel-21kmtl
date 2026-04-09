# Race Fuel Planner — 21K Montréal 2026

Plan nutrition personnalisé section par section pour le **10 km** et le **demi-marathon** du 21K Nespresso de Montréal (18-19 avril 2026, Parc Jean-Drapeau).

3 marques : **Näak** · **Maurten** · **XACT Nutrition** (fournisseur officiel du ravitaillement)

## Déploiement sur Vercel (5 min)

### Option A — Via GitHub (recommandé)

1. Crée un nouveau repo sur [github.com/new](https://github.com/new) (nom : `racefuel-21kmtl`)
2. Push le code :
   ```bash
   cd racefuel-21kmtl
   git init
   git add .
   git commit -m "Race Fuel Planner v1.0 beta"
   git branch -M main
   git remote add origin https://github.com/TON-USERNAME/racefuel-21kmtl.git
   git push -u origin main
   ```
3. Va sur [vercel.com/new](https://vercel.com/new)
4. Importe le repo `racefuel-21kmtl`
5. Vercel détecte Vite automatiquement — clique **Deploy**
6. Tu obtiens ton URL : `racefuel-21kmtl.vercel.app`

### Option B — Via Vercel CLI

```bash
npm install -g vercel
cd racefuel-21kmtl
vercel
```

Suis les prompts — c'est déployé en 30 secondes.

## Dev local

```bash
npm install
npm run dev
```

Ouvre `http://localhost:5173`

## Stack

- **Vite** + **React 18**
- Zéro dépendance externe (pas de Tailwind, pas de libs UI)
- Moteur nutrition algorithmique (carbs/h, sodium, caféine par section)
- Mobile-first, dark theme

## Beta

Feedback bienvenu → Instagram [@fcasamayou](https://instagram.com/fcasamayou)
