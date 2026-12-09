# EMatch — Suivi Esport Tier 1

Site **100% statique** hébergeable sur **GitHub Pages** pour suivre en direct les matchs des principaux jeux esport **Tier 1** (**Valorant, League of Legends, CS2, Rocket League, Call of Duty, Dota 2, Rainbow Six Siege**), consulter les résultats passés, gérer ses **jeux et équipes favoris**, et explorer les **rosters complets** des équipes qui jouent.

Design inspiré de la charte graphique **Gentle Mates** (`gentlemates.com/esports`) × **The Gentle Suits** (`thegentlesuits.com`).

---

## Fonctionnalités

- **7 jeux Tier 1** : Valorant, League of Legends, CS2, Rocket League, Call of Duty, Dota 2, Rainbow Six Siege.
- **Suivi complet** : matchs **En Direct (LIVE)**, **À Venir** et **Résultats Passés** regroupés par date.
- **Système de favoris (`localStorage`)** : ajoute un ou plusieurs **jeux** et/ou **équipes** en favori (icône ★ ou panneau *Gérer*), puis active **« Mes Favoris »** pour n'afficher que leurs matchs.
- **Rosters des équipes** : clique sur **« Voir les Rosters »** sur n'importe quel match pour afficher les joueurs des deux équipes (pseudo, nom complet, rôle, nationalité, photo).
- **Recherche instantanée** : filtre par équipe, tournoi, ligue ou pseudo de joueur.
- **Déploiement automatique GitHub Pages** + synchronisation automatique via **PandaScore API (gratuit)**.

---

## Développement local

```bash
npm install
npm run dev
```

Pour construire le site statique dans `dist/` :

```bash
npm run build
npm run preview
```

---

## Déployer sur GitHub Pages avec données live (PandaScore gratuit)

1. **Pousser le dépôt sur GitHub** (branche `main`).
2. **Activer GitHub Pages** :
   - Va dans **Settings → Pages**.
   - Dans **Build and deployment → Source**, sélectionne **GitHub Actions**.
3. **Activer la synchronisation automatique PandaScore (optionnel, 100% gratuit)** :
   - Crée un compte gratuit sur [pandascore.co](https://www.pandascore.co/) (plan *Fixtures Only* à 0€/mois, 1 000 req/h).
   - Copie ton token API.
   - Dans ton dépôt GitHub, va dans **Settings → Secrets and variables → Actions → New repository secret**.
   - Nom : `PANDASCORE_API_KEY`, Valeur : ton token.
4. Lance le workflow **Deploy EMatch to GitHub Pages** (onglet **Actions**) ou attends le prochain push/cron (toutes les 30 minutes).

> Sans clé `PANDASCORE_API_KEY`, le site fonctionne immédiatement grâce au dataset statique Tier 1 inclus dans `public/data/`.
