# COREP Pilot - Documentation Complète

## Vue d'ensemble

COREP Pilot est une solution Python interactive développée pour permettre aux responsables de la production COREP de suivre et gérer l'arrêté prudentiel de bout en bout. Cette application web moderne combine un backend Flask robuste avec une interface utilisateur React intuitive pour offrir une expérience de suivi complète et en temps réel.

## Architecture de la solution

### Architecture générale

La solution suit une architecture client-serveur moderne :

- **Frontend** : Application React avec interface utilisateur responsive
- **Backend** : API REST développée avec Flask
- **Base de données** : SQLite pour le stockage des données
- **Communication** : API RESTful avec CORS activé

### Composants principaux

#### Backend (Flask)
- **Modèles de données** : Phases, Tâches, Risques
- **API REST** : Endpoints pour toutes les opérations CRUD
- **Base de données** : SQLite avec SQLAlchemy ORM
- **CORS** : Support des requêtes cross-origin

#### Frontend (React)
- **Interface utilisateur** : Composants React avec Tailwind CSS
- **Gestion d'état** : React hooks (useState, useEffect)
- **Communication API** : Service API centralisé
- **Composants UI** : shadcn/ui pour une interface professionnelle

## Fonctionnalités principales

### 1. Tableau de bord
- Vue d'ensemble des statistiques du projet
- Progression globale et par phase
- Indicateurs clés de performance (KPI)
- Alertes sur les risques critiques

### 2. Calendrier des tâches
- Visualisation par phases du processus COREP
- Détails complets de chaque tâche
- Matrice RACI (Responsible, Accountable, Consulted, Informed)
- Suivi des livrables et des interactions

### 3. Gestion des tâches
- Mise à jour du statut des tâches
- Ajout de notes et commentaires
- Suivi des responsabilités
- Historique des modifications

### 4. Registre des risques
- Catalogue complet des risques identifiés
- Classification par niveau de criticité
- Mesures de mitigation et responsables
- Suivi des actions préventives

### 5. Export des données
- Export complet au format JSON
- Sauvegarde des données avec horodatage
- Facilite la création de rapports externes

## Structure des données

### Phases
```sql
- id (INTEGER PRIMARY KEY)
- nom_phase (TEXT)
- description (TEXT)
```

### Tâches
```sql
- id (INTEGER PRIMARY KEY)
- id_phase (INTEGER, FOREIGN KEY)
- date_jour (TEXT)
- nom_tache (TEXT)
- interactions (TEXT)
- responsable_R (TEXT)
- responsable_A (TEXT)
- responsable_C (TEXT)
- responsable_I (TEXT)
- livrables (TEXT)
- statut (TEXT)
- notes (TEXT)
```

### Risques
```sql
- id (INTEGER PRIMARY KEY)
- reference (TEXT)
- description_risque (TEXT)
- impact (TEXT)
- parade_mitigation (TEXT)
- owner_risque (TEXT)
```

## Installation et déploiement

### Prérequis
- Python 3.11+
- Node.js 20+
- npm ou pnpm

### Installation du backend
```bash
cd corep-backend
source venv/bin/activate
pip install -r requirements.txt
python src/main.py
```

### Installation du frontend
```bash
cd corep-tracker
pnpm install
pnpm run dev
```

### Déploiement
La solution peut être déployée en utilisant les outils de déploiement Manus :
- `service_deploy_backend` pour le backend Flask
- `service_deploy_frontend` pour le frontend React

## API Endpoints

### Phases
- `GET /api/phases` - Récupérer toutes les phases
- `GET /api/phases/{id}` - Récupérer une phase spécifique

### Tâches
- `GET /api/taches` - Récupérer toutes les tâches
- `GET /api/taches/{id}` - Récupérer une tâche spécifique
- `PUT /api/taches/{id}` - Mettre à jour une tâche
- `GET /api/taches/phase/{phase_id}` - Récupérer les tâches d'une phase

