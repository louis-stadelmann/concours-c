// ============ MATHEMATIQUES ============
DATA.mathematiques = {
  title: 'Math\u00e9matiques',
  icon: '&#x1F522;',
  subs: {

    // ──────────────────────────────────────────────
    // NOMBRES ET OPERATIONS
    // ──────────────────────────────────────────────
    nombres: {
      title: 'Nombres et op\u00e9rations',
      course: `
<h3>Syst\u00e8me d\u00e9cimal</h3>
<p>Notre syst\u00e8me de num\u00e9ration est un syst\u00e8me <strong>d\u00e9cimal</strong> (base 10). Chaque chiffre a une <strong>valeur positionnelle</strong> selon sa place dans le nombre.</p>
<div class="example">
  <strong>Exemple :</strong> Dans le nombre <strong>3 725</strong> :<br>
  3 = 3 milliers (3 &times; 1 000)<br>
  7 = 7 centaines (7 &times; 100)<br>
  2 = 2 dizaines (2 &times; 10)<br>
  5 = 5 unit\u00e9s (5 &times; 1)
</div>

<h3>Syst\u00e8me binaire (base 2)</h3>
<p>Le syst\u00e8me binaire n'utilise que deux chiffres : <strong>0</strong> et <strong>1</strong>. Chaque position repr\u00e9sente une puissance de 2.</p>

<h4>Conversion binaire &rarr; d\u00e9cimal</h4>
<p>On multiplie chaque chiffre par la puissance de 2 correspondant \u00e0 sa position (en partant de la droite, position 0).</p>
<div class="example">
  <strong>Exemple :</strong> Convertir <strong>1101</strong> en d\u00e9cimal :<br>
  1 &times; 2&sup3; + 1 &times; 2&sup2; + 0 &times; 2&sup1; + 1 &times; 2&sup0;<br>
  = 8 + 4 + 0 + 1 = <strong>13</strong>
</div>

<h4>Conversion d\u00e9cimal &rarr; binaire</h4>
<p>On effectue des <strong>divisions successives par 2</strong> et on note les restes. On lit le r\u00e9sultat de bas en haut.</p>
<div class="example">
  <strong>Exemple :</strong> Convertir <strong>13</strong> en binaire :<br>
  13 &divide; 2 = 6 reste <strong>1</strong><br>
  6 &divide; 2 = 3 reste <strong>0</strong><br>
  3 &divide; 2 = 1 reste <strong>1</strong><br>
  1 &divide; 2 = 0 reste <strong>1</strong><br>
  Lecture de bas en haut : <strong>1101</strong>
</div>

<h3>Les 4 op\u00e9rations et priorit\u00e9s</h3>
<p>L'ordre de priorit\u00e9 des op\u00e9rations se retient par l'acronyme <strong>PEMDAS</strong> :</p>
<ol>
  <li><strong>P</strong>arenth\u00e8ses (on calcule d'abord ce qui est entre parenth\u00e8ses)</li>
  <li><strong>E</strong>xposants (puissances)</li>
  <li><strong>M</strong>ultiplication et <strong>D</strong>ivision (de gauche \u00e0 droite)</li>
  <li><strong>A</strong>ddition et <strong>S</strong>oustraction (de gauche \u00e0 droite)</li>
</ol>
<div class="example">
  <strong>Exemple :</strong> 3 + 4 &times; 2 = 3 + 8 = <strong>11</strong> (et non 14)<br>
  (3 + 4) &times; 2 = 7 &times; 2 = <strong>14</strong>
</div>
<div class="warning">
  <strong>Attention :</strong> La multiplication et la division sont prioritaires sur l'addition et la soustraction. En cas de doute, utilisez des parenth\u00e8ses !
</div>

<h3>Crit\u00e8res de divisibilit\u00e9</h3>
<table>
  <tr><th>Divisible par</th><th>Crit\u00e8re</th><th>Exemple</th></tr>
  <tr><td><strong>2</strong></td><td>Le nombre est pair (termine par 0, 2, 4, 6 ou 8)</td><td>1 246 &rarr; oui</td></tr>
  <tr><td><strong>3</strong></td><td>La somme des chiffres est divisible par 3</td><td>123 &rarr; 1+2+3 = 6 &rarr; oui</td></tr>
  <tr><td><strong>4</strong></td><td>Les deux derniers chiffres forment un nombre divisible par 4</td><td>1 324 &rarr; 24 &divide; 4 = 6 &rarr; oui</td></tr>
  <tr><td><strong>5</strong></td><td>Le nombre termine par 0 ou 5</td><td>835 &rarr; oui</td></tr>
  <tr><td><strong>9</strong></td><td>La somme des chiffres est divisible par 9</td><td>729 &rarr; 7+2+9 = 18 &rarr; oui</td></tr>
  <tr><td><strong>10</strong></td><td>Le nombre termine par 0</td><td>450 &rarr; oui</td></tr>
</table>

<h3>Nombres premiers</h3>
<p>Un <strong>nombre premier</strong> est un entier naturel sup\u00e9rieur \u00e0 1 qui n'a que deux diviseurs : <strong>1 et lui-m\u00eame</strong>.</p>
<div class="tip">
  <strong>Liste des nombres premiers jusqu'\u00e0 47 :</strong><br>
  2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47
</div>
<div class="warning">
  <strong>Attention :</strong> 2 est le seul nombre premier pair. 1 n'est <strong>pas</strong> un nombre premier.
</div>

<h3>D\u00e9composition en facteurs premiers</h3>
<p>D\u00e9composer un nombre, c'est l'\u00e9crire comme un produit de nombres premiers.</p>
<div class="example">
  <strong>Exemple :</strong> D\u00e9composer 60 :<br>
  60 = 2 &times; 30 = 2 &times; 2 &times; 15 = 2 &times; 2 &times; 3 &times; 5<br>
  Donc 60 = 2&sup2; &times; 3 &times; 5
</div>

<h3>PGCD et PPCM</h3>
<h4>PGCD (Plus Grand Commun Diviseur)</h4>
<p>Le PGCD de deux nombres est le plus grand nombre qui les divise tous les deux.</p>
<div class="rule">
  <strong>M\u00e9thode :</strong> D\u00e9composer chaque nombre en facteurs premiers, puis prendre les facteurs <strong>communs</strong> avec le plus petit exposant.
</div>
<div class="example">
  <strong>Exemple :</strong> PGCD(12, 18)<br>
  12 = 2&sup2; &times; 3<br>
  18 = 2 &times; 3&sup2;<br>
  Facteurs communs : 2 (exposant min = 1) et 3 (exposant min = 1)<br>
  PGCD = 2 &times; 3 = <strong>6</strong>
</div>

<h4>PPCM (Plus Petit Commun Multiple)</h4>
<p>Le PPCM de deux nombres est le plus petit nombre qui est multiple des deux.</p>
<div class="rule">
  <strong>M\u00e9thode :</strong> D\u00e9composer chaque nombre en facteurs premiers, puis prendre <strong>tous les facteurs</strong> avec le plus grand exposant.
</div>
<div class="example">
  <strong>Exemple :</strong> PPCM(12, 18)<br>
  12 = 2&sup2; &times; 3<br>
  18 = 2 &times; 3&sup2;<br>
  Tous les facteurs : 2 (exposant max = 2) et 3 (exposant max = 2)<br>
  PPCM = 2&sup2; &times; 3&sup2; = 4 &times; 9 = <strong>36</strong>
</div>
<div class="tip">
  <strong>Formule utile :</strong> PGCD(a, b) &times; PPCM(a, b) = a &times; b
</div>

<h3>Puissances</h3>
<p>a<sup>n</sup> signifie \u00ab a multipli\u00e9 par lui-m\u00eame n fois \u00bb.</p>
<table>
  <tr><th>R\u00e8gle</th><th>Formule</th><th>Exemple</th></tr>
  <tr><td>Produit de m\u00eame base</td><td>a<sup>n</sup> &times; a<sup>m</sup> = a<sup>n+m</sup></td><td>2&sup3; &times; 2&sup2; = 2<sup>5</sup> = 32</td></tr>
  <tr><td>Quotient de m\u00eame base</td><td>a<sup>n</sup> &divide; a<sup>m</sup> = a<sup>n&minus;m</sup></td><td>3<sup>5</sup> &divide; 3&sup2; = 3&sup3; = 27</td></tr>
  <tr><td>Puissance de puissance</td><td>(a<sup>n</sup>)<sup>m</sup> = a<sup>n&times;m</sup></td><td>(2&sup2;)&sup3; = 2<sup>6</sup> = 64</td></tr>
  <tr><td>Exposant z\u00e9ro</td><td>a<sup>0</sup> = 1</td><td>5<sup>0</sup> = 1</td></tr>
  <tr><td>Exposant n\u00e9gatif</td><td>a<sup>&minus;n</sup> = 1/a<sup>n</sup></td><td>2<sup>&minus;3</sup> = 1/8</td></tr>
</table>
`,
      quiz: [
        {
          q: "Dans le nombre 4 826, que repr\u00e9sente le chiffre 8 ?",
          options: ["8 unit\u00e9s", "8 dizaines", "8 centaines", "8 milliers"],
          answer: 2,
          explanation: "Le 8 est en troisi\u00e8me position en partant de la droite : c'est la position des centaines. 8 centaines = 800."
        },
        {
          q: "Quel est le r\u00e9sultat de 5 + 3 &times; 2 ?",
          options: ["16", "11", "10", "13"],
          answer: 1,
          explanation: "La multiplication est prioritaire sur l'addition : 3 &times; 2 = 6, puis 5 + 6 = 11."
        },
        {
          q: "Convertir le nombre binaire 1010 en d\u00e9cimal.",
          options: ["8", "10", "12", "5"],
          answer: 1,
          explanation: "1&times;2&sup3; + 0&times;2&sup2; + 1&times;2&sup1; + 0&times;2&sup0; = 8 + 0 + 2 + 0 = 10."
        },
        {
          q: "Quelle est l'\u00e9criture binaire du nombre 7 ?",
          options: ["101", "110", "111", "1000"],
          answer: 2,
          explanation: "7 = 4 + 2 + 1 = 1&times;2&sup2; + 1&times;2&sup1; + 1&times;2&sup0; = 111 en binaire."
        },
        {
          q: "Parmi ces nombres, lequel est divisible par 3 ?",
          options: ["124", "253", "531", "322"],
          answer: 2,
          explanation: "Un nombre est divisible par 3 si la somme de ses chiffres l'est. 5+3+1 = 9, qui est divisible par 3."
        },
        {
          q: "Quel est le r\u00e9sultat de (4 + 6) &times; 3 &minus; 2 ?",
          options: ["28", "30", "20", "34"],
          answer: 0,
          explanation: "Parenth\u00e8ses d'abord : 4 + 6 = 10. Puis 10 &times; 3 = 30. Enfin 30 &minus; 2 = 28."
        },
        {
          q: "Lequel de ces nombres est premier ?",
          options: ["15", "21", "23", "27"],
          answer: 2,
          explanation: "23 n'est divisible que par 1 et par lui-m\u00eame. 15 = 3&times;5, 21 = 3&times;7, 27 = 3&sup3;."
        },
        {
          q: "Quelle est la d\u00e9composition en facteurs premiers de 36 ?",
          options: ["2 &times; 3 &times; 6", "2&sup2; &times; 3&sup2;", "4 &times; 9", "6&sup2;"],
          answer: 1,
          explanation: "36 = 2 &times; 18 = 2 &times; 2 &times; 9 = 2 &times; 2 &times; 3 &times; 3 = 2&sup2; &times; 3&sup2;. Les autres ne sont pas des d\u00e9compositions en facteurs premiers (6, 4 et 9 ne sont pas premiers)."
        },
        {
          q: "Quel est le PGCD de 24 et 36 ?",
          options: ["6", "8", "12", "4"],
          answer: 2,
          explanation: "24 = 2&sup3; &times; 3 et 36 = 2&sup2; &times; 3&sup2;. Facteurs communs avec exposants min : 2&sup2; &times; 3 = 12."
        },
        {
          q: "Quel est le PPCM de 6 et 8 ?",
          options: ["48", "24", "12", "16"],
          answer: 1,
          explanation: "6 = 2 &times; 3 et 8 = 2&sup3;. Tous les facteurs avec exposants max : 2&sup3; &times; 3 = 24."
        },
        {
          q: "Que vaut 2<sup>0</sup> ?",
          options: ["0", "2", "1", "Ind\u00e9fini"],
          answer: 2,
          explanation: "Tout nombre non nul \u00e9lev\u00e9 \u00e0 la puissance 0 vaut 1. Donc 2<sup>0</sup> = 1."
        },
        {
          q: "Que vaut 3&sup2; &times; 3&sup3; ?",
          options: ["3<sup>5</sup> = 243", "3<sup>6</sup> = 729", "9<sup>5</sup>", "3<sup>5</sup> = 125"],
          answer: 0,
          explanation: "Quand on multiplie des puissances de m\u00eame base, on additionne les exposants : 3&sup2; &times; 3&sup3; = 3<sup>2+3</sup> = 3<sup>5</sup> = 243."
        },
        {
          q: "1 est-il un nombre premier ?",
          options: ["Oui", "Non", "Cela d\u00e9pend du contexte", "Oui, car il n'est divisible que par lui-m\u00eame"],
          answer: 1,
          explanation: "Par d\u00e9finition, un nombre premier doit avoir exactement deux diviseurs distincts : 1 et lui-m\u00eame. Or 1 n'a qu'un seul diviseur (1). Donc 1 n'est pas premier."
        },
        {
          q: "Le nombre 840 est-il divisible par 4 ?",
          options: ["Non", "Oui", "On ne peut pas savoir", "Seulement si 8 est divisible par 4"],
          answer: 1,
          explanation: "On regarde les deux derniers chiffres : 40. Or 40 &divide; 4 = 10, donc 840 est divisible par 4."
        },
        {
          q: "Convertir le nombre d\u00e9cimal 20 en binaire.",
          options: ["10010", "10100", "10110", "11000"],
          answer: 1,
          explanation: "20 &divide; 2 = 10 reste 0 ; 10 &divide; 2 = 5 reste 0 ; 5 &divide; 2 = 2 reste 1 ; 2 &divide; 2 = 1 reste 0 ; 1 &divide; 2 = 0 reste 1. Lecture de bas en haut : 10100."
        }
      ]
    },

    // ──────────────────────────────────────────────
    // FRACTIONS ET DECIMAUX
    // ──────────────────────────────────────────────
    fractions: {
      title: 'Fractions et d\u00e9cimaux',
      course: `
<h3>Vocabulaire</h3>
<p>Une fraction est compos\u00e9e de deux parties :</p>
<ul>
  <li>Le <strong>num\u00e9rateur</strong> (en haut) : indique combien de parts on prend</li>
  <li>Le <strong>d\u00e9nominateur</strong> (en bas) : indique en combien de parts \u00e9gales on divise le tout</li>
</ul>
<div class="example">
  <strong>Exemple :</strong> Dans la fraction <sup>3</sup>&frasl;<sub>4</sub> : le num\u00e9rateur est 3, le d\u00e9nominateur est 4. On prend 3 parts sur 4.
</div>

<h3>Simplification de fractions</h3>
<p>Pour simplifier une fraction, on divise le num\u00e9rateur et le d\u00e9nominateur par leur <strong>PGCD</strong>.</p>
<div class="rule">
  <strong>R\u00e8gle :</strong> <sup>a</sup>&frasl;<sub>b</sub> = <sup>(a &divide; PGCD)</sup>&frasl;<sub>(b &divide; PGCD)</sub>
</div>
<div class="example">
  <strong>Exemple :</strong> Simplifier <sup>12</sup>&frasl;<sub>18</sub><br>
  PGCD(12, 18) = 6<br>
  <sup>12</sup>&frasl;<sub>18</sub> = <sup>12&divide;6</sup>&frasl;<sub>18&divide;6</sub> = <sup>2</sup>&frasl;<sub>3</sub>
</div>

<h3>Addition et soustraction de fractions</h3>
<h4>M\u00eame d\u00e9nominateur</h4>
<p>On additionne (ou soustrait) les num\u00e9rateurs et on garde le d\u00e9nominateur.</p>
<div class="example">
  <sup>2</sup>&frasl;<sub>5</sub> + <sup>1</sup>&frasl;<sub>5</sub> = <sup>3</sup>&frasl;<sub>5</sub>
</div>

<h4>D\u00e9nominateurs diff\u00e9rents</h4>
<p>On met les fractions au <strong>m\u00eame d\u00e9nominateur</strong> (le PPCM des d\u00e9nominateurs), puis on additionne les num\u00e9rateurs.</p>
<div class="example">
  <strong>Exemple :</strong> <sup>1</sup>&frasl;<sub>3</sub> + <sup>1</sup>&frasl;<sub>4</sub><br>
  PPCM(3, 4) = 12<br>
  <sup>1</sup>&frasl;<sub>3</sub> = <sup>4</sup>&frasl;<sub>12</sub> et <sup>1</sup>&frasl;<sub>4</sub> = <sup>3</sup>&frasl;<sub>12</sub><br>
  <sup>4</sup>&frasl;<sub>12</sub> + <sup>3</sup>&frasl;<sub>12</sub> = <sup>7</sup>&frasl;<sub>12</sub>
</div>

<h3>Multiplication de fractions</h3>
<div class="rule">
  <strong>R\u00e8gle :</strong> On multiplie les num\u00e9rateurs entre eux et les d\u00e9nominateurs entre eux.<br>
  <sup>a</sup>&frasl;<sub>b</sub> &times; <sup>c</sup>&frasl;<sub>d</sub> = <sup>a &times; c</sup>&frasl;<sub>b &times; d</sub>
</div>
<div class="example">
  <sup>2</sup>&frasl;<sub>3</sub> &times; <sup>3</sup>&frasl;<sub>5</sub> = <sup>6</sup>&frasl;<sub>15</sub> = <sup>2</sup>&frasl;<sub>5</sub>
</div>

<h3>Division de fractions</h3>
<div class="rule">
  <strong>R\u00e8gle :</strong> Diviser par une fraction revient \u00e0 <strong>multiplier par son inverse</strong>.<br>
  <sup>a</sup>&frasl;<sub>b</sub> &divide; <sup>c</sup>&frasl;<sub>d</sub> = <sup>a</sup>&frasl;<sub>b</sub> &times; <sup>d</sup>&frasl;<sub>c</sub> = <sup>a &times; d</sup>&frasl;<sub>b &times; c</sub>
</div>
<div class="example">
  <sup>3</sup>&frasl;<sub>4</sub> &divide; <sup>2</sup>&frasl;<sub>5</sub> = <sup>3</sup>&frasl;<sub>4</sub> &times; <sup>5</sup>&frasl;<sub>2</sub> = <sup>15</sup>&frasl;<sub>8</sub>
</div>

<h3>Conversion fractions &harr; d\u00e9cimaux</h3>
<h4>Fraction &rarr; d\u00e9cimal</h4>
<p>On divise le num\u00e9rateur par le d\u00e9nominateur.</p>
<div class="example">
  <sup>3</sup>&frasl;<sub>4</sub> = 3 &divide; 4 = 0,75
</div>

<h4>D\u00e9cimal &rarr; fraction</h4>
<p>On \u00e9crit le nombre sans virgule au num\u00e9rateur, et une puissance de 10 au d\u00e9nominateur selon le nombre de d\u00e9cimales.</p>
<div class="example">
  0,35 = <sup>35</sup>&frasl;<sub>100</sub> = <sup>7</sup>&frasl;<sub>20</sub>
</div>

<h3>Arrondis</h3>
<p>Arrondir un nombre consiste \u00e0 le simplifier en gardant un certain nombre de d\u00e9cimales.</p>
<div class="rule">
  <strong>R\u00e8gle :</strong> On regarde le chiffre suivant la position d'arrondi :<br>
  &bull; Si ce chiffre est <strong>0, 1, 2, 3 ou 4</strong> : on garde le chiffre tel quel (arrondi inf\u00e9rieur)<br>
  &bull; Si ce chiffre est <strong>5, 6, 7, 8 ou 9</strong> : on ajoute 1 au chiffre pr\u00e9c\u00e9dent (arrondi sup\u00e9rieur)
</div>
<div class="example">
  <strong>Exemples :</strong><br>
  3,847 arrondi au dixi\u00e8me &rarr; 3,8 (on regarde le 4, &lt; 5)<br>
  3,847 arrondi au centi\u00e8me &rarr; 3,85 (on regarde le 7, &ge; 5)
</div>
`,
      quiz: [
        {
          q: "Quelle est la fraction <sup>18</sup>&frasl;<sub>24</sub> simplifi\u00e9e ?",
          options: ["<sup>2</sup>&frasl;<sub>3</sub>", "<sup>3</sup>&frasl;<sub>4</sub>", "<sup>9</sup>&frasl;<sub>12</sub>", "<sup>6</sup>&frasl;<sub>8</sub>"],
          answer: 1,
          explanation: "PGCD(18, 24) = 6. On divise : 18&divide;6 = 3 et 24&divide;6 = 4. Donc <sup>18</sup>&frasl;<sub>24</sub> = <sup>3</sup>&frasl;<sub>4</sub>."
        },
        {
          q: "Calculer <sup>2</sup>&frasl;<sub>3</sub> + <sup>1</sup>&frasl;<sub>4</sub>.",
          options: ["<sup>3</sup>&frasl;<sub>7</sub>", "<sup>11</sup>&frasl;<sub>12</sub>", "<sup>5</sup>&frasl;<sub>7</sub>", "<sup>8</sup>&frasl;<sub>12</sub>"],
          answer: 1,
          explanation: "PPCM(3,4) = 12. <sup>2</sup>&frasl;<sub>3</sub> = <sup>8</sup>&frasl;<sub>12</sub> et <sup>1</sup>&frasl;<sub>4</sub> = <sup>3</sup>&frasl;<sub>12</sub>. Donc <sup>8</sup>&frasl;<sub>12</sub> + <sup>3</sup>&frasl;<sub>12</sub> = <sup>11</sup>&frasl;<sub>12</sub>."
        },
        {
          q: "Calculer <sup>3</sup>&frasl;<sub>5</sub> &times; <sup>2</sup>&frasl;<sub>7</sub>.",
          options: ["<sup>5</sup>&frasl;<sub>12</sub>", "<sup>6</sup>&frasl;<sub>35</sub>", "<sup>6</sup>&frasl;<sub>12</sub>", "<sup>5</sup>&frasl;<sub>35</sub>"],
          answer: 1,
          explanation: "On multiplie num\u00e9rateurs et d\u00e9nominateurs : (3&times;2)/(5&times;7) = <sup>6</sup>&frasl;<sub>35</sub>."
        },
        {
          q: "Calculer <sup>5</sup>&frasl;<sub>6</sub> &divide; <sup>2</sup>&frasl;<sub>3</sub>.",
          options: ["<sup>10</sup>&frasl;<sub>18</sub>", "<sup>5</sup>&frasl;<sub>4</sub>", "<sup>15</sup>&frasl;<sub>12</sub>", "<sup>3</sup>&frasl;<sub>4</sub>"],
          answer: 1,
          explanation: "Diviser par <sup>2</sup>&frasl;<sub>3</sub> = multiplier par <sup>3</sup>&frasl;<sub>2</sub>. Donc <sup>5</sup>&frasl;<sub>6</sub> &times; <sup>3</sup>&frasl;<sub>2</sub> = <sup>15</sup>&frasl;<sub>12</sub> = <sup>5</sup>&frasl;<sub>4</sub>."
        },
        {
          q: "Convertir <sup>3</sup>&frasl;<sub>8</sub> en d\u00e9cimal.",
          options: ["0,25", "0,375", "0,38", "0,35"],
          answer: 1,
          explanation: "3 &divide; 8 = 0,375."
        },
        {
          q: "Convertir 0,6 en fraction irr\u00e9ductible.",
          options: ["<sup>6</sup>&frasl;<sub>10</sub>", "<sup>3</sup>&frasl;<sub>5</sub>", "<sup>2</sup>&frasl;<sub>3</sub>", "<sup>1</sup>&frasl;<sub>6</sub>"],
          answer: 1,
          explanation: "0,6 = <sup>6</sup>&frasl;<sub>10</sub>. On simplifie par PGCD(6,10) = 2 : <sup>3</sup>&frasl;<sub>5</sub>."
        },
        {
          q: "Arrondir 4,567 au dixi\u00e8me.",
          options: ["4,5", "4,6", "4,56", "4,57"],
          answer: 1,
          explanation: "On regarde le chiffre des centi\u00e8mes (6). Comme 6 &ge; 5, on arrondit 5 \u00e0 6. R\u00e9sultat : 4,6."
        },
        {
          q: "Quel est le num\u00e9rateur de la fraction <sup>7</sup>&frasl;<sub>9</sub> ?",
          options: ["9", "7", "63", "16"],
          answer: 1,
          explanation: "Le num\u00e9rateur est le nombre au-dessus de la barre de fraction : ici 7."
        },
        {
          q: "Calculer <sup>5</sup>&frasl;<sub>6</sub> &minus; <sup>1</sup>&frasl;<sub>3</sub>.",
          options: ["<sup>4</sup>&frasl;<sub>3</sub>", "<sup>1</sup>&frasl;<sub>2</sub>", "<sup>2</sup>&frasl;<sub>3</sub>", "<sup>4</sup>&frasl;<sub>6</sub>"],
          answer: 1,
          explanation: "<sup>1</sup>&frasl;<sub>3</sub> = <sup>2</sup>&frasl;<sub>6</sub>. Donc <sup>5</sup>&frasl;<sub>6</sub> &minus; <sup>2</sup>&frasl;<sub>6</sub> = <sup>3</sup>&frasl;<sub>6</sub> = <sup>1</sup>&frasl;<sub>2</sub>."
        },
        {
          q: "Convertir 0,125 en fraction irr\u00e9ductible.",
          options: ["<sup>1</sup>&frasl;<sub>4</sub>", "<sup>1</sup>&frasl;<sub>8</sub>", "<sup>125</sup>&frasl;<sub>1000</sub>", "<sup>1</sup>&frasl;<sub>5</sub>"],
          answer: 1,
          explanation: "0,125 = <sup>125</sup>&frasl;<sub>1000</sub>. On simplifie par 125 : <sup>1</sup>&frasl;<sub>8</sub>."
        },
        {
          q: "Arrondir 12,345 au centi\u00e8me.",
          options: ["12,34", "12,35", "12,3", "12,40"],
          answer: 1,
          explanation: "On regarde le chiffre des milli\u00e8mes (5). Comme 5 &ge; 5, on arrondit 4 \u00e0 5. R\u00e9sultat : 12,35."
        },
        {
          q: "Que vaut <sup>4</sup>&frasl;<sub>5</sub> en d\u00e9cimal ?",
          options: ["0,45", "0,8", "0,75", "0,85"],
          answer: 1,
          explanation: "4 &divide; 5 = 0,8."
        },
        {
          q: "Calculer <sup>1</sup>&frasl;<sub>2</sub> + <sup>1</sup>&frasl;<sub>3</sub> + <sup>1</sup>&frasl;<sub>6</sub>.",
          options: ["<sup>3</sup>&frasl;<sub>11</sub>", "1", "<sup>5</sup>&frasl;<sub>6</sub>", "<sup>3</sup>&frasl;<sub>6</sub>"],
          answer: 1,
          explanation: "PPCM(2,3,6) = 6. <sup>3</sup>&frasl;<sub>6</sub> + <sup>2</sup>&frasl;<sub>6</sub> + <sup>1</sup>&frasl;<sub>6</sub> = <sup>6</sup>&frasl;<sub>6</sub> = 1."
        },
        {
          q: "La fraction <sup>7</sup>&frasl;<sub>14</sub> simplifi\u00e9e vaut :",
          options: ["<sup>7</sup>&frasl;<sub>14</sub>", "<sup>1</sup>&frasl;<sub>2</sub>", "<sup>2</sup>&frasl;<sub>7</sub>", "<sup>1</sup>&frasl;<sub>7</sub>"],
          answer: 1,
          explanation: "PGCD(7,14) = 7. Donc <sup>7</sup>&frasl;<sub>14</sub> = <sup>1</sup>&frasl;<sub>2</sub>."
        },
        {
          q: "Calculer <sup>3</sup>&frasl;<sub>4</sub> &times; <sup>8</sup>&frasl;<sub>9</sub>.",
          options: ["<sup>24</sup>&frasl;<sub>36</sub>", "<sup>2</sup>&frasl;<sub>3</sub>", "<sup>11</sup>&frasl;<sub>13</sub>", "<sup>1</sup>&frasl;<sub>3</sub>"],
          answer: 1,
          explanation: "(3&times;8)/(4&times;9) = <sup>24</sup>&frasl;<sub>36</sub>. On simplifie par PGCD(24,36) = 12 : <sup>2</sup>&frasl;<sub>3</sub>."
        }
      ]
    },

    // ──────────────────────────────────────────────
    // POURCENTAGES ET PROPORTIONNALITE
    // ──────────────────────────────────────────────
    pourcentages: {
      title: 'Pourcentages et proportionnalit\u00e9',
      course: `
<h3>Calculer un pourcentage</h3>
<div class="rule">
  <strong>R\u00e8gle :</strong> X% de N = N &times; X/100
</div>
<div class="example">
  <strong>Exemple :</strong> 15% de 200 = 200 &times; 15/100 = 200 &times; 0,15 = <strong>30</strong>
</div>

<h3>Exprimer une proportion en pourcentage</h3>
<div class="rule">
  <strong>R\u00e8gle :</strong> Proportion en % = (partie / total) &times; 100
</div>
<div class="example">
  <strong>Exemple :</strong> 45 \u00e9l\u00e8ves sur 180 r\u00e9ussissent. Quel pourcentage ?<br>
  (45 / 180) &times; 100 = <strong>25%</strong>
</div>

<h3>Augmentation en pourcentage</h3>
<div class="rule">
  <strong>R\u00e8gle :</strong> Nouveau = Ancien &times; (1 + taux/100)<br>
  Le nombre (1 + taux/100) s'appelle le <strong>coefficient multiplicateur</strong>.
</div>
<div class="example">
  <strong>Exemple :</strong> Un article \u00e0 80 \u20ac augmente de 25%.<br>
  Coefficient : 1 + 25/100 = 1,25<br>
  Nouveau prix : 80 &times; 1,25 = <strong>100 \u20ac</strong>
</div>

<h3>Diminution en pourcentage</h3>
<div class="rule">
  <strong>R\u00e8gle :</strong> Nouveau = Ancien &times; (1 &minus; taux/100)
</div>
<div class="example">
  <strong>Exemple :</strong> Un article \u00e0 120 \u20ac baisse de 30%.<br>
  Coefficient : 1 &minus; 30/100 = 0,70<br>
  Nouveau prix : 120 &times; 0,70 = <strong>84 \u20ac</strong>
</div>

<h3>Pourcentages successifs</h3>
<div class="warning">
  <strong>Attention :</strong> Les pourcentages successifs ne s'additionnent PAS !<br>
  On multiplie les coefficients multiplicateurs.
</div>
<div class="example">
  <strong>Exemple :</strong> Un prix augmente de 10% puis baisse de 10%.<br>
  Coefficient total : 1,10 &times; 0,90 = 0,99<br>
  Le prix final est inf\u00e9rieur au prix initial (&minus;1%) !
</div>

<h3>Proportionnalit\u00e9</h3>
<p>Deux grandeurs sont <strong>proportionnelles</strong> si l'une est toujours obtenue en multipliant l'autre par un m\u00eame nombre (le <strong>coefficient de proportionnalit\u00e9</strong>).</p>

<h4>Produit en croix</h4>
<div class="rule">
  <strong>R\u00e8gle :</strong> Si <sup>a</sup>&frasl;<sub>b</sub> = <sup>c</sup>&frasl;<sub>d</sub>, alors a &times; d = b &times; c
</div>
<div class="example">
  <strong>Exemple (r\u00e8gle de trois) :</strong> 3 kg de pommes co\u00fbtent 4,50 \u20ac. Combien co\u00fbtent 5 kg ?<br>
  3 &rarr; 4,50<br>
  5 &rarr; x<br>
  x = (5 &times; 4,50) / 3 = 22,50 / 3 = <strong>7,50 \u20ac</strong>
</div>

<h3>\u00c9chelles</h3>
<div class="rule">
  <strong>R\u00e8gle :</strong> \u00c9chelle = distance sur la carte / distance r\u00e9elle<br>
  Les deux distances doivent \u00eatre dans la m\u00eame unit\u00e9.
</div>
<div class="example">
  <strong>Exemple :</strong> Sur une carte \u00e0 l'\u00e9chelle 1/25 000, 4 cm repr\u00e9sentent :<br>
  4 cm &times; 25 000 = 100 000 cm = <strong>1 000 m = 1 km</strong>
</div>

<h3>Vitesse, distance, temps</h3>
<div class="rule">
  <strong>Formules :</strong><br>
  Vitesse = Distance / Temps<br>
  Distance = Vitesse &times; Temps<br>
  Temps = Distance / Vitesse
</div>
<div class="example">
  <strong>Exemple :</strong> Un train parcourt 300 km en 2h30 (= 2,5 h).<br>
  Vitesse = 300 / 2,5 = <strong>120 km/h</strong>
</div>
`,
      quiz: [
        {
          q: "Combien vaut 20% de 350 ?",
          options: ["60", "70", "75", "80"],
          answer: 1,
          explanation: "20% de 350 = 350 &times; 20/100 = 350 &times; 0,20 = 70."
        },
        {
          q: "Dans une classe de 30 \u00e9l\u00e8ves, 12 sont des gar\u00e7ons. Quel pourcentage repr\u00e9sentent les gar\u00e7ons ?",
          options: ["30%", "36%", "40%", "42%"],
          answer: 2,
          explanation: "(12 / 30) &times; 100 = 40%."
        },
        {
          q: "Un article co\u00fbte 60 \u20ac. Apr\u00e8s une augmentation de 15%, quel est son nouveau prix ?",
          options: ["69 \u20ac", "75 \u20ac", "66 \u20ac", "72 \u20ac"],
          answer: 0,
          explanation: "Coefficient : 1 + 15/100 = 1,15. Nouveau prix : 60 &times; 1,15 = 69 \u20ac."
        },
        {
          q: "Un produit \u00e0 150 \u20ac subit une r\u00e9duction de 20%. Quel est le prix r\u00e9duit ?",
          options: ["120 \u20ac", "130 \u20ac", "110 \u20ac", "125 \u20ac"],
          answer: 0,
          explanation: "Coefficient : 1 &minus; 20/100 = 0,80. Prix r\u00e9duit : 150 &times; 0,80 = 120 \u20ac."
        },
        {
          q: "Un prix augmente de 20% puis diminue de 20%. Le prix final est :",
          options: ["\u00c9gal au prix initial", "Sup\u00e9rieur au prix initial", "Inf\u00e9rieur au prix initial (&minus;4%)", "Inf\u00e9rieur au prix initial (&minus;2%)"],
          answer: 2,
          explanation: "Coefficient total : 1,20 &times; 0,80 = 0,96. Le prix final vaut 96% du prix initial, soit une baisse de 4%."
        },
        {
          q: "3 kg de fruits co\u00fbtent 7,50 \u20ac. Combien co\u00fbtent 5 kg ?",
          options: ["10,50 \u20ac", "11,50 \u20ac", "12,50 \u20ac", "13,50 \u20ac"],
          answer: 2,
          explanation: "R\u00e8gle de trois : x = (5 &times; 7,50) / 3 = 37,50 / 3 = 12,50 \u20ac."
        },
        {
          q: "Sur une carte au 1/50 000, 6 cm repr\u00e9sentent quelle distance r\u00e9elle ?",
          options: ["3 km", "300 m", "30 km", "0,3 km"],
          answer: 0,
          explanation: "6 cm &times; 50 000 = 300 000 cm = 3 000 m = 3 km."
        },
        {
          q: "Un cycliste roule \u00e0 24 km/h pendant 1h45. Quelle distance parcourt-il ?",
          options: ["38 km", "40 km", "42 km", "44 km"],
          answer: 2,
          explanation: "1h45 = 1,75 h. Distance = 24 &times; 1,75 = 42 km."
        },
        {
          q: "Quel est le coefficient multiplicateur correspondant \u00e0 une baisse de 35% ?",
          options: ["0,35", "0,65", "1,35", "0,75"],
          answer: 1,
          explanation: "Baisse de 35% &rarr; coefficient = 1 &minus; 35/100 = 0,65."
        },
        {
          q: "Un salaire passe de 1 500 \u20ac \u00e0 1 650 \u20ac. Quel est le pourcentage d'augmentation ?",
          options: ["8%", "10%", "12%", "15%"],
          answer: 1,
          explanation: "Augmentation = 1650 &minus; 1500 = 150. Pourcentage = (150/1500) &times; 100 = 10%."
        },
        {
          q: "Une voiture parcourt 210 km en 3 heures. Quelle est sa vitesse moyenne ?",
          options: ["60 km/h", "65 km/h", "70 km/h", "75 km/h"],
          answer: 2,
          explanation: "Vitesse = Distance / Temps = 210 / 3 = 70 km/h."
        },
        {
          q: "25 est quel pourcentage de 200 ?",
          options: ["10%", "12,5%", "15%", "8%"],
          answer: 1,
          explanation: "(25 / 200) &times; 100 = 12,5%."
        },
        {
          q: "Un article sold\u00e9 \u00e0 &minus;40% co\u00fbte 48 \u20ac. Quel \u00e9tait son prix initial ?",
          options: ["72 \u20ac", "80 \u20ac", "88 \u20ac", "96 \u20ac"],
          answer: 1,
          explanation: "48 = Prix initial &times; 0,60. Donc Prix initial = 48 / 0,60 = 80 \u20ac."
        },
        {
          q: "On m\u00e9lange 2 litres de jus \u00e0 3 \u20ac/L avec 3 litres de jus \u00e0 5 \u20ac/L. Quel est le prix moyen par litre ?",
          options: ["3,80 \u20ac/L", "4,00 \u20ac/L", "4,20 \u20ac/L", "4,50 \u20ac/L"],
          answer: 2,
          explanation: "Co\u00fbt total = (2&times;3) + (3&times;5) = 6 + 15 = 21 \u20ac. Volume total = 5 L. Prix moyen = 21/5 = 4,20 \u20ac/L."
        },
        {
          q: "Combien de temps faut-il pour parcourir 180 km \u00e0 60 km/h ?",
          options: ["2h", "2h30", "3h", "3h30"],
          answer: 2,
          explanation: "Temps = Distance / Vitesse = 180 / 60 = 3 heures."
        }
      ]
    },

    // ──────────────────────────────────────────────
    // EQUATIONS
    // ──────────────────────────────────────────────
    equations: {
      title: '\u00c9quations',
      course: `
<h3>Vocabulaire</h3>
<ul>
  <li><strong>\u00c9quation</strong> : \u00e9galit\u00e9 contenant une ou plusieurs inconnues (souvent not\u00e9es x).</li>
  <li><strong>Inconnue</strong> : la valeur que l'on cherche.</li>
  <li><strong>Solution</strong> : la valeur de l'inconnue qui v\u00e9rifie l'\u00e9galit\u00e9.</li>
</ul>
<div class="example">
  <strong>Exemple :</strong> 2x + 3 = 11 est une \u00e9quation. Son inconnue est x. Sa solution est x = 4, car 2&times;4 + 3 = 11.
</div>

<h3>R\u00e9solution d'une \u00e9quation du premier degr\u00e9</h3>
<div class="rule">
  <strong>Forme g\u00e9n\u00e9rale :</strong> ax + b = c<br>
  <strong>Solution :</strong> x = (c &minus; b) / a
</div>
<p>Les \u00e9tapes de r\u00e9solution :</p>
<ol>
  <li>Isoler les termes en x d'un c\u00f4t\u00e9 et les constantes de l'autre</li>
  <li>Pour d\u00e9placer un terme, on effectue l'op\u00e9ration inverse des deux c\u00f4t\u00e9s</li>
  <li>Diviser par le coefficient de x</li>
</ol>
<div class="example">
  <strong>Exemple :</strong> R\u00e9soudre 3x + 5 = 20<br>
  3x = 20 &minus; 5<br>
  3x = 15<br>
  x = 15 / 3<br>
  x = <strong>5</strong><br>
  V\u00e9rification : 3&times;5 + 5 = 15 + 5 = 20 &#10003;
</div>

<div class="example">
  <strong>Exemple avec x des deux c\u00f4t\u00e9s :</strong> R\u00e9soudre 5x &minus; 3 = 2x + 9<br>
  5x &minus; 2x = 9 + 3<br>
  3x = 12<br>
  x = <strong>4</strong><br>
  V\u00e9rification : 5&times;4 &minus; 3 = 17 et 2&times;4 + 9 = 17 &#10003;
</div>

<h3>Mise en \u00e9quation de probl\u00e8mes</h3>
<p>Pour r\u00e9soudre un probl\u00e8me par une \u00e9quation :</p>
<ol>
  <li><strong>Choix de l'inconnue :</strong> d\u00e9finir ce que repr\u00e9sente x</li>
  <li><strong>Mise en \u00e9quation :</strong> traduire l'\u00e9nonc\u00e9 en \u00e9galit\u00e9 math\u00e9matique</li>
  <li><strong>R\u00e9solution :</strong> trouver x</li>
  <li><strong>V\u00e9rification et conclusion :</strong> v\u00e9rifier et r\u00e9pondre en phrase</li>
</ol>
<div class="example">
  <strong>Probl\u00e8me :</strong> Paul a le triple de l'\u00e2ge de L\u00e9a. La somme de leurs \u00e2ges est 48 ans. Quel est l'\u00e2ge de L\u00e9a ?<br><br>
  Soit x l'\u00e2ge de L\u00e9a. Paul a 3x ans.<br>
  x + 3x = 48<br>
  4x = 48<br>
  x = 12<br>
  <strong>L\u00e9a a 12 ans</strong> (et Paul a 36 ans). V\u00e9rification : 12 + 36 = 48 &#10003;
</div>
<div class="example">
  <strong>Probl\u00e8me :</strong> Un rectangle a un p\u00e9rim\u00e8tre de 54 cm. Sa longueur est le double de sa largeur. Quelles sont ses dimensions ?<br><br>
  Soit x la largeur. La longueur vaut 2x.<br>
  P\u00e9rim\u00e8tre = 2(L + l) = 2(2x + x) = 6x<br>
  6x = 54<br>
  x = 9<br>
  <strong>Largeur = 9 cm, Longueur = 18 cm</strong>. V\u00e9rification : 2(18+9) = 54 &#10003;
</div>

<h3>In\u00e9quations simples</h3>
<p>Une <strong>in\u00e9quation</strong> utilise un symbole d'in\u00e9galit\u00e9 (&lt;, &gt;, &le;, &ge;) au lieu du signe =.</p>
<div class="rule">
  <strong>R\u00e8gle :</strong> La r\u00e9solution est identique \u00e0 celle d'une \u00e9quation, <strong>sauf</strong> quand on multiplie ou divise par un nombre n\u00e9gatif : on <strong>inverse le sens de l'in\u00e9galit\u00e9</strong>.
</div>
<div class="example">
  <strong>Exemple :</strong> R\u00e9soudre &minus;2x + 6 &gt; 0<br>
  &minus;2x &gt; &minus;6<br>
  On divise par &minus;2, donc on inverse le signe :<br>
  x &lt; 3<br>
  Les solutions sont tous les nombres <strong>strictement inf\u00e9rieurs \u00e0 3</strong>.
</div>
<div class="warning">
  <strong>Attention :</strong> Ne jamais oublier d'inverser le sens de l'in\u00e9galit\u00e9 quand on multiplie ou divise par un nombre n\u00e9gatif !
</div>
`,
      quiz: [
        {
          q: "R\u00e9soudre l'\u00e9quation : 2x + 7 = 15",
          options: ["x = 3", "x = 4", "x = 11", "x = 8"],
          answer: 1,
          explanation: "2x = 15 &minus; 7 = 8. x = 8 / 2 = 4. V\u00e9rification : 2&times;4 + 7 = 15 &#10003;"
        },
        {
          q: "R\u00e9soudre : 5x &minus; 3 = 2x + 9",
          options: ["x = 2", "x = 3", "x = 4", "x = 6"],
          answer: 2,
          explanation: "5x &minus; 2x = 9 + 3, soit 3x = 12, donc x = 4."
        },
        {
          q: "Paul a 5 ans de plus que Marie. La somme de leurs \u00e2ges est 31. Quel est l'\u00e2ge de Marie ?",
          options: ["11 ans", "13 ans", "15 ans", "16 ans"],
          answer: 1,
          explanation: "Soit x l'\u00e2ge de Marie. Paul a x + 5. x + (x+5) = 31, soit 2x + 5 = 31, donc 2x = 26 et x = 13."
        },
        {
          q: "R\u00e9soudre : 3(x &minus; 2) = 12",
          options: ["x = 2", "x = 4", "x = 6", "x = 10"],
          answer: 2,
          explanation: "3x &minus; 6 = 12, soit 3x = 18, donc x = 6."
        },
        {
          q: "R\u00e9soudre l'in\u00e9quation : &minus;3x &gt; 9",
          options: ["x &gt; 3", "x &lt; 3", "x &gt; &minus;3", "x &lt; &minus;3"],
          answer: 3,
          explanation: "On divise par &minus;3, ce qui inverse le sens : x &lt; &minus;3."
        },
        {
          q: "Un nombre augment\u00e9 de son double vaut 27. Quel est ce nombre ?",
          options: ["7", "9", "12", "13,5"],
          answer: 1,
          explanation: "Soit x le nombre. x + 2x = 27, soit 3x = 27, donc x = 9."
        },
        {
          q: "R\u00e9soudre : <sup>x</sup>&frasl;<sub>4</sub> + 3 = 8",
          options: ["x = 5", "x = 11", "x = 20", "x = 32"],
          answer: 2,
          explanation: "<sup>x</sup>&frasl;<sub>4</sub> = 8 &minus; 3 = 5. Donc x = 5 &times; 4 = 20."
        },
        {
          q: "R\u00e9soudre : 4x &minus; 10 = x + 5",
          options: ["x = 3", "x = 5", "x = 15", "x = &minus;5"],
          answer: 1,
          explanation: "4x &minus; x = 5 + 10, soit 3x = 15, donc x = 5."
        },
        {
          q: "Un rectangle a un p\u00e9rim\u00e8tre de 40 cm. Sa longueur d\u00e9passe sa largeur de 4 cm. Quelle est la largeur ?",
          options: ["6 cm", "8 cm", "10 cm", "12 cm"],
          answer: 1,
          explanation: "Soit x la largeur. L = x + 4. P = 2(x + x + 4) = 4x + 8 = 40. 4x = 32, x = 8 cm."
        },
        {
          q: "R\u00e9soudre l'in\u00e9quation : 2x + 1 &le; 7",
          options: ["x &le; 4", "x &le; 3", "x &ge; 3", "x &le; 6"],
          answer: 1,
          explanation: "2x &le; 7 &minus; 1 = 6. x &le; 3."
        }
      ]
    },

    // ──────────────────────────────────────────────
    // GEOMETRIE ET MESURES
    // ──────────────────────────────────────────────
    geometrie: {
      title: 'G\u00e9om\u00e9trie et mesures',
      course: `
<h3>P\u00e9rim\u00e8tres</h3>
<p>Le <strong>p\u00e9rim\u00e8tre</strong> est la longueur du contour d'une figure.</p>
<table>
  <tr><th>Figure</th><th>Formule du p\u00e9rim\u00e8tre</th></tr>
  <tr><td>Carr\u00e9 (c\u00f4t\u00e9 c)</td><td>P = 4 &times; c</td></tr>
  <tr><td>Rectangle (L, l)</td><td>P = 2 &times; (L + l)</td></tr>
  <tr><td>Cercle (rayon r)</td><td>P = 2 &times; &pi; &times; r</td></tr>
  <tr><td>Triangle</td><td>P = somme des 3 c\u00f4t\u00e9s</td></tr>
</table>
<div class="example">
  <strong>Exemple :</strong> P\u00e9rim\u00e8tre d'un cercle de rayon 7 cm :<br>
  P = 2 &times; &pi; &times; 7 &asymp; 2 &times; 3,14 &times; 7 &asymp; <strong>43,96 cm</strong>
</div>

<h3>Aires</h3>
<p>L'<strong>aire</strong> (ou surface) est la mesure de l'\u00e9tendue d'une figure plane.</p>
<table>
  <tr><th>Figure</th><th>Formule de l'aire</th></tr>
  <tr><td>Carr\u00e9 (c\u00f4t\u00e9 c)</td><td>A = c&sup2;</td></tr>
  <tr><td>Rectangle (L, l)</td><td>A = L &times; l</td></tr>
  <tr><td>Parall\u00e9logramme (base b, hauteur h)</td><td>A = b &times; h</td></tr>
  <tr><td>Triangle (base b, hauteur h)</td><td>A = b &times; h / 2</td></tr>
  <tr><td>Trap\u00e8ze (grande base B, petite base b, hauteur h)</td><td>A = (B + b) &times; h / 2</td></tr>
  <tr><td>Cercle (rayon r)</td><td>A = &pi; &times; r&sup2;</td></tr>
</table>
<div class="example">
  <strong>Exemple :</strong> Aire d'un triangle de base 10 cm et de hauteur 6 cm :<br>
  A = 10 &times; 6 / 2 = <strong>30 cm&sup2;</strong>
</div>

<h3>Volumes</h3>
<table>
  <tr><th>Solide</th><th>Formule du volume</th></tr>
  <tr><td>Cube (ar\u00eate a)</td><td>V = a&sup3;</td></tr>
  <tr><td>Pav\u00e9 droit (L, l, h)</td><td>V = L &times; l &times; h</td></tr>
  <tr><td>Cylindre (rayon r, hauteur h)</td><td>V = &pi; &times; r&sup2; &times; h</td></tr>
</table>
<div class="example">
  <strong>Exemple :</strong> Volume d'un cylindre de rayon 3 cm et hauteur 10 cm :<br>
  V = &pi; &times; 3&sup2; &times; 10 = &pi; &times; 9 &times; 10 &asymp; <strong>282,74 cm&sup3;</strong>
</div>

<h3>Conversions d'unit\u00e9s</h3>

<h4>Longueurs</h4>
<table>
  <tr><th>Unit\u00e9</th><th>Abr\u00e9viation</th><th>\u00c9quivalence</th></tr>
  <tr><td>Kilom\u00e8tre</td><td>km</td><td>1 km = 1 000 m</td></tr>
  <tr><td>Hectom\u00e8tre</td><td>hm</td><td>1 hm = 100 m</td></tr>
  <tr><td>D\u00e9cam\u00e8tre</td><td>dam</td><td>1 dam = 10 m</td></tr>
  <tr><td>M\u00e8tre</td><td>m</td><td>unit\u00e9 de base</td></tr>
  <tr><td>D\u00e9cim\u00e8tre</td><td>dm</td><td>1 dm = 0,1 m</td></tr>
  <tr><td>Centim\u00e8tre</td><td>cm</td><td>1 cm = 0,01 m</td></tr>
  <tr><td>Millim\u00e8tre</td><td>mm</td><td>1 mm = 0,001 m</td></tr>
</table>
<div class="tip">
  <strong>Astuce :</strong> Pour convertir les longueurs, on multiplie ou divise par <strong>10</strong> \u00e0 chaque \u00e9chelon.
</div>

<h4>Surfaces</h4>
<table>
  <tr><th>Conversion</th><th>R\u00e8gle</th></tr>
  <tr><td>Unit\u00e9s de surface</td><td>On multiplie ou divise par <strong>100</strong> \u00e0 chaque \u00e9chelon (car 10&sup2; = 100)</td></tr>
  <tr><td>1 are (a)</td><td>= 100 m&sup2;</td></tr>
  <tr><td>1 hectare (ha)</td><td>= 10 000 m&sup2; = 100 ares</td></tr>
  <tr><td>1 km&sup2;</td><td>= 1 000 000 m&sup2; = 100 ha</td></tr>
</table>

<h4>Volumes et capacit\u00e9s</h4>
<table>
  <tr><th>Conversion</th><th>R\u00e8gle</th></tr>
  <tr><td>Unit\u00e9s de volume</td><td>On multiplie ou divise par <strong>1 000</strong> \u00e0 chaque \u00e9chelon (car 10&sup3; = 1000)</td></tr>
  <tr><td>1 dm&sup3;</td><td>= <strong>1 litre</strong> (L)</td></tr>
  <tr><td>1 m&sup3;</td><td>= 1 000 dm&sup3; = 1 000 L</td></tr>
  <tr><td>1 cm&sup3;</td><td>= 1 mL</td></tr>
</table>

<h4>Masses</h4>
<table>
  <tr><th>Conversion</th><th>\u00c9quivalence</th></tr>
  <tr><td>1 tonne (t)</td><td>= 1 000 kg</td></tr>
  <tr><td>1 kilogramme (kg)</td><td>= 1 000 g</td></tr>
  <tr><td>1 gramme (g)</td><td>= 1 000 mg</td></tr>
</table>

<h4>Temps</h4>
<table>
  <tr><th>Conversion</th><th>\u00c9quivalence</th></tr>
  <tr><td>1 minute</td><td>= 60 secondes</td></tr>
  <tr><td>1 heure</td><td>= 60 minutes = 3 600 secondes</td></tr>
  <tr><td>1 jour</td><td>= 24 heures</td></tr>
</table>
<div class="warning">
  <strong>Attention :</strong> Le syst\u00e8me horaire n'est <strong>pas d\u00e9cimal</strong>. 1h30 = 1,5 h (et non 1,30 h). Pour convertir des minutes en heures d\u00e9cimales : diviser par 60.
</div>
`,
      quiz: [
        {
          q: "Quel est le p\u00e9rim\u00e8tre d'un carr\u00e9 de c\u00f4t\u00e9 8 cm ?",
          options: ["16 cm", "24 cm", "32 cm", "64 cm"],
          answer: 2,
          explanation: "P\u00e9rim\u00e8tre du carr\u00e9 = 4 &times; c = 4 &times; 8 = 32 cm."
        },
        {
          q: "Quelle est l'aire d'un rectangle de longueur 12 cm et de largeur 5 cm ?",
          options: ["34 cm&sup2;", "60 cm&sup2;", "17 cm&sup2;", "120 cm&sup2;"],
          answer: 1,
          explanation: "Aire = L &times; l = 12 &times; 5 = 60 cm&sup2;."
        },
        {
          q: "Quelle est l'aire d'un triangle de base 14 cm et de hauteur 8 cm ?",
          options: ["112 cm&sup2;", "56 cm&sup2;", "22 cm&sup2;", "44 cm&sup2;"],
          answer: 1,
          explanation: "Aire = b &times; h / 2 = 14 &times; 8 / 2 = 56 cm&sup2;."
        },
        {
          q: "Quel est le volume d'un cube d'ar\u00eate 5 cm ?",
          options: ["25 cm&sup3;", "75 cm&sup3;", "125 cm&sup3;", "150 cm&sup3;"],
          answer: 2,
          explanation: "Volume = a&sup3; = 5&sup3; = 125 cm&sup3;."
        },
        {
          q: "Combien de m\u00e8tres font 3,5 km ?",
          options: ["35 m", "350 m", "3 500 m", "35 000 m"],
          answer: 2,
          explanation: "1 km = 1 000 m, donc 3,5 km = 3 500 m."
        },
        {
          q: "Combien de cm&sup2; font 2 m&sup2; ?",
          options: ["200 cm&sup2;", "2 000 cm&sup2;", "20 000 cm&sup2;", "200 000 cm&sup2;"],
          answer: 2,
          explanation: "1 m = 100 cm, donc 1 m&sup2; = 10 000 cm&sup2;. 2 m&sup2; = 20 000 cm&sup2;."
        },
        {
          q: "1 dm&sup3; \u00e9quivaut \u00e0 :",
          options: ["1 mL", "10 cL", "1 L", "10 L"],
          answer: 2,
          explanation: "1 dm&sup3; = 1 litre. C'est une \u00e9quivalence fondamentale \u00e0 conna\u00eetre."
        },
        {
          q: "Quel est le p\u00e9rim\u00e8tre d'un cercle de rayon 10 cm ? (prendre &pi; &asymp; 3,14)",
          options: ["31,4 cm", "62,8 cm", "314 cm", "628 cm"],
          answer: 1,
          explanation: "P = 2 &times; &pi; &times; r = 2 &times; 3,14 &times; 10 = 62,8 cm."
        },
        {
          q: "Convertir 2h15min en heures d\u00e9cimales.",
          options: ["2,15 h", "2,20 h", "2,25 h", "2,30 h"],
          answer: 2,
          explanation: "15 min = 15/60 h = 0,25 h. Donc 2h15 = 2,25 h."
        },
        {
          q: "Quelle est l'aire d'un trap\u00e8ze dont les bases mesurent 10 cm et 6 cm, et la hauteur 4 cm ?",
          options: ["40 cm&sup2;", "32 cm&sup2;", "24 cm&sup2;", "64 cm&sup2;"],
          answer: 1,
          explanation: "Aire = (B + b) &times; h / 2 = (10 + 6) &times; 4 / 2 = 16 &times; 4 / 2 = 32 cm&sup2;."
        },
        {
          q: "Quel est le volume d'un pav\u00e9 droit de dimensions 4 cm &times; 3 cm &times; 6 cm ?",
          options: ["26 cm&sup3;", "48 cm&sup3;", "72 cm&sup3;", "96 cm&sup3;"],
          answer: 2,
          explanation: "V = L &times; l &times; h = 4 &times; 3 &times; 6 = 72 cm&sup3;."
        },
        {
          q: "Combien d'hectares font 50 000 m&sup2; ?",
          options: ["0,5 ha", "5 ha", "50 ha", "500 ha"],
          answer: 1,
          explanation: "1 ha = 10 000 m&sup2;. 50 000 / 10 000 = 5 ha."
        },
        {
          q: "Convertir 4 500 g en kg.",
          options: ["0,45 kg", "4,5 kg", "45 kg", "450 kg"],
          answer: 1,
          explanation: "1 kg = 1 000 g. 4 500 / 1 000 = 4,5 kg."
        },
        {
          q: "Quelle est l'aire d'un disque de rayon 5 cm ? (prendre &pi; &asymp; 3,14)",
          options: ["31,4 cm&sup2;", "78,5 cm&sup2;", "153,86 cm&sup2;", "50 cm&sup2;"],
          answer: 1,
          explanation: "A = &pi; &times; r&sup2; = 3,14 &times; 25 = 78,5 cm&sup2;."
        },
        {
          q: "Combien de secondes y a-t-il dans 2 heures ?",
          options: ["120 s", "3 600 s", "7 200 s", "12 000 s"],
          answer: 2,
          explanation: "1 h = 3 600 s. 2 h = 2 &times; 3 600 = 7 200 s."
        }
      ]
    },

    // ──────────────────────────────────────────────
    // TABLEAU NUMERIQUE
    // ──────────────────────────────────────────────
    tableau: {
      title: 'Tableau num\u00e9rique',
      course: `
<h3>M\u00e9thodologie du tableau num\u00e9rique</h3>
<p>Le tableau num\u00e9rique est un exercice fr\u00e9quent au concours. Il consiste \u00e0 compl\u00e9ter un tableau \u00e0 partir de donn\u00e9es fournies dans un \u00e9nonc\u00e9, puis \u00e0 r\u00e9pondre \u00e0 des questions de calcul.</p>

<h4>\u00c9tape 1 : Analyser l'\u00e9nonc\u00e9</h4>
<ul>
  <li>Lire attentivement l'ensemble de l'\u00e9nonc\u00e9 avant de commencer</li>
  <li>Rep\u00e9rer les donn\u00e9es chiffr\u00e9es</li>
  <li>Identifier les unit\u00e9s (euros, pourcentages, quantit\u00e9s...)</li>
</ul>

<h4>\u00c9tape 2 : Identifier les donn\u00e9es</h4>
<ul>
  <li>Distinguer les donn\u00e9es connues des donn\u00e9es \u00e0 calculer</li>
  <li>Rep\u00e9rer les lignes et colonnes du tableau</li>
  <li>Comprendre ce que repr\u00e9sente chaque cellule</li>
</ul>

<h4>\u00c9tape 3 : Construire la structure du tableau</h4>
<ul>
  <li>Nommer les lignes et les colonnes</li>
  <li>Pr\u00e9voir une ligne et/ou une colonne pour les totaux</li>
</ul>

<h4>\u00c9tape 4 : Reporter les donn\u00e9es connues</h4>
<ul>
  <li>Placer chaque donn\u00e9e dans la bonne case</li>
  <li>V\u00e9rifier la coh\u00e9rence des unit\u00e9s</li>
</ul>

<h4>\u00c9tape 5 : Identifier et effectuer les calculs</h4>
<ul>
  <li>Calculer les valeurs manquantes par addition, soustraction, multiplication ou division</li>
  <li>Calculer les totaux de lignes et de colonnes</li>
  <li>Calculer les pourcentages demand\u00e9s</li>
</ul>

<h4>\u00c9tape 6 : V\u00e9rifier la coh\u00e9rence</h4>
<ul>
  <li>Les totaux de lignes et de colonnes doivent correspondre</li>
  <li>Le total g\u00e9n\u00e9ral calcul\u00e9 \u00e0 partir des lignes doit \u00eatre \u00e9gal \u00e0 celui calcul\u00e9 \u00e0 partir des colonnes</li>
</ul>

<h3>R\u00e8gles d'arrondis</h3>
<div class="rule">
  <strong>R\u00e8gle :</strong> Sauf indication contraire, arrondir au <strong>centi\u00e8me</strong> (2 chiffres apr\u00e8s la virgule).<br>
  &bull; Si le troisi\u00e8me chiffre apr\u00e8s la virgule est &lt; 5 : on conserve<br>
  &bull; Si le troisi\u00e8me chiffre apr\u00e8s la virgule est &ge; 5 : on arrondit au sup\u00e9rieur
</div>
<div class="example">
  <strong>Exemples :</strong><br>
  23,4537 &rarr; arrondi au centi\u00e8me = <strong>23,45</strong> (le 3&egrave;me chiffre est 3 &lt; 5)<br>
  17,8962 &rarr; arrondi au centi\u00e8me = <strong>17,90</strong> (le 3&egrave;me chiffre est 6 &ge; 5)
</div>

<h3>Exemple complet</h3>
<p>Voici un exemple pas-\u00e0-pas d'un tableau num\u00e9rique typique.</p>
<div class="example">
  <strong>\u00c9nonc\u00e9 :</strong> Un service administratif compte ses d\u00e9penses par trimestre. Au T1, les fournitures co\u00fbtent 1 200 \u20ac et les d\u00e9placements 800 \u20ac. Au T2, les fournitures co\u00fbtent 1 350 \u20ac et les d\u00e9placements 950 \u20ac. Compl\u00e9ter le tableau et calculer les totaux.
</div>

<table>
  <tr><th></th><th>Fournitures</th><th>D\u00e9placements</th><th>Total</th></tr>
  <tr><td><strong>T1</strong></td><td>1 200 \u20ac</td><td>800 \u20ac</td><td>2 000 \u20ac</td></tr>
  <tr><td><strong>T2</strong></td><td>1 350 \u20ac</td><td>950 \u20ac</td><td>2 300 \u20ac</td></tr>
  <tr><td><strong>Total</strong></td><td>2 550 \u20ac</td><td>1 750 \u20ac</td><td>4 300 \u20ac</td></tr>
</table>

<div class="tip">
  <strong>V\u00e9rification :</strong> Total g\u00e9n\u00e9ral par les lignes : 2 000 + 2 300 = 4 300 \u20ac. Total g\u00e9n\u00e9ral par les colonnes : 2 550 + 1 750 = 4 300 \u20ac. &#10003;
</div>

<p>On peut calculer le pourcentage de chaque poste :</p>
<ul>
  <li>Fournitures : (2 550 / 4 300) &times; 100 &asymp; 59,30%</li>
  <li>D\u00e9placements : (1 750 / 4 300) &times; 100 &asymp; 40,70%</li>
</ul>

<h3>Astuces pour le jour du concours</h3>
<div class="tip">
  <strong>Conseils pratiques :</strong>
  <ul>
    <li>Toujours v\u00e9rifier que les totaux de lignes et de colonnes correspondent</li>
    <li>Utiliser le total g\u00e9n\u00e9ral comme moyen de v\u00e9rification crois\u00e9e</li>
    <li>Arrondir au centi\u00e8me sauf consigne diff\u00e9rente</li>
    <li>Poser les calculs proprement pour \u00e9viter les erreurs</li>
    <li>V\u00e9rifier que les pourcentages totalisent bien 100% (aux arrondis pr\u00e8s)</li>
    <li>Ne pas h\u00e9siter \u00e0 refaire un calcul en cas de doute</li>
  </ul>
</div>
`,
      quiz: [
        {
          q: "Un tableau indique : T1 = 450 \u20ac, T2 = 520 \u20ac, T3 = 380 \u20ac. Quel est le total annuel (3 trimestres) ?",
          options: ["1 250 \u20ac", "1 350 \u20ac", "1 300 \u20ac", "1 400 \u20ac"],
          answer: 1,
          explanation: "450 + 520 + 380 = 1 350 \u20ac."
        },
        {
          q: "Le total d'une ligne est 2 400 \u20ac. Deux postes valent 900 \u20ac et 750 \u20ac. Que vaut le troisi\u00e8me poste ?",
          options: ["650 \u20ac", "700 \u20ac", "750 \u20ac", "800 \u20ac"],
          answer: 2,
          explanation: "2 400 &minus; 900 &minus; 750 = 750 \u20ac."
        },
        {
          q: "Un budget total est de 5 000 \u20ac. Le poste A repr\u00e9sente 1 250 \u20ac. Quel pourcentage cela repr\u00e9sente-t-il ?",
          options: ["20%", "25%", "30%", "15%"],
          answer: 1,
          explanation: "(1 250 / 5 000) &times; 100 = 25%."
        },
        {
          q: "Arrondir 156,4872 au centi\u00e8me.",
          options: ["156,48", "156,49", "156,50", "156,47"],
          answer: 1,
          explanation: "Le troisi\u00e8me chiffre apr\u00e8s la virgule est 7 (&ge; 5), donc on arrondit au sup\u00e9rieur : 156,49."
        },
        {
          q: "Dans un tableau, la colonne \u00ab Total \u00bb affiche 3 600 \u20ac pour une ligne. Si ce total est la somme de 4 postes \u00e9gaux, que vaut chaque poste ?",
          options: ["800 \u20ac", "900 \u20ac", "1 000 \u20ac", "1 200 \u20ac"],
          answer: 1,
          explanation: "3 600 / 4 = 900 \u20ac par poste."
        },
        {
          q: "Voici les d\u00e9penses mensuelles : janvier 1 200 \u20ac, f\u00e9vrier 980 \u20ac, mars 1 420 \u20ac. Quelle est la d\u00e9pense moyenne mensuelle arrondie au centi\u00e8me ?",
          options: ["1 150,00 \u20ac", "1 200,00 \u20ac", "1 200,33 \u20ac", "1 180,67 \u20ac"],
          answer: 1,
          explanation: "Moyenne = (1 200 + 980 + 1 420) / 3 = 3 600 / 3 = 1 200,00 \u20ac."
        },
        {
          q: "Un tableau \u00e0 double entr\u00e9e a 3 lignes et 4 colonnes de donn\u00e9es. Le total g\u00e9n\u00e9ral calcul\u00e9 par les lignes donne 8 500. Que doit donner le total par les colonnes ?",
          options: ["Il peut \u00eatre diff\u00e9rent", "8 500", "On ne peut pas savoir", "8 500 divis\u00e9 par 3"],
          answer: 1,
          explanation: "Les deux mani\u00e8res de calculer le total g\u00e9n\u00e9ral (par lignes ou par colonnes) doivent donner le m\u00eame r\u00e9sultat. C'est le principe de v\u00e9rification crois\u00e9e."
        },
        {
          q: "Un poste de d\u00e9penses passe de 2 000 \u20ac au T1 \u00e0 2 300 \u20ac au T2. Quel est le taux de variation arrondi au centi\u00e8me ?",
          options: ["13,00%", "15,00%", "12,50%", "10,00%"],
          answer: 1,
          explanation: "Variation = (2 300 &minus; 2 000) / 2 000 &times; 100 = 300/2 000 &times; 100 = 15,00%."
        },
        {
          q: "Dans un tableau, les pourcentages de trois postes sont : 42,35%, 31,28% et le troisi\u00e8me est inconnu. Que vaut le troisi\u00e8me pourcentage ?",
          options: ["26,37%", "25,37%", "27,37%", "24,37%"],
          answer: 0,
          explanation: "Les trois pourcentages doivent totaliser 100%. 100 &minus; 42,35 &minus; 31,28 = 26,37%."
        },
        {
          q: "Arrondir 8,995 au centi\u00e8me.",
          options: ["8,99", "9,00", "8,90", "9,01"],
          answer: 1,
          explanation: "Le troisi\u00e8me chiffre apr\u00e8s la virgule est 5 (&ge; 5). On arrondit le 9 des centi\u00e8mes au sup\u00e9rieur. Comme 99 + 1 = 100, le r\u00e9sultat est 9,00."
        }
      ]
    }

  }
};
