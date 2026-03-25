// ============ BUREAUTIQUE & MISE EN SITUATION ============
DATA.bureautique = {
  title: 'Bureautique & Mise en situation',
  icon: '&#x1F4BB;',
  subs: {

    // ──────────────────────────────────────────────
    // TRAITEMENT DE TEXTE
    // ──────────────────────────────────────────────
    traitement: {
      title: 'Traitement de texte',
      course: `
<h3>Traitement de texte</h3>
<div class="tip">
  <strong>Épreuve d'admission (coef 4) :</strong> Cette section prépare à la partie bureautique de la mise en situation professionnelle. Vous devez maîtriser les logiciels courants de traitement de texte (Word, LibreOffice Writer).
</div>

<h4>1. Les bases de la mise en forme</h4>
<p>Un document professionnel doit respecter des règles de présentation précises :</p>
<table>
  <tr><th>Élément</th><th>Description</th></tr>
  <tr><td><strong>Police</strong></td><td>Style de caractère (Arial, Times New Roman). Taille standard : 12 pt pour le corps de texte.</td></tr>
  <tr><td><strong>Gras, italique, souligné</strong></td><td>Mise en valeur du texte. Le gras pour les titres, l'italique pour les termes étrangers ou citations.</td></tr>
  <tr><td><strong>Alignement</strong></td><td>Gauche (par défaut), centré (titres), justifié (corps de texte administratif), droite (date, signature).</td></tr>
  <tr><td><strong>Interligne</strong></td><td>Espace entre les lignes. Standard : 1,15 ou 1,5 pour les documents administratifs.</td></tr>
  <tr><td><strong>Marges</strong></td><td>Espaces autour du texte. Standard : 2,5 cm de chaque côté.</td></tr>
</table>

<h4>2. Les styles et la structuration</h4>
<p>Les <strong>styles</strong> permettent d'appliquer rapidement une mise en forme cohérente :</p>
<ul>
  <li><strong>Titre 1, Titre 2, Titre 3</strong> : hiérarchie des titres</li>
  <li><strong>Normal</strong> : texte courant</li>
  <li><strong>En-tête / Pied de page</strong> : informations répétées sur chaque page (numéro de page, date, service)</li>
</ul>
<div class="tip">
  <strong>Conseil :</strong> Utiliser les styles plutôt que la mise en forme manuelle permet de générer automatiquement un sommaire et de garantir la cohérence du document.
</div>

<h4>3. Les tableaux dans un traitement de texte</h4>
<p>Un tableau permet d'organiser des données de manière structurée :</p>
<ul>
  <li><strong>Insérer un tableau</strong> : menu Insertion → Tableau (choisir le nombre de lignes et colonnes)</li>
  <li><strong>Fusionner des cellules</strong> : sélectionner plusieurs cellules → clic droit → Fusionner</li>
  <li><strong>Bordures et trames</strong> : mise en forme visuelle pour faciliter la lecture</li>
</ul>

<h4>4. Le publipostage (ou mailing)</h4>
<p>Le <strong>publipostage</strong> permet de créer un document type (lettre, étiquettes) et de le personnaliser automatiquement avec des données provenant d'une base (tableur, carnet d'adresses).</p>
<div class="example">
  <strong>Exemple :</strong> Envoyer la même convocation à 200 candidats en personnalisant le nom, l'adresse et la date de passage.<br>
  Étapes : 1) Créer le document type avec des champs de fusion (« Madame/Monsieur &lt;&lt;Nom&gt;&gt; ») → 2) Connecter la source de données → 3) Fusionner.
</div>

<h4>5. Raccourcis clavier indispensables</h4>
<table>
  <tr><th>Raccourci</th><th>Action</th></tr>
  <tr><td><strong>Ctrl + C</strong></td><td>Copier</td></tr>
  <tr><td><strong>Ctrl + V</strong></td><td>Coller</td></tr>
  <tr><td><strong>Ctrl + X</strong></td><td>Couper</td></tr>
  <tr><td><strong>Ctrl + Z</strong></td><td>Annuler</td></tr>
  <tr><td><strong>Ctrl + Y</strong></td><td>Rétablir</td></tr>
  <tr><td><strong>Ctrl + S</strong></td><td>Enregistrer</td></tr>
  <tr><td><strong>Ctrl + P</strong></td><td>Imprimer</td></tr>
  <tr><td><strong>Ctrl + A</strong></td><td>Tout sélectionner</td></tr>
  <tr><td><strong>Ctrl + G</strong> ou <strong>Ctrl + B</strong></td><td>Gras</td></tr>
  <tr><td><strong>Ctrl + I</strong></td><td>Italique</td></tr>
  <tr><td><strong>Ctrl + U</strong></td><td>Souligné</td></tr>
  <tr><td><strong>Ctrl + F</strong></td><td>Rechercher</td></tr>
  <tr><td><strong>Ctrl + H</strong></td><td>Rechercher et remplacer</td></tr>
</table>

<h4>6. Les formats de fichier</h4>
<table>
  <tr><th>Extension</th><th>Logiciel</th><th>Description</th></tr>
  <tr><td><strong>.docx</strong></td><td>Microsoft Word</td><td>Format standard Word</td></tr>
  <tr><td><strong>.odt</strong></td><td>LibreOffice Writer</td><td>Format ouvert (OpenDocument)</td></tr>
  <tr><td><strong>.pdf</strong></td><td>Tous</td><td>Format non modifiable, idéal pour la diffusion</td></tr>
  <tr><td><strong>.rtf</strong></td><td>Tous</td><td>Format universel basique</td></tr>
</table>
<div class="warning">
  <strong>Attention :</strong> Dans l'administration, le format <strong>PDF</strong> est privilégié pour les documents définitifs et le format <strong>.odt</strong> est recommandé par le Référentiel Général d'Interopérabilité (RGI).
</div>
`,
      quiz: [
        {
          q: "Quelle est la taille de police standard pour le corps de texte d'un document administratif ?",
          options: ["10 pt", "12 pt", "14 pt", "16 pt"],
          answer: 1,
          explanation: "La taille standard pour le corps de texte est <strong>12 points</strong>. Les titres peuvent être plus grands (14 ou 16 pt)."
        },
        {
          q: "Quel alignement est recommandé pour le corps de texte d'un document administratif ?",
          options: ["Aligné à gauche", "Centré", "Justifié", "Aligné à droite"],
          answer: 2,
          explanation: "Le texte <strong>justifié</strong> (aligné à gauche et à droite) est la norme pour le corps des documents administratifs. Il donne un aspect soigné et professionnel."
        },
        {
          q: "Quel raccourci clavier permet d'annuler la dernière action ?",
          options: ["Ctrl + Z", "Ctrl + Y", "Ctrl + A", "Ctrl + X"],
          answer: 0,
          explanation: "<strong>Ctrl + Z</strong> annule la dernière action. <strong>Ctrl + Y</strong> rétablit l'action annulée."
        },
        {
          q: "Qu'est-ce que le publipostage ?",
          options: [
            "Un outil de correction orthographique",
            "La création de documents personnalisés en masse à partir d'une base de données",
            "L'envoi automatique d'e-mails",
            "La mise en page automatique d'un document"
          ],
          answer: 1,
          explanation: "Le <strong>publipostage</strong> permet de créer un document type et de le personnaliser automatiquement avec des données issues d'une source (tableur, carnet d'adresses) pour produire des documents en série."
        },
        {
          q: "Quel format de fichier est recommandé par le RGI pour les documents de l'administration ?",
          options: [".docx", ".odt", ".rtf", ".txt"],
          answer: 1,
          explanation: "Le format <strong>.odt</strong> (OpenDocument) est recommandé par le Référentiel Général d'Interopérabilité (RGI) car c'est un format ouvert et interopérable."
        },
        {
          q: "Quel est le raccourci pour rechercher un mot dans un document ?",
          options: ["Ctrl + R", "Ctrl + F", "Ctrl + S", "Ctrl + G"],
          answer: 1,
          explanation: "<strong>Ctrl + F</strong> (Find) ouvre la boîte de recherche. <strong>Ctrl + H</strong> permet de rechercher et remplacer."
        },
        {
          q: "Quel format de fichier est non modifiable et idéal pour la diffusion de documents définitifs ?",
          options: [".docx", ".odt", ".pdf", ".rtf"],
          answer: 2,
          explanation: "Le format <strong>PDF</strong> (Portable Document Format) est non modifiable et conserve la mise en forme sur tous les appareils. Il est idéal pour les documents définitifs."
        },
        {
          q: "À quoi servent les styles (Titre 1, Titre 2, Normal) dans un traitement de texte ?",
          options: [
            "Uniquement à changer la couleur du texte",
            "À appliquer une mise en forme cohérente et permettre de générer un sommaire automatique",
            "À protéger le document par mot de passe",
            "À convertir le document en PDF"
          ],
          answer: 1,
          explanation: "Les <strong>styles</strong> permettent d'appliquer une mise en forme homogène dans tout le document et de générer automatiquement un sommaire basé sur la hiérarchie des titres."
        }
      ]
    },

    // ──────────────────────────────────────────────
    // TABLEUR
    // ──────────────────────────────────────────────
    tableur: {
      title: 'Tableur (Excel / Calc)',
      course: `
<h3>Tableur (Excel / LibreOffice Calc)</h3>
<div class="tip">
  <strong>Épreuve d'admission (coef 4) :</strong> Vous devez savoir utiliser un tableur pour créer des tableaux, effectuer des calculs et présenter des données.
</div>

<h4>1. Vocabulaire de base</h4>
<table>
  <tr><th>Terme</th><th>Définition</th></tr>
  <tr><td><strong>Classeur</strong></td><td>Le fichier tableur (contient plusieurs feuilles)</td></tr>
  <tr><td><strong>Feuille</strong></td><td>Un onglet dans le classeur (Feuil1, Feuil2...)</td></tr>
  <tr><td><strong>Cellule</strong></td><td>L'intersection d'une colonne (lettre) et d'une ligne (numéro). Ex : <strong>B3</strong></td></tr>
  <tr><td><strong>Plage</strong></td><td>Un ensemble de cellules. Ex : <strong>A1:C10</strong> (de A1 à C10)</td></tr>
  <tr><td><strong>Formule</strong></td><td>Un calcul commençant par le signe <strong>=</strong></td></tr>
</table>

<h4>2. Les formules essentielles</h4>
<table>
  <tr><th>Formule</th><th>Description</th><th>Exemple</th></tr>
  <tr><td><strong>=SOMME(A1:A10)</strong></td><td>Additionne les valeurs de A1 à A10</td><td>Total d'une colonne de chiffres</td></tr>
  <tr><td><strong>=MOYENNE(A1:A10)</strong></td><td>Calcule la moyenne</td><td>Moyenne des notes</td></tr>
  <tr><td><strong>=MIN(A1:A10)</strong></td><td>Valeur minimale</td><td>Note la plus basse</td></tr>
  <tr><td><strong>=MAX(A1:A10)</strong></td><td>Valeur maximale</td><td>Note la plus haute</td></tr>
  <tr><td><strong>=NB(A1:A10)</strong></td><td>Compte les cellules contenant des nombres</td><td>Nombre de valeurs saisies</td></tr>
  <tr><td><strong>=SI(condition;valeur_si_vrai;valeur_si_faux)</strong></td><td>Test conditionnel</td><td>=SI(A1>=10;"Admis";"Refusé")</td></tr>
</table>
<div class="warning">
  <strong>Attention :</strong> En français, les formules utilisent le <strong>point-virgule (;)</strong> comme séparateur d'arguments, pas la virgule.
</div>

<h4>3. Références absolues et relatives</h4>
<table>
  <tr><th>Type</th><th>Notation</th><th>Comportement lors de la copie</th></tr>
  <tr><td><strong>Relative</strong></td><td>A1</td><td>S'adapte automatiquement (A1 → B1 si copié vers la droite)</td></tr>
  <tr><td><strong>Absolue</strong></td><td>$A$1</td><td>Reste fixe, ne change pas</td></tr>
  <tr><td><strong>Mixte</strong></td><td>$A1 ou A$1</td><td>Seule la partie avec $ reste fixe</td></tr>
</table>
<div class="example">
  <strong>Exemple :</strong> Pour appliquer un taux de TVA (cellule B1) à une liste de prix :<br>
  Formule en A2 : <strong>=A2*$B$1</strong><br>
  En copiant vers le bas, A2 s'adapte (A3, A4...) mais $B$1 reste fixe.
</div>

<h4>4. Mise en forme et tri</h4>
<ul>
  <li><strong>Mise en forme des cellules</strong> : nombre, monétaire, pourcentage, date, texte</li>
  <li><strong>Mise en forme conditionnelle</strong> : colorer automatiquement les cellules selon des critères (ex : rouge si note < 10)</li>
  <li><strong>Tri</strong> : classer les données par ordre croissant ou décroissant sur une ou plusieurs colonnes</li>
  <li><strong>Filtre</strong> : afficher uniquement les lignes qui répondent à certains critères</li>
</ul>

<h4>5. Les graphiques</h4>
<p>Les graphiques permettent de représenter visuellement des données :</p>
<table>
  <tr><th>Type</th><th>Usage</th></tr>
  <tr><td><strong>Histogramme (barres)</strong></td><td>Comparer des valeurs entre catégories</td></tr>
  <tr><td><strong>Courbe</strong></td><td>Montrer une évolution dans le temps</td></tr>
  <tr><td><strong>Camembert (secteurs)</strong></td><td>Montrer la répartition en pourcentages</td></tr>
  <tr><td><strong>Barres horizontales</strong></td><td>Comparer des catégories avec des libellés longs</td></tr>
</table>

<h4>6. Formats de fichier tableur</h4>
<table>
  <tr><th>Extension</th><th>Logiciel</th></tr>
  <tr><td><strong>.xlsx</strong></td><td>Microsoft Excel</td></tr>
  <tr><td><strong>.ods</strong></td><td>LibreOffice Calc (format ouvert)</td></tr>
  <tr><td><strong>.csv</strong></td><td>Format texte universel (valeurs séparées par des virgules ou points-virgules)</td></tr>
</table>
`,
      quiz: [
        {
          q: "Comment s'appelle l'intersection d'une colonne et d'une ligne dans un tableur ?",
          options: ["Une plage", "Une cellule", "Un classeur", "Une feuille"],
          answer: 1,
          explanation: "Une <strong>cellule</strong> est l'intersection d'une colonne (lettre) et d'une ligne (numéro). Par exemple, B3 est la cellule à l'intersection de la colonne B et de la ligne 3."
        },
        {
          q: "Quelle formule permet de calculer la somme des cellules A1 à A10 ?",
          options: ["=TOTAL(A1:A10)", "=SOMME(A1:A10)", "=ADDITIONNER(A1:A10)", "=PLUS(A1:A10)"],
          answer: 1,
          explanation: "La formule <strong>=SOMME(A1:A10)</strong> additionne toutes les valeurs contenues dans les cellules de A1 à A10."
        },
        {
          q: "En français, quel séparateur utilise-t-on dans les formules de tableur ?",
          options: ["La virgule (,)", "Le point-virgule (;)", "Les deux-points (:)", "Le point (.)"],
          answer: 1,
          explanation: "En français, le <strong>point-virgule (;)</strong> sert de séparateur d'arguments dans les formules. Les deux-points (:) servent à définir une plage de cellules."
        },
        {
          q: "Que signifie la notation $A$1 dans une formule ?",
          options: [
            "Une référence relative qui s'adapte lors de la copie",
            "Une référence absolue qui reste fixe lors de la copie",
            "Une erreur de formule",
            "Une référence à une autre feuille"
          ],
          answer: 1,
          explanation: "La notation <strong>$A$1</strong> est une <strong>référence absolue</strong>. Le signe $ bloque la colonne et la ligne, de sorte que la référence ne change pas lorsqu'on copie la formule."
        },
        {
          q: "Quelle formule permet d'afficher « Admis » si la cellule A1 est supérieure ou égale à 10, et « Refusé » sinon ?",
          options: [
            "=SI(A1>=10;\"Admis\";\"Refusé\")",
            "=SOMME(A1>=10;\"Admis\";\"Refusé\")",
            "=TEST(A1>=10;\"Admis\";\"Refusé\")",
            "=CONDITION(A1>=10;\"Admis\";\"Refusé\")"
          ],
          answer: 0,
          explanation: "La fonction <strong>=SI(condition;valeur_si_vrai;valeur_si_faux)</strong> est la formule conditionnelle de base. Ici =SI(A1>=10;\"Admis\";\"Refusé\")."
        },
        {
          q: "Quel type de graphique est le plus adapté pour montrer une évolution dans le temps ?",
          options: ["Camembert (secteurs)", "Histogramme", "Courbe", "Barres horizontales"],
          answer: 2,
          explanation: "Le graphique en <strong>courbe</strong> est idéal pour montrer une évolution dans le temps, car il relie les points de données par une ligne continue."
        },
        {
          q: "Quel format de fichier tableur est un format ouvert recommandé par l'administration ?",
          options: [".xlsx", ".ods", ".csv", ".xls"],
          answer: 1,
          explanation: "Le format <strong>.ods</strong> (OpenDocument Spreadsheet) est le format ouvert recommandé. Le .csv est universel mais ne conserve pas la mise en forme."
        },
        {
          q: "Quelle est la différence entre le tri et le filtre dans un tableur ?",
          options: [
            "Le tri supprime des données, le filtre les réorganise",
            "Le tri réorganise l'ordre des données, le filtre masque temporairement certaines lignes",
            "Il n'y a aucune différence",
            "Le filtre ne fonctionne qu'avec des nombres"
          ],
          answer: 1,
          explanation: "Le <strong>tri</strong> change l'ordre d'affichage des données (croissant/décroissant). Le <strong>filtre</strong> masque temporairement les lignes qui ne correspondent pas aux critères, sans les supprimer."
        }
      ]
    },

    // ──────────────────────────────────────────────
    // MISE EN SITUATION PROFESSIONNELLE
    // ──────────────────────────────────────────────
    situation: {
      title: 'Mise en situation professionnelle',
      course: `
<h3>Mise en situation professionnelle</h3>
<div class="tip">
  <strong>Épreuve d'admission (30 min, coef 4) :</strong> Cette épreuve est la plus importante du concours. Elle vérifie votre aptitude à exercer les fonctions d'adjoint administratif dans une mise en situation concrète.
</div>

<h4>1. Le rôle de l'adjoint administratif</h4>
<p>L'adjoint administratif principal de 2ème classe exerce des fonctions variées :</p>
<ul>
  <li><strong>Accueil du public</strong> : renseigner, orienter, gérer les files d'attente</li>
  <li><strong>Gestion administrative</strong> : traitement du courrier, classement, archivage</li>
  <li><strong>Secrétariat</strong> : rédaction de courriers, gestion d'agendas, organisation de réunions</li>
  <li><strong>Saisie et traitement de données</strong> : utilisation de logiciels bureautiques et d'applications métier</li>
  <li><strong>Standard téléphonique</strong> : réception et transmission des appels</li>
</ul>

<h4>2. L'accueil du public</h4>
<p>L'accueil est une mission fondamentale de l'adjoint administratif :</p>
<table>
  <tr><th>Règle</th><th>Application</th></tr>
  <tr><td><strong>Politesse</strong></td><td>Saluer, utiliser « Madame/Monsieur », remercier</td></tr>
  <tr><td><strong>Écoute</strong></td><td>Laisser la personne s'exprimer, reformuler pour vérifier la compréhension</td></tr>
  <tr><td><strong>Orientation</strong></td><td>Diriger vers le bon service ou le bon interlocuteur</td></tr>
  <tr><td><strong>Confidentialité</strong></td><td>Ne jamais divulguer d'informations personnelles à un tiers</td></tr>
  <tr><td><strong>Neutralité</strong></td><td>Traiter tous les usagers de manière égale, sans discrimination</td></tr>
  <tr><td><strong>Gestion des conflits</strong></td><td>Rester calme, ne pas s'emporter, proposer des solutions</td></tr>
</table>
<div class="warning">
  <strong>Attention :</strong> L'agent est tenu au <strong>devoir de réserve</strong> et à la <strong>discrétion professionnelle</strong>. Il ne doit pas donner son avis personnel ni communiquer des informations confidentielles.
</div>

<h4>3. Le classement des documents</h4>
<p>Les principaux modes de classement :</p>
<table>
  <tr><th>Type</th><th>Principe</th><th>Exemple</th></tr>
  <tr><td><strong>Alphabétique</strong></td><td>Par ordre des lettres (nom de famille)</td><td>Dossiers usagers, fournisseurs</td></tr>
  <tr><td><strong>Numérique</strong></td><td>Par numéro d'ordre</td><td>Dossiers numérotés, factures</td></tr>
  <tr><td><strong>Chronologique</strong></td><td>Par date (du plus ancien au plus récent ou inversement)</td><td>Courriers, comptes-rendus</td></tr>
  <tr><td><strong>Thématique</strong></td><td>Par sujet ou catégorie</td><td>Dossiers par service, par projet</td></tr>
  <tr><td><strong>Géographique</strong></td><td>Par lieu</td><td>Dossiers par département, par commune</td></tr>
</table>
<div class="example">
  <strong>Exemple de classement mixte :</strong> Dans un service de préfecture, les dossiers peuvent être classés d'abord par <strong>thème</strong> (carte d'identité, passeport, permis de conduire), puis par <strong>ordre alphabétique</strong> du nom de l'usager à l'intérieur de chaque thème.
</div>

<h4>4. Les communications téléphoniques</h4>
<p>Règles de base pour les appels téléphoniques :</p>
<ul>
  <li><strong>Décrocher rapidement</strong> (avant la 3ème sonnerie si possible)</li>
  <li><strong>Se présenter</strong> : nom du service + prénom et nom de l'agent</li>
  <li><strong>Identifier l'interlocuteur</strong> : nom, objet de l'appel</li>
  <li><strong>Prendre note</strong> : date, heure, nom, numéro, objet, message</li>
  <li><strong>Transférer correctement</strong> : prévenir le correspondant avant de transférer, indiquer le nom du service</li>
  <li><strong>Conclure</strong> : résumer, remercier, saluer</li>
</ul>
<div class="rule">
  <strong>Fiche de message téléphonique :</strong> Date — Heure — Nom de l'appelant — Organisme — N° de téléphone — Objet — Message — Destinataire — Nom de l'agent ayant pris l'appel.
</div>

<h4>5. La gestion d'emplois du temps</h4>
<p>L'adjoint administratif peut être amené à gérer des plannings :</p>
<ul>
  <li><strong>Planifier des rendez-vous</strong> en vérifiant les disponibilités</li>
  <li><strong>Réserver des salles</strong> de réunion</li>
  <li><strong>Organiser les permanences</strong> du service</li>
  <li><strong>Gérer les absences</strong> et remplacements</li>
</ul>
<div class="tip">
  <strong>Conseil :</strong> Lors de l'épreuve, si on vous demande de planifier un emploi du temps, vérifiez les contraintes (durée des rendez-vous, temps de pause, horaires d'ouverture) avant de répondre.
</div>

<h4>6. Présentation d'un dossier</h4>
<p>On peut vous demander de constituer ou de présenter un dossier :</p>
<ul>
  <li><strong>Identifier les pièces</strong> nécessaires et les classer dans un ordre logique</li>
  <li><strong>Vérifier la complétude</strong> : toutes les pièces sont-elles présentes ?</li>
  <li><strong>Rédiger une note de synthèse</strong> résumant le contenu du dossier</li>
  <li><strong>Transmettre</strong> au bon interlocuteur dans les délais</li>
</ul>

<h4>7. Le courrier administratif</h4>
<p>Structure d'une lettre administrative :</p>
<table>
  <tr><th>Élément</th><th>Position</th></tr>
  <tr><td><strong>Timbre</strong> (service émetteur)</td><td>En haut à gauche</td></tr>
  <tr><td><strong>Lieu et date</strong></td><td>En haut à droite</td></tr>
  <tr><td><strong>Objet</strong></td><td>Sous le timbre, à gauche</td></tr>
  <tr><td><strong>Référence(s)</strong></td><td>Sous l'objet</td></tr>
  <tr><td><strong>Destinataire</strong></td><td>À droite, sous la date</td></tr>
  <tr><td><strong>Corps de la lettre</strong></td><td>Au centre</td></tr>
  <tr><td><strong>Formule de politesse</strong></td><td>Avant la signature</td></tr>
  <tr><td><strong>Signature</strong></td><td>En bas à droite (nom, qualité)</td></tr>
</table>
<div class="warning">
  <strong>Attention :</strong> La lettre administrative <strong>entre services</strong> (lettre en forme administrative) n'utilise ni « Madame/Monsieur » en appellation ni formule de politesse. Elle commence directement par l'objet et se termine par une formule comme « Je vous prie de bien vouloir... ».
</div>
`,
      quiz: [
        {
          q: "Quelle est la durée de l'épreuve d'admission (mise en situation professionnelle) ?",
          options: ["15 minutes", "30 minutes", "45 minutes", "1 heure"],
          answer: 1,
          explanation: "L'épreuve d'admission dure <strong>30 minutes</strong> et a un coefficient de <strong>4</strong>, ce qui en fait l'épreuve la plus importante du concours."
        },
        {
          q: "Quel type de classement organise les documents par date ?",
          options: ["Alphabétique", "Numérique", "Chronologique", "Thématique"],
          answer: 2,
          explanation: "Le classement <strong>chronologique</strong> organise les documents par date, du plus ancien au plus récent (ou inversement)."
        },
        {
          q: "Lors d'un appel téléphonique, que doit-on faire en premier ?",
          options: [
            "Demander le numéro de dossier",
            "Se présenter en indiquant le nom du service",
            "Mettre l'appel en attente",
            "Transférer directement au responsable"
          ],
          answer: 1,
          explanation: "La première chose à faire est de <strong>se présenter</strong> en indiquant le nom du service, puis son propre nom. Ensuite, on identifie l'interlocuteur et l'objet de l'appel."
        },
        {
          q: "Que doit respecter un agent d'accueil face à un usager mécontent ?",
          options: [
            "Lui donner raison pour calmer la situation",
            "Rester calme, écouter et proposer des solutions",
            "L'ignorer jusqu'à ce qu'il se calme",
            "Appeler immédiatement la police"
          ],
          answer: 1,
          explanation: "Face à un usager mécontent, l'agent doit <strong>rester calme</strong>, <strong>écouter</strong> sans interrompre, <strong>reformuler</strong> le problème et <strong>proposer des solutions</strong> concrètes."
        },
        {
          q: "Où se place le timbre (service émetteur) dans une lettre administrative ?",
          options: ["En haut à droite", "En haut à gauche", "En bas à gauche", "Au centre"],
          answer: 1,
          explanation: "Le <strong>timbre</strong> (identification du service émetteur) se place <strong>en haut à gauche</strong> de la lettre administrative."
        },
        {
          q: "Qu'est-ce que le devoir de réserve d'un fonctionnaire ?",
          options: [
            "L'obligation de réserver des salles de réunion",
            "L'obligation de ne pas exprimer publiquement ses opinions de manière incompatible avec ses fonctions",
            "L'obligation de garder un exemplaire de chaque document",
            "L'obligation de prendre des réserves lors d'une commande"
          ],
          answer: 1,
          explanation: "Le <strong>devoir de réserve</strong> impose au fonctionnaire de ne pas exprimer publiquement ses opinions personnelles d'une manière qui serait incompatible avec l'exercice de ses fonctions."
        },
        {
          q: "Quelles informations doit contenir une fiche de message téléphonique ?",
          options: [
            "Uniquement le nom de l'appelant",
            "Date, heure, nom de l'appelant, numéro, objet, message, destinataire",
            "Le résumé complet de la conversation",
            "L'enregistrement de l'appel"
          ],
          answer: 1,
          explanation: "Une fiche de message téléphonique complète contient : <strong>date, heure, nom de l'appelant, organisme, numéro de téléphone, objet, message, destinataire</strong> et nom de l'agent ayant pris l'appel."
        },
        {
          q: "La lettre administrative entre services utilise-t-elle une formule d'appel (Madame, Monsieur) ?",
          options: [
            "Oui, toujours",
            "Non, elle commence directement par l'objet",
            "Uniquement si le destinataire est un supérieur hiérarchique",
            "Uniquement pour les lettres urgentes"
          ],
          answer: 1,
          explanation: "La lettre en <strong>forme administrative</strong> (entre services) n'utilise ni formule d'appel ni formule de politesse. Elle se distingue de la lettre en forme personnelle (destinée à un interlocuteur extérieur)."
        },
        {
          q: "Qu'est-ce qu'une note de service ?",
          options: [
            "Un document adressé à un usager extérieur",
            "Un document interne par lequel un supérieur donne des instructions à ses agents",
            "Un résumé d'une réunion",
            "Un formulaire de demande de congé"
          ],
          answer: 1,
          explanation: "La <strong>note de service</strong> est un document interne descendant : un supérieur hiérarchique y transmet des consignes, des informations ou des directives à ses subordonnés."
        },
        {
          q: "Qu'est-ce qu'un compte rendu ?",
          options: [
            "Un document qui ordonne une action",
            "Un document qui relate fidèlement les faits ou les propos tenus lors d'une réunion",
            "Un document budgétaire",
            "Un document juridique obligatoire"
          ],
          answer: 1,
          explanation: "Le <strong>compte rendu</strong> relate de manière fidèle et objective le déroulement d'une réunion, d'un événement ou d'une activité. Il peut être exhaustif (intégral) ou synthétique."
        },
        {
          q: "Qu'est-ce qu'un bordereau d'envoi ?",
          options: [
            "Un document accompagnant l'envoi de pièces entre services pour en attester la transmission",
            "Une enveloppe spéciale pour le courrier recommandé",
            "Un formulaire de demande de fournitures",
            "Un récépissé de livraison externe"
          ],
          answer: 0,
          explanation: "Le <strong>bordereau d'envoi</strong> accompagne la transmission de documents entre services. Il liste les pièces transmises et constitue une preuve de l'envoi."
        },
        {
          q: "Qu'est-ce qu'un procès-verbal ?",
          options: [
            "Un document qui résume les décisions prises lors d'une réunion de manière officielle",
            "Un document rédigé uniquement par la police",
            "Un courrier adressé au tribunal",
            "Un formulaire de plainte"
          ],
          answer: 0,
          explanation: "Le <strong>procès-verbal (PV)</strong> est un document officiel qui consigne les débats et les décisions d'une assemblée, d'un conseil ou d'une commission. Il a une valeur juridique."
        },
        {
          q: "Qu'est-ce qu'une circulaire ?",
          options: [
            "Un document confidentiel réservé à un seul agent",
            "Un document d'information ou d'instruction adressé par une autorité à l'ensemble de ses services",
            "Un document comptable",
            "Un formulaire de demande de mutation"
          ],
          answer: 1,
          explanation: "La <strong>circulaire</strong> est un texte adressé par une autorité supérieure (ministre, recteur, préfet) à l'ensemble des services pour interpréter un texte ou donner des instructions générales."
        },
        {
          q: "Dans quel ordre logique classe-t-on les pièces d'un dossier administratif ?",
          options: [
            "Par ordre de taille des documents",
            "Par ordre chronologique, de la pièce la plus ancienne à la plus récente",
            "Par ordre alphabétique du nom de l'expéditeur",
            "Par couleur de papier"
          ],
          answer: 1,
          explanation: "Les pièces d'un dossier administratif sont généralement classées par <strong>ordre chronologique</strong> (de la plus ancienne à la plus récente), ce qui permet de suivre l'évolution du dossier dans le temps."
        }
      ]
    }
  }
};