### Risques
- `GET /api/risques` - Récupérer tous les risques
- `GET /api/risques/{id}` - Récupérer un risque spécifique

### Dashboard
- `GET /api/dashboard/stats` - Récupérer les statistiques du tableau de bord

### Export
- `GET /api/export` - Exporter toutes les données

## Guide d'utilisation

### Accès à l'application
1. Ouvrir l'application dans un navigateur web
2. L'interface se charge automatiquement avec les données du calendrier COREP

### Navigation
- **Tableau de bord** : Vue d'ensemble des statistiques et de la progression
- **Calendrier** : Détail des phases et des tâches
- **Risques** : Registre complet des risques et mitigations

### Mise à jour des tâches
1. Cliquer sur une tâche dans le calendrier
2. Modifier le statut (À faire, En cours, Terminé, En retard)
3. Ajouter des notes si nécessaire
4. Sauvegarder les modifications

### Export des données
1. Cliquer sur le bouton "Exporter" en haut à droite
2. Le fichier JSON est téléchargé automatiquement
3. Le fichier contient toutes les données avec horodatage

## Avantages de la solution

### Pour les responsables COREP
- **Visibilité complète** : Vue d'ensemble du processus en temps réel
- **Suivi précis** : Statut détaillé de chaque tâche et livrable
- **Gestion des risques** : Identification et mitigation proactives
- **Collaboration** : Matrice RACI claire pour chaque tâche

### Pour l'organisation
- **Standardisation** : Processus uniforme et documenté
- **Traçabilité** : Historique complet des actions et décisions
- **Efficacité** : Réduction des délais et des erreurs
- **Conformité** : Respect des exigences réglementaires

### Techniques
- **Modernité** : Technologies web modernes et performantes
- **Évolutivité** : Architecture modulaire facilement extensible
- **Maintenance** : Code structuré et documenté
- **Déploiement** : Solution prête pour la production

## Évolutions possibles

### Fonctionnalités avancées
- Notifications automatiques par email
- Intégration avec les systèmes existants
- Génération automatique de rapports
- Workflow d'approbation des tâches

### Améliorations techniques
- Authentification et autorisation
- Base de données PostgreSQL pour la production
- Cache Redis pour les performances
- Monitoring et logging avancés

### Interface utilisateur
- Mode sombre/clair
- Personnalisation des vues
- Filtres et recherche avancés
- Graphiques et visualisations supplémentaires

## Support et maintenance

### Logs et debugging
- Logs détaillés côté backend Flask
- Console de développement côté frontend
- Gestion d'erreurs avec messages explicites

### Sauvegarde des données
- Base de données SQLite facilement sauvegardable
- Export JSON pour archivage
- Possibilité de restauration complète

### Mise à jour
- Structure modulaire facilitant les mises à jour
- API versionnée pour la compatibilité
- Tests automatisés pour la validation

Cette solution COREP Pilot représente une approche moderne et complète pour la gestion des processus prudentiels, offrant aux équipes les outils nécessaires pour un suivi efficace et une conformité réglementaire optimale.


## 🔧 Interface d'Administration

### Fonctionnalités d'Administration

L'interface d'administration permet une gestion complète des données COREP directement depuis l'interface web, sans nécessiter de modifications du code source.

#### Gestion des Phases
- **Création** : Ajout de nouvelles phases avec nom et description
- **Modification** : Édition des phases existantes
- **Suppression** : Suppression des phases (avec vérification des dépendances)
- **Validation** : Vérification que les phases ne contiennent pas de tâches avant suppression

#### Gestion des Tâches
- **Création complète** : Formulaire détaillé avec tous les champs RACI
- **Modification avancée** : Édition de tous les attributs d'une tâche
- **Suppression** : Suppression directe des tâches
- **Association** : Liaison automatique avec les phases existantes
- **Statuts** : Gestion des statuts (À faire, En cours, Terminé, En retard)

