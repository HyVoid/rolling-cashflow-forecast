[ 🌐 عربي ](README.ar.md) | [ 🇩🇪 Deutsch ](README.de.md) | [ 🇫🇷 Français ](README.fr.md) | [ 🇳🇱 Nederlands ](README.nl.md) | [ 🇪🇸 Español ](README.sp.md) | [ 🇬🇧 English ](README.md)

# Modèle Excel de prévision glissante des flux de trésorerie sur 16 semaines : planificateur de liquidités par méthode directe, suivi des engagements de bons de commande et modèle de fonds de roulement
<img width="1672" height="941" alt="Modèle Excel de prévision glissante des flux de trésorerie sur 16 semaines montrant les entrées de trésorerie hebdomadaires, les acomptes versés sur les bons de commande fournisseurs, le solde net de liquidités et les alertes de déficit" src="https://github.com/user-attachments/assets/d43699bc-4a15-470c-901e-7b372c953861" />


<div align="center">

![Price](https://img.shields.io/badge/price-Free%20%2F%20Pay%20What%20You%20Want-brightgreen)
![Platform](https://img.shields.io/badge/platform-Microsoft%20Excel-217346)
![Formulas](https://img.shields.io/badge/macros-None%20%28100%25%20Native%20Excel%29-blue)
![Focus](https://img.shields.io/badge/focus-Working%20Capital%20%26%20Cash%20Flow-orange)
![License](https://img.shields.io/badge/license-Apache%202.0-lightgrey)

**Détectez les déficits de trésorerie 6 à 12 semaines avant qu'ils ne surviennent—sans construire un modèle complexe à partir de zéro.**

Un tableur prêt à l'emploi de prévision glissante des flux de trésorerie sur 16 semaines selon la méthode directe, conçu dans Microsoft Excel pour les équipes du commerce de gros, de l'import/export, des stocks de e-commerce et de la fabrication qui gèrent des bons de commande (PO) ouverts, des acomptes fournisseurs, des prépayements clients et un fonds de roulement serré.

**[Télécharger le classeur Excel complet — Gratuit / Pay What You Want →](https://www.theseusworkshop.com/l/16wcashflow?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=rolling-16-week-cashflow)**

[Essayer la démo interactive dans le navigateur](https://hyvoid.github.io/rolling-cashflow-forecast/) · [Prévisualiser le tableur dans Google Sheets](https://docs.google.com/spreadsheets/d/1nddsow4-sc40lyc8HOY3QydzObEnN2Mx/edit?usp=sharing&ouid=108770714531989318327&rtpof=true&sd=true)

</div>

---

## Pourquoi utiliser ce modèle ? (Visibilité prête à l'emploi en 5 minutes)

Si vous gérez la trésorerie d'une entreprise de stocks, de commerce de gros, de fabrication ou de e-commerce, vous n'avez pas besoin d'un ERP coûteux—il vous suffit d'une réponse claire à une question avant de signer votre prochain bon de commande : **« Aurons-nous encore assez d'argent à la banque dans six semaines ? »**

Le **classeur Excel de prévision glissante des flux de trésorerie sur 16 semaines** vous offre une visibilité de niveau entreprise dans un simple fichier Microsoft Excel que vous pouvez utiliser dès aujourd'hui. Il va au-delà des **modèles de flux de trésorerie standard sur 13 semaines** pour couvrir des cycles complets de production et d'expédition de 110 jours : il regroupe les **créances clients (AR)**, les **dettes fournisseurs (AP)**, les **commandes de vente non facturées (SO)** et les **bons de commande ouverts (PO)** dans une même frise hebdomadaire automatisée—et signale les franchissements du seuil de trésorerie des semaines avant les échéances de virement.

- **Prêt à l'emploi :** Tableau de bord préconstruit, frise hebdomadaire glissante automatisée et alertes instantanées par drapeau rouge. Saisissez simplement votre solde bancaire et vos commandes ouvertes.
- **Zéro macro, zéro boîte noire :** Construit avec des formules Microsoft Excel natives et entièrement transparentes (100 %), pour que vous puissiez inspecter, comprendre et expliquer chaque chiffre à votre responsable, vos partenaires ou votre prêteur.
- **Gratuit (Pay What You Want) :** Téléchargez le classeur Excel complet et non verrouillé pour $0—ou contribuez selon la valeur qu'il apporte à votre flux de travail.

---

### Essayez avant de télécharger

- **Simulateur Web interactif :** Testez dans votre navigateur comment les acomptes fournisseurs, les retards d'expédition et les conditions de paiement modifient votre solde de trésorerie hebdomadaire : **[Lancer la démo interactive de trésorerie sur 16 semaines](https://hyvoid.github.io/rolling-cashflow-forecast/)**
- **Aperçu du tableur en direct :** Examinez les onglets, la mise en page et la structure avant de récupérer le fichier : **[Voir l'aperçu du tableur sur Google Sheets](https://docs.google.com/spreadsheets/d/1nddsow4-sc40lyc8HOY3QydzObEnN2Mx/edit?usp=sharing&ouid=108770714531989318327&rtpof=true&sd=true)**

> **Remarque de compatibilité :** L'aperçu Google Sheets est destiné à une inspection visuelle rapide et peut afficher occasionnellement des avertissements `#NAME?` en raison de formules propres à Excel. Téléchargez le fichier `.xlsx` et ouvrez-le dans Microsoft Excel pour disposer de toutes les fonctionnalités automatisées.

---

## Le problème : pourquoi les entreprises rentables manquent encore de trésorerie

Les entreprises de produits en croissance rapide sont régulièrement frappées par des crises de trésorerie—même lorsque leur compte de résultat (P&L) paraît sain. Pourquoi ? Parce que votre logiciel comptable (QuickBooks, Xero, etc.) ne suit la trésorerie qu'**après** la création d'une facture ou d'une note de frais fournisseur.

Dans les chaînes d'approvisionnement physiques, la trésorerie est engagée **des semaines avant qu'une facture n'existe**—par les acomptes d'usine, les soldes avant expédition, les factures de fret et les conditions clients Net 30/60/90.

**L'ancienne méthode : vérifier son solde bancaire et ses états d'échéance (trop tard pour réagir)**

```text
Supplier wire is due this Friday
-> You check your bank balance and AP aging report
-> Unbilled PO deposits and incoming freight wires were never on the report
-> Cash shortfall discovered 48 hours before payment deadline
```

**La meilleure méthode : prévision des engagements sur 16 semaines (contrôler avant de s'engager)**

```text
New customer order or supplier Purchase Order (PO) comes in
-> You log the deposit and balance dates once in the tracker
-> The 16-week cash timeline updates automatically
-> Any cash dip below your safety buffer is flagged 6–12 weeks early
```

Avant d'approuver un gros bon de commande d'usine ou d'offrir des conditions Net 60 à un acheteur en gros, vous pouvez tester l'impact exact sur votre solde bancaire—et arriver à chaque réunion hebdomadaire avec des chiffres clairs plutôt que des suppositions.

---

## Un exemple concret : la crise de trésorerie de $20,000 cachée dans un mois « rentable »

Imaginez que vous partiez avec **$10,000 en banque**. Vous remportez une **commande client de $100,000** et émettez un **bon de commande fournisseur associé de $50,000** :

- **Semaine 5 (sortie de trésorerie) :** Vous devez au fournisseur un solde de **$30,000** (60 %) à l'arrivée des marchandises.
- **Semaine 6 (entrée de trésorerie) :** Votre client règle son solde de **$70,000** (70 %) avant l'expédition.

| Suivi de la trésorerie | Solde semaine 5 | Solde semaine 6 | Ce qui arrive à votre entreprise |
| --- | --- | --- | --- |
| **Résumé mensuel standard** | *Caché dans le total mensuel* | **+$50,000 en fin de mois** | Superbe sur le papier—vous validez donc l'affaire et êtes pris au dépourvu en milieu de mois. |
| **Modèle hebdomadaire glissant sur 16 semaines** | **-$20,000 de déficit de trésorerie** ($10K - $30K) | **+$50,000 de redressement** (-$20K + $70K) | **Signale l'écart de $20,000 de la semaine 5 cinq semaines à l'avance**, ce qui vous laisse le temps d'ajuster les conditions de paiement ou d'organiser un financement à court terme. |

---

## Comment le modèle fonctionne en coulisses (basé sur les normes de trésorerie)

Vous n'avez pas besoin d'être directeur financier d'une grande entreprise pour utiliser une logique professionnelle de prévision de trésorerie. Ce classeur automatise la **prévision glissante des flux de trésorerie par méthode directe**—la même norme pratique recommandée par [AICPA](https://www.aicpa-cima.com) et l'[Association for Financial Professionals (AFP)](https://www.afponline.org)—en trois étapes simples et transparentes :

### 1. Déduplication automatique du bon de commande à la facture (ne jamais compter deux fois la trésorerie)
Le plus gros casse-tête des tableurs de flux de trésorerie manuels est la double comptabilisation : vous saisissez un bon de commande ouvert aujourd'hui, et lorsque le fournisseur envoie la facture officielle le mois suivant, il est compté deux fois.
- **Comment ce classeur résout le problème :** Il combine vos AR/AP facturés avec vos commandes de vente et bons de commande non facturés. Dès qu'un PO ou un SO devient une facture officielle, un simple indicateur de statut supprime automatiquement la ligne de commande ouverte—chaque dollar est ainsi compté exactement une fois.

### 2. Concordance automatique date-semaine (aucun calcul de calendrier manuel)
Plutôt que de tirer des formules à travers les colonnes du calendrier à chaque retard d'expédition, saisissez simplement la **date opérationnelle** et la **condition de paiement**. Le tableur place automatiquement chaque acompte et solde dans la bonne semaine :

| Date opérationnelle saisie | Condition de paiement | Où la trésorerie atterrit automatiquement |
| --- | --- | --- |
| **Date d'expédition client prévue** | *Solde exigible avant expédition* | **Entrée de trésorerie** placée dans la semaine juste avant l'expédition |
| **Arrivée prévue des marchandises (ETA)** | *Solde exigible à la livraison/arrivée* | **Sortie de trésorerie** placée dans la semaine d'arrivée prévue au port/entrepôt |
| **Date de facturation client** | *Net 30 Days* | **Entrée de trésorerie** placée 4 semaines après la date de facture |

### 3. Pourquoi 16 semaines surpasse les modèles de trésorerie standard sur 13 semaines
Une prévision de trésorerie d'entreprise standard de 13 semaines (90 jours) s'arrête au milieu d'un cycle typique de produit physique (par ex. 60 jours de production + 30 jours de fret maritime + recouvrement client Net 30). Étendre la vue glissante à **16 semaines (112 jours)** couvre votre cycle complet de conversion de trésorerie :
- **Semaines 1 à 8 (fenêtre d'action) :** Vue à forte confiance alimentée par les factures confirmées, les plans d'expédition verrouillés et la production en cours. Utilisez-la pour programmer les virements et protéger la paie.
- **Semaines 9 à 16 (fenêtre de décision) :** Vue prospective alimentée par les PO ouverts et les commandes en cours. Utilisez-la pour vérifier si vous pouvez financer sans risque un nouvel achat de stock avant de signer le contrat.

### 4. Alertes intégrées de marge de sécurité
Chaque semaine calcule votre position de trésorerie courante par rapport à votre **seuil de trésorerie minimale de sécurité** personnel :

```text
Ending Cash (Week) = Opening Cash + Expected Cash Inflows - Expected Cash Outflows
Safety Cushion     = Ending Cash - Minimum Safe Cash Threshold
```

Dès que votre trésorerie prévisionnelle passe sous la ligne de sécurité, le tableau de bord met immédiatement en évidence la semaine concernée—vous pouvez alors identifier précisément le bon de commande ou la facture client en retard à l'origine de la tension.

---

## À qui s'adresse ce modèle

Conçu pour les opérateurs de terrain et les équipes en croissance qui souhaitent **un contrôle hebdomadaire fiable de la trésorerie dans Excel** sans engager de consultant ni acheter de logiciel d'entreprise :

| Votre rôle | Comment ce modèle vous aide dès aujourd'hui |
| --- | --- |
| **Fondateurs et chefs d'entreprise** *(commerce de gros, import/export, e-commerce)* | Cessez de deviner à partir du solde bancaire. Obtenez un tableau de bord clair et prospectif de votre autonomie de trésorerie pendant les phases intenses de constitution de stock. |
| **Responsables opérations, chaîne d'approvisionnement et achats** *(suivi des PO et prépayements)* | Testez l'impact exact d'un gros bon de commande d'usine, d'une répartition 30/70 contre 50/50 avec le fournisseur ou d'un retard d'expédition de 2 semaines avant de vous engager. |
| **Responsables financiers et comptables solitaires** *(prévision de trésorerie sur 13/16 semaines)* | Réduisez la préparation du tableur du vendredi de 2 heures à 5 minutes—et fournissez un rapport hebdomadaire de trésorerie propre, prêt pour la direction. |
| **CFO à temps partiel et conseillers** *(cellules de crise trésorerie clients et rapports aux prêteurs)* | Déployez une prévision hebdomadaire standardisée et facile à expliquer pour les clients PME gérant un fonds de roulement serré ou des covenants bancaires. |

---

## Points de douleur résolus en un coup d'œil

| Problème courant de trésorerie | Solution intégrée dans le classeur |
| --- | --- |
| **PO non facturés absents des états comptables** | **Tableau unique et unifié des engagements :** Suivez les AR facturés, les AP facturées, les commandes de vente non facturées et les bons de commande ouverts dans une seule feuille propre. |
| **Comptabilisation accidentelle d'un PO et de sa facture deux fois** | **Indicateur de déduplication intégré :** Exclut les PO/SO ouverts dès leur conversion en factures officielles pour garder des totaux exacts. |
| **Découverts surprises en milieu de mois** | **Alertes de marge de sécurité personnalisables :** Définissez votre solde bancaire minimal de sécurité et recevez des avertissements visuels automatiques 6 à 12 semaines avant toute baisse. |
| **Dates d'expédition qui glissent chaque semaine** | **Concordance dynamique des décalages de dates :** Modifiez une ETA ou une date d'expédition, et toute la prévision sur 16 semaines se recalcule instantanément. |
| **Vérifications lentes « Pouvons-nous nous permettre ce PO ? »** | **Bac à sable de trésorerie avant décision :** Saisissez un PO envisagé ou une affaire en gros pour voir immédiatement si elle créera une crise de trésorerie plus tard. |

---

## Avant / Après : impact concret

**Profil utilisateur typique :** Un importateur ou grossiste de biens de consommation de $2M–$10M, jonglant avec les acomptes clients, les prépayements aux fournisseurs étrangers et un petit service finance/opérations d'une seule personne.

| Routine hebdomadaire de trésorerie | Tableurs manuels et dispersés (avant) | Classeur de prévision glissante des flux de trésorerie sur 16 semaines (après) |
| --- | --- | --- |
| **Où résident les données** | Dispersées dans les feuilles de commandes CRM, les suivis de PO des achats et les exports AR/AP de QuickBooks | **Un seul classeur Excel unifié** couvrant AR, AP, SO ouverts et PO ouverts |
| **Temps de mise à jour hebdomadaire** | ~2 heures de VLOOKUP manuels et de vérifications de dates chaque vendredi | **Moins de 5 minutes par semaine**—il suffit de mettre à jour la trésorerie d'ouverture et les ETA décalées |
| **Visibilité avant facture** | Aveugle aux prépayements fournisseurs jusqu'à l'arrivée des factures | **Suivi complet des jalons** pour les acomptes, les soldes avant expédition et les virements à l'arrivée |
| **Délai d'alerte de déficit** | Découvert 24 à 48 heures avant l'échéance d'un virement | **Signalé 6 à 12 semaines à l'avance**, avec le temps de négocier ou de planifier |

---

## Démarrage rapide : créez votre première prévision sur 16 semaines en 5 étapes

1. **Télécharger le fichier Excel gratuit**
   Récupérez le classeur `.xlsx` non verrouillé via la **[page de téléchargement Gratuit / Pay What You Want](https://www.theseusworkshop.com/l/16wcashflow?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=rolling-16-week-cashflow)** (ou testez d'abord la logique dans la [démo navigateur](https://hyvoid.github.io/rolling-cashflow-forecast/)).
2. **Définir votre solde de départ et votre marge de sécurité**
   Saisissez le solde bancaire du jour, votre date de départ (lundi) et votre **seuil de trésorerie minimale de sécurité** (par ex. $25,000 ou un mois de salaires/loyer).
3. **Coller les AR et AP ouverts**
   Ajoutez vos factures clients impayées et factures fournisseurs avec leurs échéances pour établir votre frise de trésorerie de référence.
4. **Saisir les commandes de vente ouvertes et les PO fournisseurs**
   Saisissez vos commandes actives non facturées avec le pourcentage d'acompte, le pourcentage du solde, les dates d'expédition/d'arrivée prévues et les conditions de paiement. Marquez les commandes déjà facturées pour que le moteur de déduplication les ignore.
5. **Vérifier les alertes et effectuer un point hebdomadaire de 5 minutes**
   Examinez le tableau de bord 16 semaines pour repérer les semaines signalées en rouge, identifiez la commande exacte à l'origine de la baisse et prenez vos décisions plusieurs semaines à l'avance.

---

## Obtenir le classeur Excel complet (Gratuit / Pay What You Want)

Prêt à remplacer des tableurs désordonnés par une routine de trésorerie hebdomadaire de 5 minutes qui vous garde en avance sur chaque virement à un fournisseur ?

👉 **[Télécharger le modèle Excel complet de prévision glissante des flux de trésorerie sur 16 semaines (Gratuit / PWYW) →](https://www.theseusworkshop.com/l/16wcashflow?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=rolling-16-week-cashflow)**

*Aucun abonnement. Aucune macro. Fonctionne hors ligne dans Microsoft Excel—à garder et à réutiliser chaque semaine.*

---

## Périmètre technique et limites honnêtes

Nous pensons que les outils pratiques fonctionnent le mieux lorsque vous savez exactement pour quoi ils sont conçus—et pour quoi ils ne le sont pas :

- **Outil de décision, pas logiciel comptable :** Conçu pour une planification de trésorerie hebdomadaire prospective ; il complète (plutôt qu'il ne remplace) QuickBooks/Xero, les états financiers formels GAAP/IFRS ou un conseil financier agréé.
- **Conçu pour une maintenance hebdomadaire rapide :** La précision de la prévision dépend de la fraîcheur de votre trésorerie d'ouverture, de vos nouveaux PO et de vos ETA d'expédition décalées (environ 5 minutes une fois par semaine).
- **Modélisation exacte des dates :** Chaque tranche de paiement est associée à une date prévue précise ; si vous souhaitez tester le retard des paiements clients, décalez simplement la date prévue de 1 à 2 semaines.
- **Échelle idéale :** Optimisé pour les petites et moyennes entreprises gérant **5 à 50 commandes/PO ouverts simultanés** par cycle glissant dans une seule devise de base (saisissez les PO en devise étrangère au taux budgété ou couvert).

---

## Questions, retours et mises à jour du produit

Une question sur l'adaptation de ce modèle à votre flux de travail, ou une idée de nouvelle fonctionnalité ? Rejoignez la discussion sur GitHub :

- **Questions et adaptation au flux de travail :** [Poser une question sur la déduplication PO/SO, les jalons de paiement, la correspondance AR/AP ou les alertes de marge de trésorerie](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
- **Idées et améliorations :** [Proposer de nouveaux types d'événements de trésorerie, tests de stress ou sorties du tableau de bord](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
- **Signaler un bug :** [Soumettre un ticket avec le formulaire de rapport de bug](https://github.com/HyVoid/rolling-cashflow-forecast/issues/new?template=bug-report.yml)
- **Mises à jour du produit :** [Suivre les améliorations du modèle et les notes de version](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)

*Rappel de confidentialité : ne publiez jamais de vrais relevés bancaires, de noms de clients/fournisseurs, de numéros de compte ou de données de trésorerie confidentielles. Utilisez des montants et des dates fictifs lors du partage d'exemples, et précisez si votre question concerne le classeur Excel, la démo navigateur ou l'aperçu Google Sheets.*

---

## Découvrez d'autres boîtes à outils décisionnelles prêtes à l'emploi

Ce modèle gratuit de trésorerie sur 16 semaines fait partie de la **Theseus Workshop Business Decision Toolbox**—une collection de classeurs Microsoft Excel prêts à l'emploi conçus pour aider les opérateurs à résoudre de vraies décisions de prix, de coût, de rentabilité et de flux de trésorerie sans partir d'une feuille vide.

### Stocks, commerce de gros et commerce international
- **[b2b-pricing-landed-cost-excel-model](https://github.com/HyVoid/b2b-pricing-landed-cost-excel-model)** — *Quels prix de gros et segments clients préservent réellement la marge une fois le fret, les droits, les conditions de paiement et le change entièrement intégrés ?* Calculez les coûts rendus par SKU, le coût de service et les cascades de prix de marge nette.
- **[landed-cost-calculator-retail-deduction-excel](https://github.com/HyVoid/landed-cost-calculator-retail-deduction-excel)** — *Quelle est la vraie marge nette de chaque SKU une fois les coûts rendus réels et les retenues des détaillants pris en compte ?* Réconciliez les coûts rendus estimés du PO avec le fret, les droits, le change et les retenues sur remises des détaillants réels.
- **[Multi-Currency-Trade-Financial-Analyzer](https://github.com/HyVoid/Multi-Currency-Trade-Financial-Analyzer)** — *Quels flux commerciaux sont réellement rentables après effets de change ?* Mesurez la rentabilité du commerce multidevise à travers les opérations transfrontalières.
- **[freight-forwarder-job-costing-excel](https://github.com/HyVoid/freight-forwarder-job-costing-excel)** — *Quelles réservations de fret sont réellement rentables après tous les coûts, frais et conversions de devises ?* Réconciliez chiffre d'affaires, COGS, frais bancaires et coûts de conteneur sur des transactions en devises mixtes.
- **[cross-entity-logistics-console](https://github.com/HyVoid/cross-entity-logistics-console)** — *Quels conteneurs et quels clients sont réellement rentables à travers les opérations douanières et de flotte ?* Consolidez les données de dédouanement et d'exécution de flotte en une seule vue de rentabilité par conteneur.

### E-commerce et opérations de vente au détail
- **[shopify-cash-flow-forecast-excel-toolkit](https://github.com/HyVoid/shopify-cash-flow-forecast-excel-toolkit)** — *Quels engagements opérationnels créeront un problème de trésorerie au cours des douze prochaines semaines ?* Reliez les ventes Shopify, les transactions bancaires, les dépenses publicitaires et les achats de stock dans un seul cadre de flux de trésorerie.
- **[shopify-pnl-reconciliation-excel](https://github.com/HyVoid/shopify-pnl-reconciliation-excel)** — *Chaque boutique Shopify est-elle réellement rentable une fois les vrais coûts par SKU, les dépenses partagées et les frais bancaires réconciliés ?* Transformez les exports multi-boutiques et les relevés bancaires en un P&L mensuel fiable.
- **[ecommerce-profit-calculator-excel](https://github.com/HyVoid/ecommerce-profit-calculator-excel)** — *Quelles commandes sont réellement rentables après tous les coûts cachés et où l'argent s'échappe-t-il ?* Réconciliez les versements, l'expédition, les frais de paiement et les commissions de place de marché sur tous les canaux.
- **[amazon-wbr-sqp-analytics-template](https://github.com/HyVoid/amazon-wbr-sqp-analytics-template)** — *Qu'a réellement changé dans l'entreprise cette période et quels produits ou mots-clés l'ont provoqué ?* Transformez les exports SQP d'Amazon Seller Central et Sellerboard en revues d'affaires pour la direction.
- **[Revenue-Management-Decision-Engine](https://github.com/HyVoid/Revenue-Management-Decision-Engine)** — *Assez d'informations pertinentes ont-elles changé pour justifier un ajustement de prix ?* Gouvernez les recommandations de prix grâce à des garde-fous qui évitent une volatilité inutile des revenus.

### Fabrication, calcul du coût des travaux et opérations de services
- **[food-manufacturing-cost-calculator-excel](https://github.com/HyVoid/food-manufacturing-cost-calculator-excel)** — *Quels produits sont réellement rentables une fois tous les coûts de fabrication répartis ?* Répartissez la main-d'œuvre d'usine, les services, les frais généraux et les matières sur chaque SKU.
- **[custom-label-pricing-calculator](https://github.com/HyVoid/custom-label-pricing-calculator)** — *Combien devons-nous facturer pour une commande d'étiquettes personnalisées à chaque palier de quantité ?* Modélisez les coûts du support au pouce carré, les frais de préparation et les seuils de remise par quantité.
- **[construction-job-costing-excel-template](https://github.com/HyVoid/construction-job-costing-excel-template)** — *Quels projets et clients d'entrepreneurs sont réellement rentables après tous les coûts de chantier ?* Reliez l'estimation des prospects, l'exécution des travaux et le suivi des coûts réels dans un seul classeur.
- **[uk-residential-costing-software](https://github.com/HyVoid/uk-residential-costing-software)** — *Ce projet de construction atteindra-t-il sa marge cible une fois la logistique de chantier, le gaspillage et les variations des tarifs d'artisans inclus ?* Séparez les quantités physiques des tarifs d'artisans volatils et répercutez les marges dans les devis clients.
- **[Flora-Pastry-Coffee-Shop-Operating-Control-System](https://github.com/HyVoid/Flora-Pastry-Coffee-Shop-Operating-Control-System)** — *Le magasin est-il vraiment rentable après tous les coûts d'ingrédients, de main-d'œuvre et d'exploitation ?* Reliez le coût des recettes, les ventes, la consommation de stock et les dépenses d'exploitation.
- **[travel-agency-accounting-excel-template](https://github.com/HyVoid/travel-agency-accounting-excel-template)** — *Quelles réservations de voyages génèrent réellement un bénéfice net et un flux de trésorerie positif ?* Suivez les coûts par réservation, les marges brutes, le règlement AR/AP et le flux de trésorerie multidevise.

### Finances, budgétisation et opérations multi-entités
- **[3-statement-financial-model-excel](https://github.com/HyVoid/3-statement-financial-model-excel)** — *À quoi ressembleront nos états financiers selon différents scénarios d'exploitation et de financement ?* Reliez revenus, dépenses, fonds de roulement et dette dans un modèle intégré à trois états.
- **[saas-finance-mrr-burn-rate-excel](https://github.com/HyVoid/saas-finance-mrr-burn-rate-excel)** — *Pouvons-nous assumer les embauches, le marketing et les engagements fournisseurs de cette semaine sans manquer de trésorerie ?* Suivez le rythme de consommation hebdomadaire, l'écart de cascade MRR/ARR, la rétention et la paie.
- **[startup-financial-model-excel](https://github.com/HyVoid/startup-financial-model-excel)** — *Notre plan de croissance manquera-t-il de trésorerie avant que la monétisation des cohortes ne suive ?* Prévoyez la consommation de trésorerie sur plusieurs années, l'autonomie, l'économie unitaire et la dilution lors des levées de fonds.
- **[multi-entity-expense-allocation](https://github.com/HyVoid/multi-entity-expense-allocation)** — *Les coûts partagés sont-ils répartis équitablement entre les entités ?* Distribuez les factures fournisseurs entre les entités juridiques et les actifs d'exploitation selon des règles de répartition transparentes.
- **[assisted-living-cost-allocation-excel](https://github.com/HyVoid/assisted-living-cost-allocation-excel)** — *Quelle part de la marge de chaque bâtiment est réelle et quelle part vient de l'allocation des coûts de la société ?* Répartissez les dépenses partagées entre les unités d'exploitation tout en réconciliant avec les totaux de l'entreprise.
- **[Personal-Business-Dual-Track-Budget-Manager](https://github.com/HyVoid/Personal-Business-Dual-Track-Budget-Manager)** — *Où l'argent personnel et professionnel est-il mélangé ou mal réparti ?* Séparez les flux de trésorerie personnels et professionnels en deux pistes budgétaires suivies indépendamment.

### Immobilier, prêt et pools d'investissement
- **[Multifamily-Value-Add-Acquisition-Model](https://github.com/HyVoid/Multifamily-Value-Add-Acquisition-Model)** — *Cette acquisition immobilière crée-t-elle de la valeur après rénovation et hypothèses d'exploitation ?* Évaluez les rendements de l'immobilier collectif selon le financement de la rénovation et les scénarios d'exploitation.
- **[Real-Estate-Valuation-all-in-one-calculator](https://github.com/HyVoid/Real-Estate-Valuation-all-in-one-calculator)** — *Quelle est la valeur d'un bien selon différentes méthodes d'évaluation ?* Calculez la valeur d'un bien avec plusieurs méthodes, y compris la fiscalité et la modélisation des CapEx.
- **[real-estate-development-feasibility-excel](https://github.com/HyVoid/real-estate-development-feasibility-excel)** — *À quel prix maximal du terrain ce projet de développement devient-il finançable ?* Comparez les terrains, estimez les coûts de construction et calculez les seuils de profit sur coût.
- **[RTL_Loan_Sizer_Pricer](https://github.com/HyVoid/RTL_Loan_Sizer_Pricer)** — *Quelle structure de financement est soutenable selon différents scénarios d'emprunteur et de garantie ?* Comparez les scénarios de prêt à l'aide d'hypothèses de financement ajustées au risque.
- **[investment-pool-nav-excel-template](https://github.com/HyVoid/investment-pool-nav-excel-template)** — *Qu'est-ce qui est réellement dû à chaque participant selon la date de son entrée et la valeur actuelle du pool ?* Suivez en continu la propriété du pool d'investissement avec une comptabilité en unités basée sur la NAV.
- **[family-loan-tracker-excel](https://github.com/HyVoid/family-loan-tracker-excel)** — *Qu'est-ce qui est réellement dû aujourd'hui après des années de virements et d'intérêts courus ?* Réconciliez les transferts de fonds à long terme et les intérêts courus en un solde actuel clair.

---

## À propos de Theseus Workshop

Nous créons des boîtes à outils décisionnelles Microsoft Excel pratiques et prêtes à l'emploi pour les chefs d'entreprise, les opérateurs et les équipes financières légères qui souhaitent une clarté de niveau professionnel sans les prix des logiciels d'entreprise ni des configurations complexes.

Chaque classeur utilise **des formules Excel natives entièrement transparentes (100 %) et zéro macro boîte noire**—pour obtenir des réponses rapides, personnaliser librement et prendre des décisions sereines dès le premier jour.

Vous cherchez d'autres boîtes à outils Excel prêtes à l'emploi pour le prix, le coût, la rentabilité ou le flux de trésorerie ? **[Parcourir toute la collection Theseus Workshop →](https://www.theseusworkshop.com)**

---

## Licence

Distribué sous la [licence open source Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0).
