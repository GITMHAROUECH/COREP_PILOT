# COREP Pilot - Guide d'Exportation Excel/CSV

## 🎯 Vue d'ensemble

La fonctionnalité d'exportation de COREP Pilot vous permet de générer des fichiers Excel ou CSV contenant le calendrier complet des tâches, formatés selon les standards professionnels et prêts pour le partage avec vos équipes.

## 📊 Accès à l'Exportation

1. Lancez l'application COREP Pilot
2. Cliquez sur l'onglet **"Exportation"** dans la barre de navigation
3. Choisissez le format souhaité : Excel ou CSV

## 📋 Format Excel (.xlsx)

### Contenu du fichier Excel
Le fichier Excel généré contient **deux feuilles** :

#### Feuille 1 : "CALENDRIER"
Contient les 5 colonnes suivantes :
- **TACHE** : Nom complet de la tâche
- **EQUIPE_ACR** : Code équipe (NRM, CONSO, ACC-TN, etc.)
- **D_RELATIF_OUVRE** : Jour ouvré relatif (format J+X)
- **DATE** : Date au format DD/MM/YYYY
- **STATUT** : À faire, En cours, Terminé, En retard

#### Feuille 2 : "LEGENDE_EQUIPE"
Contient les correspondances des équipes :
- **EQUIPE_ACR** : Code équipe
- **EQUIPE_INTITULE** : Nom complet de l'équipe
- **LOCALISATION** : FR, TN, ou SG

### Avantages du format Excel
- **Formatage automatique** : Colonnes ajustées automatiquement
- **Deux feuilles** : Données et légende séparées
- **Prêt pour présentation** : Format professionnel
- **Compatible** : Ouverture directe dans Excel

## 📄 Format CSV (.csv)

### Contenu du fichier CSV
Fichier texte avec les mêmes 5 colonnes que la feuille Excel principale :
```
TACHE;EQUIPE_ACR;D_RELATIF_OUVRE;DATE;STATUT
```

### Caractéristiques du CSV
- **Séparateur** : Point-virgule (;) - standard français
- **Encodage** : UTF-8 pour les caractères accentués
- **Compatible Excel** : Ouverture directe dans Excel français
- **Léger** : Fichier plus petit, idéal pour l'intégration

## 🏢 Codes Équipes (EQUIPE_ACR)

### Liste complète des codes
| Code | Équipe | Localisation |
|------|--------|--------------|
| **NRM** | Normes & Méthodes | France |
| **CONSO** | Consolidation financière | France |
| **ACC-TN** | Comptabilité | Tunisie |
| **RISQ** | Risques (crédit/régul) | France |
| **MOA** | Maîtrise d'Ouvrage | France |
| **IT-SG** | IT | Singapour |
| **DQ** | Data Quality / Contrôles | France |
| **GAR** | Garanties / Collatéraux | France |
| **RPT** | Reporting prudentiel (OneGate) | France |
| **CFO** | Direction financière / Validation | France |

### Comment les codes sont attribués
Le système analyse automatiquement le champ "Responsable R" de chaque tâche et attribue le code équipe correspondant en fonction des mots-clés détectés.

**Exemples de détection :**
- "PMO Finance" → **CFO**
- "IT/RA" → **IT-SG**
- "Risque Réglementaire" → **RISQ**
- "Consolidation" → **CONSO**

## 📅 Format des Dates et Jours Ouvrés

### Colonne DATE
- **Format** : DD/MM/YYYY (ex: 15/01/2025)
- **Tri** : Automatique par date croissante
- **Base** : Dates calculées à partir des informations de planning

### Colonne D_RELATIF_OUVRE
- **Format** : J+X (ex: J+5, J+12)
- **Calcul** : Jours ouvrés depuis le début du processus (J0)
- **Base** : 5 jours ouvrés par semaine
- **Référence** : J0 = 1er janvier 2025

## 🚀 Utilisation Pratique

### Étapes d'exportation
1. **Cliquez sur "Exportation"** dans la navigation
2. **Choisissez le format** :
   - **Excel** : Pour présentation et analyse
   - **CSV** : Pour intégration dans d'autres outils
3. **Cliquez sur "Exporter"** 
4. **Le fichier se télécharge automatiquement** avec un nom horodaté

### Noms de fichiers générés
- **Excel** : `COREP_Calendrier_20250826_143022.xlsx`
- **CSV** : `COREP_Calendrier_20250826_143022.csv`

Format : `COREP_Calendrier_AAAAMMJJ_HHMMSS`

## 🔍 Visualisation du Mapping

### Bouton "Mapping Équipes"
- **Accès** : Bouton en haut à droite de l'interface d'exportation
- **Contenu** : Tableau complet des correspondances
- **Utilité** : Vérifier les attributions automatiques

### Informations affichées
- Code équipe avec couleur distinctive
- Intitulé complet de l'équipe
- Localisation géographique
- Note explicative sur le fonctionnement automatique

## 📈 Cas d'Usage Recommandés

### Communication Interne
- **Réunions de pilotage** : Export Excel pour présentation
- **Suivi équipes** : Partage du planning par email
- **Tableaux de bord** : Intégration des données CSV

### Reporting Externe
- **Audit** : Documentation du processus
- **Régulateur** : Justification des délais
- **Direction** : Synthèse de l'avancement

### Intégration Système
- **Import dans d'autres outils** : Format CSV standardisé
- **Alimentation de dashboards** : Données structurées
- **Archivage** : Sauvegarde des états du calendrier

## ⚠️ Points d'Attention

### Données Exportées
- **État actuel** : L'export reflète l'état des données au moment de l'exportation
- **Mise à jour** : Refaire un export après modification des tâches
- **Complétude** : Toutes les tâches sont exportées, quel que soit leur statut

### Compatibilité
- **Excel français** : CSV optimisé pour Excel avec paramètres français
- **Caractères spéciaux** : Encodage UTF-8 pour les accents
- **Séparateurs** : Point-virgule pour compatibilité française

### Bonnes Pratiques
- **Nommage** : Les fichiers incluent automatiquement la date/heure
- **Sauvegarde** : Conserver les exports pour traçabilité
- **Vérification** : Contrôler le mapping des équipes si nécessaire

## 🆘 Résolution de Problèmes

### Problème de téléchargement
- Vérifiez que votre navigateur autorise les téléchargements
- Essayez avec un autre navigateur si nécessaire

### Erreur d'exportation
- Vérifiez que le serveur backend est démarré
- Consultez les messages d'erreur affichés dans l'interface

### Problème d'ouverture Excel
- Assurez-vous d'avoir Excel installé pour les fichiers .xlsx
- Utilisez le format CSV si Excel n'est pas disponible

### Caractères mal affichés
- Le fichier CSV utilise l'encodage UTF-8
- Dans Excel, utilisez "Données > Importer" si l'ouverture directe pose problème

---

Cette fonctionnalité d'exportation vous permet de transformer facilement vos données COREP en formats exploitables pour tous vos besoins de communication et de reporting.