#### Gestion des Risques
- **Création** : Ajout de nouveaux risques avec référence unique
- **Modification** : Édition complète des risques
- **Suppression** : Suppression des risques
- **Validation** : Vérification de l'unicité des références

### API d'Administration

#### Endpoints Backend
- `POST /api/admin/phases` - Créer une phase
- `PUT /api/admin/phases/{id}` - Modifier une phase
- `DELETE /api/admin/phases/{id}` - Supprimer une phase
- `POST /api/admin/taches` - Créer une tâche
- `PUT /api/admin/taches/{id}/admin` - Modifier une tâche (mode admin)
- `DELETE /api/admin/taches/{id}` - Supprimer une tâche
- `POST /api/admin/risques` - Créer un risque
- `PUT /api/admin/risques/{id}` - Modifier un risque
- `DELETE /api/admin/risques/{id}` - Supprimer un risque

#### Utilitaires d'Administration
- `POST /api/admin/reset-data` - Réinitialiser toutes les données
- `GET /api/admin/backup` - Créer une sauvegarde
- `POST /api/admin/import` - Importer des données

### Fonctionnalités de Sauvegarde et Restauration

#### Sauvegarde
- **Export automatique** : Génération de fichiers JSON avec horodatage
- **Données complètes** : Sauvegarde de toutes les phases, tâches et risques
- **Format standard** : JSON structuré pour faciliter l'importation

#### Importation
- **Remplacement complet** : Import avec remplacement de toutes les données
- **Validation** : Vérification du format avant importation
- **Confirmation** : Demande de confirmation avant remplacement

#### Réinitialisation
- **Retour aux données par défaut** : Restauration des données initiales
- **Confirmation obligatoire** : Protection contre les suppressions accidentelles

### Interface Utilisateur d'Administration

#### Navigation
- **Onglets organisés** : Phases, Tâches, Risques avec compteurs
- **Boutons d'action** : Création, modification, suppression clairement identifiés
- **Retour sécurisé** : Navigation fluide entre les vues

#### Formulaires
- **Validation en temps réel** : Vérification des champs obligatoires
- **Messages d'erreur** : Affichage des erreurs de validation
- **Champs adaptés** : Types de champs appropriés (select, textarea, input)

#### Sécurité
- **Confirmations** : Demandes de confirmation pour les actions destructives
- **Gestion d'erreurs** : Affichage des erreurs API avec messages explicites
- **États de chargement** : Indicateurs visuels pendant les opérations

### Intégration avec l'Application Principale

L'interface d'administration est parfaitement intégrée à l'application principale :
- **Rechargement automatique** : Mise à jour des données après modifications
- **Synchronisation** : Cohérence entre les vues utilisateur et administration
- **Performance** : Optimisation des appels API pour éviter les rechargements inutiles

Cette interface d'administration transforme COREP Pilot en une solution complètement autonome, permettant aux utilisateurs de personnaliser entièrement leur processus de suivi sans intervention technique.


## 📊 Fonctionnalité d'Exportation Excel/CSV

### Vue d'ensemble

La fonctionnalité d'exportation permet d'exporter le calendrier des tâches COREP vers des fichiers Excel (.xlsx) ou CSV (.csv) avec un format standardisé et professionnel, adapté aux besoins de reporting et de communication.

### Formats d'Exportation

#### Exportation Excel (.xlsx)
- **Deux feuilles** : 
  - `CALENDRIER` : Données principales des tâches
  - `LEGENDE_EQUIPE` : Correspondances des codes équipes
- **Formatage automatique** : Ajustement des largeurs de colonnes
- **Tri automatique** : Par date croissante
- **Horodatage** : Nom de fichier avec timestamp

#### Exportation CSV (.csv)
- **Format français** : Séparateur point-virgule (;)
- **Encodage UTF-8** : Support des caractères accentués
- **Compatible Excel** : Ouverture directe dans Excel français
- **Tri automatique** : Par date croissante

