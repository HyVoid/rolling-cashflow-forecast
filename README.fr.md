[ 🌐 عربي ](README.ar.md) | [ 🇩🇪 Deutsch ](README.de.md) | [ 🇫🇷 Français ](README.fr.md) | [ 🇳🇱 Nederlands ](README.nl.md) | [ 🇪🇸 Español ](README.sp.md) | [ 🇬🇧 English ](README.md)

# Modèle Excel de prévision de trésorerie glissante sur 16 semaines : planificateur de liquidités par la méthode directe, suivi des engagements de bons de commande et modèle de fonds de roulement
<img width="1672" height="941" alt="16-Week Rolling Cash Flow Forecast Excel Template showing weekly cash inflows, supplier PO prepayments, net liquidity balance, and shortfall alerts" src="https://github.com/user-attachments/assets/d43699bc-4a15-470c-901e-7b372c953861" />


<div align="center">

![Price](https://img.shields.io/badge/price-Free%20%2F%20Pay%20What%20You%20Want-brightgreen)
![Platform](https://img.shields.io/badge/platform-Microsoft%20Excel-217346)
![Formulas](https://img.shields.io/badge/macros-None%20%28100%25%20Native%20Excel%29-blue)
![Focus](https://img.shields.io/badge/focus-Working%20Capital%20%26%20Cash%20Flow-orange)
![License](https://img.shields.io/badge/license-Apache%202.0-lightgrey)

**Repérez les insuffisances de trésorerie 6–12 semaines à l'avance — sans avoir à construire un modèle complexe à partir de zéro.**

Une feuille de calcul de prévision de trésorerie glissante sur 16 semaines, par la méthode directe, prête à l'emploi et conçue dans Microsoft Excel pour les équipes de commerce de gros, d'import/export, de e-commerce avec stocks et de fabrication qui gèrent des bons de commande (PO) ouverts, des acomptes fournisseurs, des prépaiements clients et un fonds de roulement serré.

**[Obtenir le classeur Excel complet — Gratuit / Payez ce que vous voulez →](https://www.theseusworkshop.com/l/16wcashflow?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=rolling-16-week-cashflow)**

[Essayer la démo interactive dans le navigateur](https://hyvoid.github.io/rolling-cashflow-forecast/) · [Aperçu de la feuille de calcul dans Google Sheets](https://docs.google.com/spreadsheets/d/1nddsow4-sc40lyc8HOY3QydzObEnN2Mx/edit?usp=sharing&ouid=108770714531989318327&rtpof=true&sd=true)

</div>

---

## Pourquoi utiliser ce modèle ? (Une visibilité clé en main en 5 minutes)

Si vous gérez la trésorerie d'une entreprise de stocks, de commerce de gros, de fabrication ou de e-commerce, vous n'avez pas besoin d'un système ERP coûteux — vous avez simplement besoin d'une réponse claire à une question avant de signer votre prochain bon de commande : **« Aurons-nous suffisamment de liquidités sur le compte bancaire dans six semaines ? »**

Le **classeur de prévision de trésorerie glissante sur 16 semaines** vous offre une visibilité de trésorerie de niveau entreprise dans un simple fichier Microsoft Excel que vous pouvez utiliser dès aujourd'hui. Allant au-delà des **modèles de flux de trésorerie standard sur 13 semaines** pour couvrir des cycles complets de production et d'expédition de 110 jours, il consolide les **comptes clients (AR)**, les **comptes fournisseurs (AP)**, les **commandes clients (SO) non facturées** et les **bons de commande (PO) ouverts** dans une chronologie hebdomadaire automatisée — et signale les franchissements du tampon de trésorerie plusieurs semaines avant les échéances de virement.

- **Prêt à l'emploi :** tableau de bord préconstruit, chronologie glissante hebdomadaire automatisée et alertes instantanées en rouge. Saisissez simplement votre solde bancaire et vos commandes ouvertes.
- **Zéro macro, zéro boîte noire :** construit avec des formules Microsoft Excel natives et 100% transparentes, pour que vous puissiez inspecter, vérifier et expliquer chaque chiffre à votre responsable, vos partenaires ou votre prêteur.
- **Gratuit (payez ce que vous voulez) :** téléchargez le classeur Excel complet et non verrouillé pour $0 — ou contribuez selon la valeur qu'il apporte à votre flux de travail.

---

### Essayez avant de télécharger

- **Simulateur web interactif :** testez comment les acomptes fournisseurs, les retards d'expédition et les conditions de paiement font évoluer votre solde de trésorerie hebdomadaire, directement dans votre navigateur : **[Lancer la démo interactive de prévision de trésorerie sur 16 semaines](https://hyvoid.github.io/rolling-cashflow-forecast/)**
- **Aperçu de la feuille de calcul en direct :** examinez les onglets, la mise en page et la structure avant de récupérer le fichier : **[Voir l'aperçu de la feuille de calcul sur Google Sheets](https://docs.google.com/spreadsheets/d/1nddsow4-sc40lyc8HOY3QydzObEnN2Mx/edit?usp=sharing&ouid=108770714531989318327&rtpof=true&sd=true)**

> **Note de compatibilité :** l'aperçu Google Sheets est destiné à une inspection visuelle rapide et peut afficher occasionnellement des avertissements `#NAME?` en raison de formules propres à Excel. Téléchargez et ouvrez le fichier `.xlsx` dans Microsoft Excel pour bénéficier de toutes les fonctionnalités automatisées.

---

## Le problème : pourquoi les entreprises rentables manquent quand même de trésorerie

Les entreprises de produits en croissance rapide sont régulièrement frappées par des crises de trésorerie — même lorsque leur compte de résultat (P&L) semble sain. Pourquoi ? Parce que votre logiciel comptable (QuickBooks, Xero, etc.) ne suit la trésorerie qu'**après** l'émission d'une facture client ou fournisseur.

Dans les chaînes d'approvisionnement physiques, la trésorerie est engagée **des semaines avant même qu'une facture existe** — via les acomptes d'usine, les soldes avant expédition, les factures de fret et les conditions clients Net 30/60/90.

**L'ancienne méthode : vérifier votre solde bancaire et vos états de balance âgée (trop tard pour réagir)**

```text
Supplier wire is due this Friday
-> You check your bank balance and AP aging report
-> Unbilled PO deposits and incoming freight wires were never on the report
-> Cash shortfall discovered 48 hours before payment deadline
```

**La meilleure méthode : la prévision des engagements sur 16 semaines (contrôler avant de s'engager)**

```text
New customer order or supplier Purchase Order (PO) comes in
-> You log the deposit and balance dates once in the tracker
-> The 16-week cash timeline updates automatically
-> Any cash dip below your safety buffer is flagged 6–12 weeks early
```

Avant d'approuver un gros bon de commande d'usine ou d'accorder des conditions Net 60 à un acheteur en gros, vous pouvez tester l'impact exact sur votre solde bancaire — et arriver à chaque réunion hebdomadaire avec des chiffres clairs plutôt que des suppositions.

---

## Un exemple concret : la crise de trésorerie de $20,000 cachée dans un mois « rentable »

Imaginez que vous partiez avec **$10,000 sur le compte bancaire**. Vous remportez une **commande client de $100,000** et passez un **bon de commande fournisseur associé de $50,000** :

- **Semaine 5 (sortie de trésorerie) :** vous devez au fournisseur un solde de **$30,000** (60%) à l'arrivée des marchandises.
- **Semaine 6 (entrée de trésorerie) :** votre client règle son solde de **$70,000** (70%) avant l'expédition.

| Mode de suivi de la trésorerie | Solde de trésorerie semaine 5 | Solde de trésorerie semaine 6 | Conséquence pour votre entreprise |
| --- | --- | --- | --- |
| **Synthèse mensuelle standard** | *Cachée dans le total mensuel* | **+$50,000 de trésorerie en fin de mois** | Excellent sur le papier — vous validez l'affaire et êtes pris au dépourvu en milieu de mois. |
| **Modèle hebdomadaire glissant sur 16 semaines** | **-$20,000 d'insuffisance de trésorerie** ($10K - $30K) | **+$50,000 de redressement** (-$20K + $70K) | **Signale l'écart de $20,000 de la semaine 5 avec cinq semaines d'avance**, vous laissant le temps d'ajuster les conditions de paiement ou d'organiser un financement à court terme. |

---

## Comment le modèle fonctionne en coulisses (construit sur les normes de trésorerie)

Pas besoin d'être directeur financier d'entreprise pour utiliser une logique professionnelle de prévision de trésorerie. Ce classeur automatise la **prévision de flux de trésorerie glissante par la méthode directe** — la norme pratique recommandée par l'[AICPA](https://www.aicpa-cima.com) et l'[Association for Financial Professionals (AFP)](https://www.afponline.org) — en trois étapes simples et transparentes :

### 1. Déduplication automatique PO-vers-facture (ne jamais compter deux fois la trésorerie)
Le plus gros casse-tête des feuilles de calcul de flux de trésorerie manuelles est le double comptage : vous saisissez aujourd'hui un bon de commande ouvert, et lorsque le fournisseur envoie la facture formelle le mois suivant, celle-ci est comptée deux fois.
- **Comment ce classeur le résout :** il combine vos AR/AP facturés avec vos commandes clients et bons de commande non facturés. Dès qu'un PO ou un SO devient une facture officielle, un simple indicateur de statut supprime automatiquement la ligne de commande ouverte — chaque dollar est ainsi compté exactement une fois.

### 2. Cartographie automatique des dates en semaines (aucun calcul calendaire manuel)
Au lieu de faire glisser des formules d'une colonne calendaire à l'autre à chaque retard d'expédition, vous saisissez simplement la **date opérationnelle** et la **condition de paiement**. La feuille de calcul place automatiquement chaque acompte et paiement de solde dans la semaine adéquate :

| Date opérationnelle saisie | Condition de paiement | Emplacement automatique de la trésorerie |
| --- | --- | --- |
| **Date d'expédition client estimée** | *Solde dû avant l'expédition* | **Entrée de trésorerie** mappée sur la semaine précédant immédiatement l'expédition |
| **Arrivée estimée des marchandises (ETA)** | *Solde dû à la livraison / à l'arrivée* | **Sortie de trésorerie** mappée sur la semaine d'arrivée estimée au port/entrepôt |
| **Date de facturation client** | *Net 30 jours* | **Entrée de trésorerie** mappée 4 semaines après la date de facture |

### 3. Pourquoi 16 semaines surpassent les modèles de flux de trésorerie standard sur 13 semaines
Une prévision de trésorerie d'entreprise standard sur 13 semaines (90 jours) s'arrête en plein milieu d'un cycle typique de produit physique (par ex. 60 jours de production + 30 jours de fret maritime + recouvrement client Net 30). Étendre la vue glissante à **16 semaines (112 jours)** couvre l'intégralité de votre cycle de conversion de trésorerie :
- **Semaines 1–8 (fenêtre d'action) :** vue à forte confiance pilotée par les factures confirmées, les calendriers d'expédition verrouillés et la production en cours. Utilisez-la pour planifier les virements et sécuriser la paie.
- **Semaines 9–16 (fenêtre de décision) :** vue prospective pilotée par les PO ouverts et les commandes en cours. Utilisez-la pour vérifier si vous pouvez financer sans risque un nouvel achat de stock avant de signer le contrat.

### 4. Alertes intégrées de tampon de sécurité
Chaque semaine calcule votre position de trésorerie courante par rapport à votre **seuil de trésorerie minimale de sécurité** personnel :

```text
Ending Cash (Week) = Opening Cash + Expected Cash Inflows - Expected Cash Outflows
Safety Cushion     = Ending Cash - Minimum Safe Cash Threshold
```

Dès que votre trésorerie projetée passe sous votre ligne de sécurité, le tableau de bord met immédiatement en évidence la semaine exacte — vous pouvez alors filtrer pour identifier le PO précis ou la facture client retardée à l'origine de la tension.

---

## À qui s'adresse ce modèle

Conçu pour les opérateurs de terrain et les équipes en croissance qui souhaitent un **contrôle fiable de la trésorerie hebdomadaire dans Excel** sans engager de consultant ni acheter de logiciel d'entreprise :

| Votre rôle | Comment ce modèle vous aide dès aujourd'hui |
| --- | --- |
| **Fondateurs et chefs d'entreprise** *(commerce de gros, import/export, e-commerce)* | Cessez de deviner à partir de votre solde bancaire. Obtenez un tableau de bord clair et prospectif de votre runway de trésorerie pendant les constitutions de stock intensives. |
| **Responsables des opérations, de la chaîne d'approvisionnement et des achats** *(suivi des PO et des prépaiements)* | Testez l'impact de trésorerie exact d'un gros PO d'usine, d'une répartition fournisseur 30/70 contre 50/50 ou d'un retard d'expédition de 2 semaines avant de vous engager. |
| **Responsables financiers et comptables solitaires** *(prévision de trésorerie sur 13 / 16 semaines)* | Réduisez la préparation du tableau du vendredi de 2 heures à 5 minutes — et produisez un rapport de trésorerie hebdomadaire clair, prêt pour la direction. |
| **CFO à temps partagé et conseillers** *(cellules de crise de trésorerie client et rapports aux prêteurs)* | Déployez une prévision de trésorerie hebdomadaire standardisée et facile à expliquer pour des clients PME gérant un fonds de roulement tendu ou des covenants bancaires. |

---

## Les points de douleur résolus d'un coup d'œil

| Problème courant de flux de trésorerie | Solution intégrée au classeur |
| --- | --- |
| **PO non facturés absents des rapports comptables** | **Tableau unique des engagements :** suivez les AR facturés, les AP facturés, les commandes clients non facturées et les bons de commande ouverts dans une seule feuille claire. |
| **Double comptage accidentel d'un PO et de sa facture** | **Indicateur de déduplication intégré :** exclut les PO/SO ouverts dès leur conversion en factures formelles pour garder des totaux exacts. |
| **Découverts surprises en milieu de mois** | **Alertes de tampon de sécurité personnalisables :** définissez votre solde bancaire minimal de sécurité et recevez des avertissements visuels automatiques 6–12 semaines avant toute baisse. |
| **Dates d'expédition qui glissent chaque semaine** | **Cartographie dynamique des décalages de dates :** modifiez un ETA ou une date d'expédition, et toute la prévision de trésorerie sur 16 semaines se recalcule instantanément. |
| **Vérifications lentes « Pouvons-nous payer ce PO ? »** | **Bac à sable de trésorerie pré-décision :** saisissez un PO proposé ou une affaire en gros pour voir immédiatement si elle créera une crise de trésorerie plus tard. |

---

## Avant / après : un impact concret

**Profil utilisateur typique :** un importateur ou grossiste de biens de consommation réalisant $2M–$10M, jonglant avec les acomptes clients, les prépaiements fournisseurs à l'étranger et un service finance/opérations réduit à une seule personne.

| Routine de trésorerie hebdomadaire | Feuilles de calcul manuelles et déconnectées (avant) | Classeur de prévision de trésorerie glissante sur 16 semaines (après) |
| --- | --- | --- |
| **Où résident les données** | Dispersées dans les feuilles de commandes CRM, les tableaux de suivi des PO d'approvisionnement et les exports AR/AP de QuickBooks | **Un seul classeur Excel unifié** couvrant AR, AP, SO ouverts et PO ouverts |
| **Temps de mise à jour hebdomadaire** | ~2 heures de VLOOKUP manuels et de vérifications de dates chaque vendredi | **Moins de 5 minutes par semaine** — mettez simplement à jour la trésorerie d'ouverture et les ETA décalés |
| **Visibilité pré-facture** | Aveugle aux prépaiements fournisseurs jusqu'à l'arrivée des factures | **Suivi complet des jalons** pour les acomptes, les soldes avant expédition et les virements à l'arrivée |
| **Délai d'alerte d'insuffisance** | Découverte 24–48 heures avant l'échéance du virement | **Signalée 6–12 semaines à l'avance**, avec le temps de négocier ou de planifier |

---

## Démarrage rapide : créez votre première prévision sur 16 semaines en 5 étapes

1. **Téléchargez le fichier Excel gratuit**
   Récupérez le classeur `.xlsx` non verrouillé via la **[page de téléchargement Gratuit / Payez ce que vous voulez](https://www.theseusworkshop.com/l/16wcashflow?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=rolling-16-week-cashflow)** (ou testez d'abord la logique dans la [démo navigateur](https://hyvoid.github.io/rolling-cashflow-forecast/)).
2. **Définissez votre solde de départ et votre tampon de sécurité**
   Saisissez votre solde bancaire actuel, votre date de départ (un lundi) et votre **seuil de trésorerie minimale de sécurité** (par ex. $25,000 ou un mois de paie/loyer).
3. **Collez vos AR et AP ouverts**
   Ajoutez vos factures clients impayées et vos factures fournisseurs avec leurs dates d'échéance pour établir votre chronologie de trésorerie de référence.
4. **Saisissez les commandes clients ouvertes et les PO fournisseurs**
   Saisissez vos commandes actives non facturées avec le % d'acompte, le % de solde, les dates d'expédition/arrivée estimées et les conditions de paiement. Marquez les commandes déjà facturées pour que le moteur de déduplication les ignore.
5. **Examinez les alertes et effectuez un point hebdomadaire de 5 minutes**
   Vérifiez sur le tableau de bord 16 semaines les semaines signalées en rouge, repérez la commande exacte à l'origine de la baisse et prenez vos décisions plusieurs semaines à l'avance.

---

## Obtenez le classeur Excel complet (gratuit / payez ce que vous voulez)

Prêt à remplacer vos feuilles de calcul désordonnées par une routine de trésorerie hebdomadaire de 5 minutes qui vous garde une longueur d'avance sur chaque virement fournisseur ?

👉 **[Télécharger le modèle Excel complet de prévision de trésorerie glissante sur 16 semaines (gratuit / PWYW) →](https://www.theseusworkshop.com/l/16wcashflow?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=rolling-16-week-cashflow)**

*Aucun abonnement. Aucune macro. Fonctionne hors ligne dans Microsoft Excel — à vous de le garder et de le réutiliser chaque semaine.*

---

## Périmètre technique et limites honnêtes

Nous pensons que les outils pratiques fonctionnent mieux lorsque vous savez exactement ce pour quoi ils sont conçus — et ce pour quoi ils ne le sont pas :

- **Outil d'aide à la décision, pas logiciel comptable :** conçu pour la planification prospective de la trésorerie hebdomadaire ; il complète (sans les remplacer) QuickBooks/Xero, les états financiers formels GAAP/IFRS ou les conseils financiers agréés.
- **Conçu pour une maintenance hebdomadaire rapide :** la précision de la prévision dépend de la mise à jour de votre trésorerie d'ouverture, des nouveaux PO et des ETA d'expédition décalés (environ 5 minutes une fois par semaine).
- **Modélisation exacte des dates :** associe chaque tranche de paiement à une date précise attendue ; si vous souhaitez tester le retard des paiements clients, décalez simplement la date prévue de 1 à 2 semaines.
- **Échelle idéale :** optimisé pour les petites et moyennes entreprises gérant **5 à 50 commandes/PO ouverts simultanément** par cycle glissant dans une seule devise de base (saisissez les PO en devises étrangères à votre taux de change budgété ou couvert).

---

## Questions, retours et mises à jour du produit

Une question sur l'adaptation de ce modèle à votre flux de travail, ou une idée de nouvelle fonctionnalité ? Rejoignez la conversation sur GitHub :

- **Questions et adaptation au flux de travail :** [Posez une question sur la déduplication PO/SO, les jalons de paiement, la cartographie AR/AP ou les alertes de tampon de trésorerie](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/questions)
- **Idées et améliorations :** [Proposez de nouveaux types d'événements de trésorerie, des tests de résistance ou de nouveaux tableaux de bord](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/ideas)
- **Signaler un bug :** [Soumettez un ticket via le formulaire de rapport de bug](https://github.com/HyVoid/rolling-cashflow-forecast/issues/new?template=bug-report.yml)
- **Mises à jour du produit :** [Suivez les améliorations du modèle et les notes de version](https://github.com/HyVoid/business-decision-toolbox/discussions/categories/product-updates)

*Rappel de confidentialité : ne publiez jamais de vrais relevés bancaires, de noms de clients/fournisseurs, de numéros de compte ou de données de trésorerie confidentielles. Utilisez des montants et des dates fictifs lorsque vous partagez des exemples, et précisez si votre question concerne le classeur Excel, la démo navigateur ou l'aperçu Google Sheets.*

---

## Découvrez d'autres boîtes à outils décisionnelles prêtes à l'emploi

Ce modèle gratuit de prévision de trésorerie sur 16 semaines fait partie de la **Theseus Workshop Business Decision Toolbox** — une collection de classeurs Microsoft Excel clés en main conçus pour aider les opérateurs à résoudre de vraies décisions de prix, de coûts, de rentabilité et de flux de trésorerie sans partir d'une feuille de calcul vide.

### Stocks, commerce de gros et commerce international
- **[b2b-pricing-landed-cost-excel-model](https://github.com/HyVoid/b2b-pricing-landed-cost-excel-model)** — *Quels prix de gros et quels segments de clients préservent réellement la marge une fois le fret, les droits, les conditions de paiement et le change entièrement intégrés ?* Calculez les coûts rendus par SKU, le coût de service et les cascades de prix de marge nette.
- **[landed-cost-calculator-retail-deduction-excel](https://github.com/HyVoid/landed-cost-calculator-retail-deduction-excel)** — *Quelle est la vraie marge nette de chaque SKU une fois les coûts rendus réels et les déductions des distributeurs pris en compte ?* Réconciliez les coûts rendus estimés des PO avec le fret, les droits, le change et les déductions sur versements des distributeurs réels.
- **[Multi-Currency-Trade-Financial-Analyzer](https://github.com/HyVoid/Multi-Currency-Trade-Financial-Analyzer)** — *Quels flux commerciaux sont réellement rentables après les effets de change ?* Mesurez la rentabilité des échanges multidevises à travers les opérations transfrontalières.
- **[freight-forwarder-job-costing-excel](https://github.com/HyVoid/freight-forwarder-job-costing-excel)** — *Quelles expéditions sont réellement rentables après tous les coûts, frais et conversions de devises ?* Réconciliez les recettes, le COGS, les frais bancaires et les coûts de conteneur sur des transactions en devises mixtes.
- **[cross-entity-logistics-console](https://github.com/HyVoid/cross-entity-logistics-console)** — *Quels conteneurs et quels clients sont réellement rentables à travers les opérations douanières et de flotte ?* Consolidez les données de dédouanement et d'exécution de la flotte en une seule vue de rentabilité par conteneur.

### E-commerce et opérations de vente au détail
- **[shopify-cash-flow-forecast-excel-toolkit](https://github.com/HyVoid/shopify-cash-flow-forecast-excel-toolkit)** — *Quels engagements opérationnels créeront un problème de trésorerie au cours des douze prochaines semaines ?* Connectez les ventes Shopify, les transactions bancaires, les dépenses publicitaires et les achats de stock dans un seul cadre de flux de trésorerie.
- **[shopify-pnl-reconciliation-excel](https://github.com/HyVoid/shopify-pnl-reconciliation-excel)** — *Chaque boutique Shopify est-elle réellement rentable une fois les coûts réels par SKU, les dépenses partagées et les frais bancaires réconciliés ?* Transformez les exports multi-boutiques et les relevés bancaires en un compte de résultat mensuel fiable.
- **[ecommerce-profit-calculator-excel](https://github.com/HyVoid/ecommerce-profit-calculator-excel)** — *Quelles commandes sont réellement rentables après tous les coûts cachés et où l'argent s'écoule-t-il ?* Réconciliez les versements, l'expédition, les frais de paiement et les commissions des marketplaces sur tous les canaux.
- **[amazon-wbr-sqp-analytics-template](https://github.com/HyVoid/amazon-wbr-sqp-analytics-template)** — *Qu'a réellement changé dans l'activité cette période, et quels produits ou mots-clés l'ont piloté ?* Transformez les exports SQP d'Amazon Seller Central et de Sellerboard en revues d'affaires pour la direction.
- **[Revenue-Management-Decision-Engine](https://github.com/HyVoid/Revenue-Management-Decision-Engine)** — *Des informations suffisamment significatives ont-elles changé pour justifier un ajustement de prix ?* Gouvernez les recommandations de prix via des garde-fous qui évitent une volatilité inutile des recettes.

### Fabrication, calcul du coût des commandes et opérations de service
- **[food-manufacturing-cost-calculator-excel](https://github.com/HyVoid/food-manufacturing-cost-calculator-excel)** — *Quels produits sont réellement rentables une fois tous les coûts de fabrication répartis ?* Répartissez la main-d'œuvre d'usine, les services publics, les frais généraux et les matières sur chaque SKU.
- **[custom-label-pricing-calculator](https://github.com/HyVoid/custom-label-pricing-calculator)** — *Quel prix facturer pour une commande d'étiquettes personnalisées à chaque palier de quantité ?* Modélisez les coûts au pouce carré du support, les frais de configuration et les seuils de remise par palier de quantité.
- **[construction-job-costing-excel-template](https://github.com/HyVoid/construction-job-costing-excel-template)** — *Quels projets et quels clients d'entrepreneurs sont réellement rentables après tous les coûts de chantier ?* Reliez l'estimation des prospects, l'exécution des travaux et le suivi des coûts réels dans un seul classeur.
- **[uk-residential-costing-software](https://github.com/HyVoid/uk-residential-costing-software)** — *Ce projet de construction atteindra-t-il sa marge cible une fois la logistique de chantier, les déchets et les variations des tarifs d'artisans inclus ?* Séparez les quantités physiques des tarifs d'artisans volatils et répercutez les marges dans les devis clients.
- **[Flora-Pastry-Coffee-Shop-Operating-Control-System](https://github.com/HyVoid/Flora-Pastry-Coffee-Shop-Operating-Control-System)** — *Le magasin est-il réellement rentable après tous les coûts d'ingrédients, de main-d'œuvre et d'exploitation ?* Reliez le calcul du coût des recettes, les ventes, la consommation de stock et les dépenses d'exploitation.
- **[travel-agency-accounting-excel-template](https://github.com/HyVoid/travel-agency-accounting-excel-template)** — *Quelles réservations de voyages génèrent réellement un bénéfice net et un flux de trésorerie positif ?* Suivez les coûts par réservation, les marges brutes, le règlement AR/AP et les flux de trésorerie multidevises.

### Finance centrale, budgétisation et opérations multi-entités
- **[3-statement-financial-model-excel](https://github.com/HyVoid/3-statement-financial-model-excel)** — *À quoi ressembleront nos états financiers selon différents scénarios d'exploitation et de financement ?* Reliez recettes, dépenses, fonds de roulement et dette dans un modèle intégré à trois états.
- **[saas-finance-mrr-burn-rate-excel](https://github.com/HyVoid/saas-finance-mrr-burn-rate-excel)** — *Pouvons-nous assumer les embauches, le marketing et les engagements fournisseurs de cette semaine sans manquer de trésorerie ?* Suivez le rythme de consommation hebdomadaire, les écarts de cascade MRR/ARR, la rétention et la paie.
- **[startup-financial-model-excel](https://github.com/HyVoid/startup-financial-model-excel)** — *Notre plan de croissance manquera-t-il de trésorerie avant que la monétisation des cohortes ne suive ?* Prévoyez la consommation de trésorerie sur plusieurs années, le runway, l'économie unitaire et la dilution lors des levées de fonds.
- **[multi-entity-expense-allocation](https://github.com/HyVoid/multi-entity-expense-allocation)** — *Les coûts partagés sont-ils répartis équitablement entre les entités ?* Distribuez les factures fournisseurs entre les entités juridiques et les actifs d'exploitation selon des règles de répartition transparentes.
- **[assisted-living-cost-allocation-excel](https://github.com/HyVoid/assisted-living-cost-allocation-excel)** — *Quelle part de la marge de chaque établissement est réelle par rapport à celle issue de la répartition des coûts du siège ?* Répartissez les dépenses partagées entre les unités d'exploitation tout en réconciliant avec les totaux de l'entreprise.
- **[Personal-Business-Dual-Track-Budget-Manager](https://github.com/HyVoid/Personal-Business-Dual-Track-Budget-Manager)** — *Où la trésorerie personnelle et professionnelle est-elle mélangée ou mal répartie ?* Séparez les flux de trésorerie personnels et professionnels en pistes budgétaires suivies indépendamment.

### Immobilier, prêts et pools d'investissement
- **[Multifamily-Value-Add-Acquisition-Model](https://github.com/HyVoid/Multifamily-Value-Add-Acquisition-Model)** — *Cette acquisition immobilière crée-t-elle de la valeur nette après les hypothèses de rénovation et d'exploitation ?* Évaluez les rendements de l'immobilier collectif selon les scénarios de financement de rénovation et d'exploitation.
- **[Real-Estate-Valuation-all-in-one-calculator](https://github.com/HyVoid/Real-Estate-Valuation-all-in-one-calculator)** — *Quelle est la valeur d'un bien selon différentes méthodes d'évaluation ?* Calculez la valeur du bien selon plusieurs méthodes avec modélisation fiscale et des dépenses d'investissement (CapEx).
- **[real-estate-development-feasibility-excel](https://github.com/HyVoid/real-estate-development-feasibility-excel)** — *À quel prix maximal du terrain ce projet de développement devient-il finançable ?* Filtrez les comparables fonciers, estimez les coûts de construction et calculez les seuils de bénéfice sur coût.
- **[RTL_Loan_Sizer_Pricer](https://github.com/HyVoid/RTL_Loan_Sizer_Pricer)** — *Quelle structure de financement est soutenable selon différents scénarios d'emprunteur et de garantie ?* Comparez les scénarios de prêt à l'aide d'hypothèses de financement ajustées au risque.
- **[investment-pool-nav-excel-template](https://github.com/HyVoid/investment-pool-nav-excel-template)** — *Combien est réellement dû à chaque participant selon la date de son entrée et la valeur actuelle du pool ?* Suivez en continu la propriété du pool d'investissement grâce à une comptabilité en parts basée sur la valeur liquidative (NAV).
- **[family-loan-tracker-excel](https://github.com/HyVoid/family-loan-tracker-excel)** — *Combien est réellement dû aujourd'hui après des années de virements et d'intérêts courus ?* Réconciliez les transferts de fonds à long terme et les intérêts courus en un solde actuel clair.

---

## À propos de Theseus Workshop

Nous construisons des boîtes à outils décisionnelles Microsoft Excel pratiques et clés en main pour les chefs d'entreprise, les opérateurs et les équipes financières réduites qui souhaitent une clarté de niveau professionnel sans les prix des logiciels d'entreprise ni des configurations complexes.

Chaque classeur utilise des **formules Excel natives 100% transparentes, sans aucune macro boîte noire** — vous obtenez ainsi des réponses rapidement, personnalisez librement et prenez des décisions en toute confiance dès le premier jour.

Vous cherchez d'autres boîtes à outils Excel prêtes à l'emploi pour les prix, les coûts, la rentabilité ou la trésorerie ? **[Découvrez toute la collection Theseus Workshop →](https://www.theseusworkshop.com)**

---

## Licence

Distribué sous la [licence open source Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0).