### Structure des Données Exportées

#### Colonnes Principales
1. **TACHE** : Nom complet de la tâche
2. **EQUIPE_ACR** : Code équipe standardisé (NRM, CONSO, etc.)
3. **D_RELATIF_OUVRE** : Jour ouvré relatif (J+X format)
4. **DATE** : Date au format DD/MM/YYYY
5. **STATUT** : À faire, En cours, Terminé, En retard

#### Mapping des Équipes
Le système mappe automatiquement les responsables vers des codes équipes standardisés :

| Code | Intitulé | Localisation |
|------|----------|--------------|
| NRM | Normes & Méthodes | FR |
| CONSO | Consolidation financière | FR |
| ACC-TN | Comptabilité | TN |
| RISQ | Risques (crédit/régul) | FR |
| MOA | Maîtrise d'Ouvrage | FR |
| IT-SG | IT | SG |
| DQ | Data Quality / Contrôles | FR |
| GAR | Garanties / Collatéraux | FR |
| RPT | Reporting prudentiel (OneGate) | FR |
| CFO | Direction financière / Validation | FR |

### Logique de Mapping Automatique

Le système analyse les champs "Responsable R" des tâches et mappe automatiquement vers les codes équipes en utilisant des mots-clés :

- **Mots-clés détectés** : "consolidation", "risque", "it", "normes", etc.
- **Mapping intelligent** : Reconnaissance des termes métier
- **Valeur par défaut** : MOA (Maîtrise d'Ouvrage) si aucune correspondance

### Calcul des Jours Ouvrés

#### Algorithme de Calcul
- **Base de référence** : J0 = 1er janvier 2025
- **Estimation** : 5 jours ouvrés par semaine
- **Format de sortie** : J+X pour les jours positifs, J-X pour les négatifs
- **Gestion des dates** : Support des formats DD/MM et J+X en entrée

### API d'Exportation

#### Endpoints Disponibles
- `GET /api/export/calendar/excel` : Exportation Excel
- `GET /api/export/calendar/csv` : Exportation CSV  
- `GET /api/export/teams/mapping` : Récupération du mapping des équipes

#### Gestion des Erreurs
- **Validation des données** : Vérification avant exportation
- **Messages d'erreur** : Retour explicite en cas de problème
- **Logs détaillés** : Traçabilité des opérations

### Interface Utilisateur

#### Panneau d'Exportation
- **Onglet dédié** : "Exportation" dans la navigation principale
- **Deux options** : Excel et CSV avec descriptions détaillées
- **Bouton Mapping** : Visualisation des correspondances équipes
- **Messages de statut** : Confirmation des exportations réussies

#### Fonctionnalités Avancées
- **Téléchargement automatique** : Fichiers générés et téléchargés instantanément
- **Noms de fichiers** : Horodatage automatique (COREP_Calendrier_YYYYMMDD_HHMMSS)
- **Feedback utilisateur** : Messages de succès/erreur en temps réel

### Cas d'Usage

#### Reporting Interne
- **Communication équipes** : Partage du planning avec les responsables
- **Suivi avancement** : Export régulier pour les comités de pilotage
- **Archivage** : Sauvegarde des états du calendrier

#### Intégration Externe
- **Outils de gestion** : Import dans d'autres systèmes de suivi
- **Tableaux de bord** : Alimentation de dashboards externes
- **Conformité** : Documentation pour les audits

### Évolutions Possibles

#### Améliorations Futures
- **Filtres d'exportation** : Par phase, statut, équipe
- **Formats additionnels** : PDF, PowerPoint
- **Planification** : Exports automatiques programmés
- **Templates personnalisés** : Formats adaptés par équipe

Cette fonctionnalité d'exportation transforme COREP Pilot en un outil de communication et de reporting complet, facilitant le partage d'informations avec l'ensemble des parties prenantes du processus COREP.

