// ============ MATHEMATIQUES ============
DATA.mathematiques = {
  title: 'Mathématiques',
  icon: '&#x1F522;',
  subs: {

    // ──────────────────────────────────────────────
    // NOMBRES ET OPERATIONS
    // ──────────────────────────────────────────────
    nombres: {
      title: 'Nombres et opérations',
      course: `
<h3>Système décimal</h3>
<p>Notre système de numération est un système <strong>décimal</strong> (base 10). Chaque chiffre a une <strong>valeur positionnelle</strong> selon sa place dans le nombre.</p>
<div class="example">
  <strong>Exemple :</strong> Dans le nombre <strong>3 725</strong> :<br>
  3 = 3 milliers (3 &times; 1 000)<br>
  7 = 7 centaines (7 &times; 100)<br>
  2 = 2 dizaines (2 &times; 10)<br>
  5 = 5 unités (5 &times; 1)
</div>

<h3>Les 4 opérations et priorités</h3>
<p>L'ordre de priorité des opérations se retient par l'acronyme <strong>PEMDAS</strong> :</p>
<ol>
  <li><strong>P</strong>arenthèses (on calcule d'abord ce qui est entre parenthèses)</li>
  <li><strong>E</strong>xposants (puissances)</li>
  <li><strong>M</strong>ultiplication et <strong>D</strong>ivision (de gauche à droite)</li>
  <li><strong>A</strong>ddition et <strong>S</strong>oustraction (de gauche à droite)</li>
</ol>
<div class="example">
  <strong>Exemple :</strong> 3 + 4 &times; 2 = 3 + 8 = <strong>11</strong> (et non 14)<br>
  (3 + 4) &times; 2 = 7 &times; 2 = <strong>14</strong>
</div>
<div class="warning">
  <strong>Attention :</strong> La multiplication et la division sont prioritaires sur l'addition et la soustraction. En cas de doute, utilisez des parenthèses !
</div>

<h3>Critères de divisibilité</h3>
<table>
  <tr><th>Divisible par</th><th>Critère</th><th>Exemple</th></tr>
  <tr><td><strong>2</strong></td><td>Le nombre est pair (termine par 0, 2, 4, 6 ou 8)</td><td>1 246 &rarr; oui</td></tr>
  <tr><td><strong>3</strong></td><td>La somme des chiffres est divisible par 3</td><td>123 &rarr; 1+2+3 = 6 &rarr; oui</td></tr>
  <tr><td><strong>4</strong></td><td>Les deux derniers chiffres forment un nombre divisible par 4</td><td>1 324 &rarr; 24 &divide; 4 = 6 &rarr; oui</td></tr>
  <tr><td><strong>5</strong></td><td>Le nombre termine par 0 ou 5</td><td>835 &rarr; oui</td></tr>
  <tr><td><strong>9</strong></td><td>La somme des chiffres est divisible par 9</td><td>729 &rarr; 7+2+9 = 18 &rarr; oui</td></tr>
  <tr><td><strong>10</strong></td><td>Le nombre termine par 0</td><td>450 &rarr; oui</td></tr>
</table>

<h3>Nombres premiers</h3>
<p>Un <strong>nombre premier</strong> est un entier naturel supérieur à 1 qui n'a que deux diviseurs : <strong>1 et lui-même</strong>.</p>
<div class="tip">
  <strong>Liste des nombres premiers jusqu'à 50 :</strong><br>
  2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47
</div>
<div class="warning">
  <strong>Attention :</strong> 2 est le seul nombre premier pair. 1 n'est <strong>pas</strong> un nombre premier.
</div>

<h3>Décomposition en facteurs premiers</h3>
<p>Décomposer un nombre, c'est l'écrire comme un produit de nombres premiers.</p>
<div class="example">
  <strong>Exemple :</strong> Décomposer 60 :<br>
  60 = 2 &times; 30 = 2 &times; 2 &times; 15 = 2 &times; 2 &times; 3 &times; 5<br>
  Donc 60 = 2&sup2; &times; 3 &times; 5
</div>

<h3>PGCD et PPCM</h3>
<h4>PGCD (Plus Grand Commun Diviseur)</h4>
<p>Le PGCD de deux nombres est le plus grand nombre qui les divise tous les deux.</p>
<div class="rule">
  <strong>Méthode :</strong> Décomposer chaque nombre en facteurs premiers, puis prendre les facteurs <strong>communs</strong> avec le plus petit exposant.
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
  <strong>Méthode :</strong> Décomposer chaque nombre en facteurs premiers, puis prendre <strong>tous les facteurs</strong> avec le plus grand exposant.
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

<h3>Division euclidienne</h3>
<p>La division euclidienne de <strong>a</strong> par <strong>b</strong> donne un <strong>quotient</strong> q et un <strong>reste</strong> r tels que : a = b &times; q + r, avec 0 &le; r &lt; b.</p>
<div class="example">
  <strong>Exemple :</strong> Division de 257 par 13 :<br>
  257 = 13 &times; 19 + 10<br>
  Quotient = 19, Reste = 10
</div>

<h3>Puissances</h3>
<p>a<sup>n</sup> signifie &laquo; a multiplié par lui-même n fois &raquo;.</p>
<table>
  <tr><th>Règle</th><th>Formule</th><th>Exemple</th></tr>
  <tr><td>Produit de même base</td><td>a<sup>n</sup> &times; a<sup>m</sup> = a<sup>n+m</sup></td><td>2&sup3; &times; 2&sup2; = 2<sup>5</sup> = 32</td></tr>
  <tr><td>Quotient de même base</td><td>a<sup>n</sup> &divide; a<sup>m</sup> = a<sup>n&minus;m</sup></td><td>3<sup>5</sup> &divide; 3&sup2; = 3&sup3; = 27</td></tr>
  <tr><td>Puissance de puissance</td><td>(a<sup>n</sup>)<sup>m</sup> = a<sup>n&times;m</sup></td><td>(2&sup2;)&sup3; = 2<sup>6</sup> = 64</td></tr>
  <tr><td>Exposant zéro</td><td>a<sup>0</sup> = 1</td><td>5<sup>0</sup> = 1</td></tr>
  <tr><td>Exposant négatif</td><td>a<sup>&minus;n</sup> = 1/a<sup>n</sup></td><td>2<sup>&minus;3</sup> = 1/8</td></tr>
</table>
`,
      quiz: [
        {
          q: "Quel est le résultat de 3 + 5 &times; 2 &minus; 4 ?",
          options: ["12", "9", "6", "10"],
          answer: 1,
          explanation: "La multiplication est prioritaire. On calcule d'abord 5 &times; 2 = 10, puis 3 + 10 &minus; 4 = 9."
        },
        {
          q: "Quel est le résultat de (8 + 2) &times; 3 &minus; 5 ?",
          options: ["25", "29", "21", "30"],
          answer: 0,
          explanation: "Parenthèses d'abord : 8 + 2 = 10. Puis 10 &times; 3 = 30. Enfin 30 &minus; 5 = 25."
        },
        {
          q: "Calculez : 12 + 18 &divide; 3 &minus; 2 &times; 4",
          options: ["10", "2", "18", "22"],
          answer: 0,
          explanation: "Priorités : 18 &divide; 3 = 6 et 2 &times; 4 = 8. Puis 12 + 6 &minus; 8 = 10."
        },
        {
          q: "Quelle est la décomposition en facteurs premiers de 180 ?",
          options: ["2 &times; 3&sup2; &times; 10", "2&sup2; &times; 3&sup2; &times; 5", "2&sup3; &times; 3 &times; 5", "2 &times; 3 &times; 5&sup2;"],
          answer: 1,
          explanation: "180 = 2 &times; 90 = 2 &times; 2 &times; 45 = 2 &times; 2 &times; 9 &times; 5 = 2&sup2; &times; 3&sup2; &times; 5."
        },
        {
          q: "Calculez le PGCD de 84 et 36.",
          options: ["6", "12", "18", "4"],
          answer: 1,
          explanation: "84 = 2&sup2; &times; 3 &times; 7 et 36 = 2&sup2; &times; 3&sup2;. Facteurs communs : 2&sup2; et 3. PGCD = 4 &times; 3 = 12."
        },
        {
          q: "Quel est le reste de la division euclidienne de 257 par 13 ?",
          options: ["11", "10", "9", "12"],
          answer: 1,
          explanation: "257 = 13 &times; 19 + r. Or 13 &times; 19 = 247. Donc r = 257 &minus; 247 = 10."
        },
        {
          q: "Parmi ces nombres, lequel est premier ?",
          options: ["51", "53", "55", "57"],
          answer: 1,
          explanation: "51 = 3 &times; 17, 55 = 5 &times; 11, 57 = 3 &times; 19. Seul 53 n'est divisible que par 1 et lui-même : c'est un nombre premier."
        },
        {
          q: "Calculez 1&sup2; + 2&sup2; + 3&sup2; + 4&sup2;.",
          options: ["20", "25", "30", "36"],
          answer: 2,
          explanation: "1&sup2; = 1, 2&sup2; = 4, 3&sup2; = 9, 4&sup2; = 16. Total : 1 + 4 + 9 + 16 = 30."
        },
        {
          q: "Parmi ces nombres, lequel est divisible par 9 ?",
          options: ["253", "621", "514", "730"],
          answer: 1,
          explanation: "Critère de divisibilité par 9 : la somme des chiffres doit être divisible par 9. Pour 621 : 6 + 2 + 1 = 9. C'est divisible par 9."
        },
        {
          q: "Calculez le PPCM de 15 et 20.",
          options: ["30", "60", "100", "300"],
          answer: 1,
          explanation: "15 = 3 &times; 5 et 20 = 2&sup2; &times; 5. PPCM = 2&sup2; &times; 3 &times; 5 = 60."
        },
        {
          q: "Quel est le quotient de la division euclidienne de 345 par 16 ?",
          options: ["20", "21", "22", "19"],
          answer: 1,
          explanation: "16 &times; 21 = 336 et 16 &times; 22 = 352 &gt; 345. Donc le quotient est 21 (reste = 345 &minus; 336 = 9)."
        },
        {
          q: "Lequel de ces nombres n'est PAS divisible par 4 ?",
          options: ["1 324", "2 516", "3 418", "4 832"],
          answer: 2,
          explanation: "On regarde les deux derniers chiffres : 24 &divide; 4 = 6 (oui), 16 &divide; 4 = 4 (oui), 18 &divide; 4 = 4,5 (non), 32 &divide; 4 = 8 (oui). 3 418 n'est pas divisible par 4."
        },
        {
          q: "Quel est le résultat de 2<sup>5</sup> ?",
          options: ["16", "32", "64", "10"],
          answer: 1,
          explanation: "2<sup>5</sup> = 2 &times; 2 &times; 2 &times; 2 &times; 2 = 32."
        },
        {
          q: "Simplifiez 2&sup3; &times; 2<sup>4</sup>.",
          options: ["2<sup>7</sup> = 128", "2<sup>12</sup> = 4 096", "4<sup>7</sup>", "2<sup>7</sup> = 64"],
          answer: 0,
          explanation: "Même base, on additionne les exposants : 2&sup3; &times; 2<sup>4</sup> = 2<sup>3+4</sup> = 2<sup>7</sup> = 128."
        },
        {
          q: "Quelle est la décomposition en facteurs premiers de 126 ?",
          options: ["2 &times; 3&sup2; &times; 7", "2 &times; 7 &times; 9", "2&sup2; &times; 3 &times; 7", "6 &times; 21"],
          answer: 0,
          explanation: "126 = 2 &times; 63 = 2 &times; 9 &times; 7 = 2 &times; 3&sup2; &times; 7."
        },
        {
          q: "Quel est le PGCD de 48 et 60 ?",
          options: ["6", "12", "24", "4"],
          answer: 1,
          explanation: "48 = 2<sup>4</sup> &times; 3 et 60 = 2&sup2; &times; 3 &times; 5. Facteurs communs : 2&sup2; et 3. PGCD = 4 &times; 3 = 12."
        },
        {
          q: "Parmi ces nombres, lequel est divisible à la fois par 3 et par 5 ?",
          options: ["124", "255", "322", "413"],
          answer: 1,
          explanation: "Divisible par 5 : termine par 0 ou 5 &rarr; 255. Divisible par 3 : 2 + 5 + 5 = 12, divisible par 3 &rarr; oui. 255 est divisible par 3 et par 5."
        },
        {
          q: "Calculez : 4 &times; (7 &minus; 3)&sup2; + 1",
          options: ["65", "33", "57", "113"],
          answer: 0,
          explanation: "Parenthèses : 7 &minus; 3 = 4. Puissance : 4&sup2; = 16. Multiplication : 4 &times; 16 = 64. Addition : 64 + 1 = 65."
        },
        {
          q: "Quel est le résultat de 10&sup3; &divide; 10&sup2; ?",
          options: ["1", "10", "100", "1 000"],
          answer: 1,
          explanation: "Même base, on soustrait les exposants : 10&sup3; &divide; 10&sup2; = 10<sup>3&minus;2</sup> = 10<sup>1</sup> = 10."
        },
        {
          q: "Combien de diviseurs a le nombre 12 ?",
          options: ["4", "5", "6", "8"],
          answer: 2,
          explanation: "Les diviseurs de 12 sont : 1, 2, 3, 4, 6, 12. Il y en a 6."
        }
      ]
    },

    // ──────────────────────────────────────────────
    // FRACTIONS ET DÉCIMAUX
    // ──────────────────────────────────────────────
    fractions: {
      title: 'Fractions et décimaux',
      course: `
<h3>Fractions : rappels</h3>
<p>Une fraction représente une partie d'un tout. Elle s'écrit <strong>a/b</strong> où <strong>a</strong> est le numérateur et <strong>b</strong> le dénominateur.</p>
<div class="rule">
  <strong>Fraction irréductible :</strong> une fraction est irréductible quand le numérateur et le dénominateur n'ont plus de diviseur commun autre que 1. On simplifie en divisant par le PGCD.
</div>
<div class="example">
  <strong>Exemple :</strong> Simplifier 42/56 :<br>
  PGCD(42, 56) = 14<br>
  42 &divide; 14 = 3 et 56 &divide; 14 = 4<br>
  Donc 42/56 = <strong>3/4</strong>
</div>

<h3>Opérations sur les fractions</h3>

<h4>Addition et soustraction</h4>
<div class="rule">
  <strong>Règle :</strong> Pour additionner ou soustraire deux fractions, il faut les mettre au <strong>même dénominateur</strong> (le PPCM des dénominateurs).
</div>
<div class="example">
  <strong>Exemple :</strong> 3/4 &minus; 2/3<br>
  PPCM(4, 3) = 12<br>
  3/4 = 9/12 et 2/3 = 8/12<br>
  9/12 &minus; 8/12 = <strong>1/12</strong>
</div>

<h4>Multiplication</h4>
<div class="rule">
  <strong>Règle :</strong> On multiplie les numérateurs entre eux et les dénominateurs entre eux.
</div>
<div class="example">
  <strong>Exemple :</strong> 2/3 &times; 5/7 = (2 &times; 5) / (3 &times; 7) = <strong>10/21</strong>
</div>

<h4>Division</h4>
<div class="rule">
  <strong>Règle :</strong> Diviser par une fraction, c'est multiplier par son <strong>inverse</strong>.
</div>
<div class="example">
  <strong>Exemple :</strong> 3/4 &divide; 2/5 = 3/4 &times; 5/2 = 15/8
</div>

<h3>Conversion fraction &harr; décimal</h3>
<div class="rule">
  <strong>Fraction &rarr; décimal :</strong> On divise le numérateur par le dénominateur.<br>
  <strong>Décimal &rarr; fraction :</strong> On écrit le nombre sans la virgule au numérateur, et la puissance de 10 correspondante au dénominateur, puis on simplifie.
</div>
<div class="example">
  <strong>Exemple :</strong> 0,375 = 375/1000<br>
  PGCD(375, 1000) = 125<br>
  375 &divide; 125 = 3 et 1000 &divide; 125 = 8<br>
  Donc 0,375 = <strong>3/8</strong>
</div>

<h3>Fractions décimales courantes</h3>
<table>
  <tr><th>Fraction</th><th>Décimal</th></tr>
  <tr><td>1/2</td><td>0,5</td></tr>
  <tr><td>1/3</td><td>0,333...</td></tr>
  <tr><td>1/4</td><td>0,25</td></tr>
  <tr><td>1/5</td><td>0,2</td></tr>
  <tr><td>3/4</td><td>0,75</td></tr>
  <tr><td>2/5</td><td>0,4</td></tr>
  <tr><td>3/8</td><td>0,375</td></tr>
</table>

<h3>Comparaison de fractions</h3>
<div class="rule">
  <strong>Méthode :</strong> Pour comparer des fractions, on les met au même dénominateur ou on les convertit en décimaux.
</div>
<div class="example">
  <strong>Exemple :</strong> Ranger 2/3, 5/8, 7/12 dans l'ordre croissant.<br>
  PPCM(3, 8, 12) = 24<br>
  2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24<br>
  Ordre croissant : 7/12 &lt; 5/8 &lt; 2/3
</div>

<h3>Arrondis</h3>
<div class="rule">
  <strong>Règle :</strong> Pour arrondir au dixième (1 chiffre après la virgule), on regarde le chiffre des centièmes : s'il est &ge; 5, on arrondit au-dessus ; sinon, on garde.
</div>
<div class="example">
  <strong>Exemple :</strong> 3,847 arrondi au dixième &rarr; 3,8 (car le centième 4 &lt; 5)<br>
  3,853 arrondi au dixième &rarr; 3,9 (car le centième 5 &ge; 5)
</div>
`,
      quiz: [
        {
          q: "Calculez 3/4 &minus; 2/3.",
          options: ["1/7", "1/12", "5/12", "1/6"],
          answer: 1,
          explanation: "Dénominateur commun = 12. 3/4 = 9/12, 2/3 = 8/12. Donc 9/12 &minus; 8/12 = 1/12."
        },
        {
          q: "Simplifiez la fraction 42/56.",
          options: ["6/8", "3/4", "7/8", "21/28"],
          answer: 1,
          explanation: "PGCD(42, 56) = 14. On divise : 42 &divide; 14 = 3 et 56 &divide; 14 = 4. Donc 42/56 = 3/4."
        },
        {
          q: "Convertissez 0,375 en fraction irréductible.",
          options: ["3/8", "37/100", "375/100", "15/40"],
          answer: 0,
          explanation: "0,375 = 375/1000. PGCD(375, 1000) = 125. 375 &divide; 125 = 3 et 1000 &divide; 125 = 8. Donc 0,375 = 3/8."
        },
        {
          q: "Rangez dans l'ordre croissant : 2/3, 5/8, 7/12.",
          options: ["5/8 < 7/12 < 2/3", "7/12 < 5/8 < 2/3", "7/12 < 2/3 < 5/8", "2/3 < 5/8 < 7/12"],
          answer: 1,
          explanation: "Dénominateur commun = 24. 2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24. Ordre : 14/24 < 15/24 < 16/24, soit 7/12 < 5/8 < 2/3."
        },
        {
          q: "Calculez 2/5 + 3/10.",
          options: ["5/15", "1/2", "7/10", "1"],
          answer: 2,
          explanation: "Dénominateur commun = 10. 2/5 = 4/10. Donc 4/10 + 3/10 = 7/10."
        },
        {
          q: "Calculez 5/6 &times; 3/10.",
          options: ["15/60", "1/4", "1/2", "8/16"],
          answer: 1,
          explanation: "5/6 &times; 3/10 = 15/60. On simplifie : PGCD(15, 60) = 15. 15 &divide; 15 = 1, 60 &divide; 15 = 4. Donc 15/60 = 1/4."
        },
        {
          q: "Calculez 4/5 &divide; 2/3.",
          options: ["6/5", "8/15", "2/5", "12/10"],
          answer: 0,
          explanation: "Diviser par 2/3, c'est multiplier par 3/2. 4/5 &times; 3/2 = 12/10 = 6/5."
        },
        {
          q: "Quelle fraction irréductible est égale à 0,6 ?",
          options: ["6/10", "3/5", "60/100", "12/20"],
          answer: 1,
          explanation: "0,6 = 6/10. PGCD(6, 10) = 2. 6 &divide; 2 = 3, 10 &divide; 2 = 5. Donc 0,6 = 3/5."
        },
        {
          q: "Simplifiez 36/48.",
          options: ["9/12", "6/8", "3/4", "18/24"],
          answer: 2,
          explanation: "PGCD(36, 48) = 12. 36 &divide; 12 = 3, 48 &divide; 12 = 4. Donc 36/48 = 3/4."
        },
        {
          q: "Calculez 1/3 + 1/4 + 1/6.",
          options: ["3/13", "3/4", "1/2", "11/12"],
          answer: 1,
          explanation: "Dénominateur commun = 12. 1/3 = 4/12, 1/4 = 3/12, 1/6 = 2/12. Somme = 4/12 + 3/12 + 2/12 = 9/12 = 3/4."
        },
        {
          q: "Quelle est la valeur décimale de 7/8 ?",
          options: ["0,75", "0,875", "0,7", "0,78"],
          answer: 1,
          explanation: "7 &divide; 8 = 0,875."
        },
        {
          q: "Calculez 5/3 &minus; 7/6.",
          options: ["1/2", "1/6", "2/3", "1/3"],
          answer: 0,
          explanation: "Dénominateur commun = 6. 5/3 = 10/6. Donc 10/6 &minus; 7/6 = 3/6 = 1/2."
        },
        {
          q: "Arrondissez 3,847 au dixième.",
          options: ["3,9", "3,8", "3,85", "4,0"],
          answer: 1,
          explanation: "On regarde le chiffre des centièmes : 4. Comme 4 < 5, on garde le dixième tel quel : 3,8."
        },
        {
          q: "Convertissez 5/4 en nombre décimal.",
          options: ["1,20", "1,25", "0,80", "1,50"],
          answer: 1,
          explanation: "5 &divide; 4 = 1,25."
        },
        {
          q: "Quelle fraction est la plus grande : 4/7 ou 5/9 ?",
          options: ["4/7", "5/9", "Elles sont égales", "On ne peut pas comparer"],
          answer: 0,
          explanation: "Dénominateur commun = 63. 4/7 = 36/63, 5/9 = 35/63. 36/63 > 35/63, donc 4/7 > 5/9."
        }
      ]
    },

    // ──────────────────────────────────────────────
    // POURCENTAGES ET PROPORTIONNALITÉ
    // ──────────────────────────────────────────────
    pourcentages: {
      title: 'Pourcentages et proportionnalité',
      course: `
<h3>Calculer un pourcentage</h3>
<div class="rule">
  <strong>t% d'une valeur V</strong> = V &times; t / 100
</div>
<div class="example">
  <strong>Exemple :</strong> 15% de 240 = 240 &times; 15 / 100 = 240 &times; 0,15 = <strong>36</strong>
</div>

<h3>Exprimer une proportion en pourcentage</h3>
<div class="rule">
  <strong>Formule :</strong> Pourcentage = (partie / total) &times; 100
</div>
<div class="example">
  <strong>Exemple :</strong> 45 élèves sur 180 sont absents. Proportion = (45 / 180) &times; 100 = <strong>25%</strong>
</div>

<h3>Augmentation et diminution en pourcentage</h3>
<div class="rule">
  <strong>Augmentation de t% :</strong> Nouveau prix = Prix &times; (1 + t/100)<br>
  <strong>Diminution de t% :</strong> Nouveau prix = Prix &times; (1 &minus; t/100)
</div>
<div class="example">
  <strong>Exemple :</strong><br>
  Augmentation de 20% sur 150 &euro; : 150 &times; 1,20 = <strong>180 &euro;</strong><br>
  Réduction de 30% sur 80 &euro; : 80 &times; 0,70 = <strong>56 &euro;</strong>
</div>

<h4>Coefficient multiplicateur</h4>
<table>
  <tr><th>Variation</th><th>Coefficient</th><th>Exemple</th></tr>
  <tr><td>+10%</td><td>1,10</td><td>200 &times; 1,10 = 220</td></tr>
  <tr><td>+25%</td><td>1,25</td><td>200 &times; 1,25 = 250</td></tr>
  <tr><td>&minus;15%</td><td>0,85</td><td>200 &times; 0,85 = 170</td></tr>
  <tr><td>&minus;30%</td><td>0,70</td><td>200 &times; 0,70 = 140</td></tr>
</table>

<h3>Retrouver le prix initial</h3>
<div class="rule">
  <strong>Méthode :</strong> Si le prix final est P<sub>f</sub> après une variation de t%, alors :<br>
  Prix initial = P<sub>f</sub> &divide; coefficient multiplicateur
</div>
<div class="example">
  <strong>Exemple :</strong> Après une réduction de 30%, un article coûte 56 &euro;.<br>
  Coefficient = 0,70. Prix initial = 56 &divide; 0,70 = <strong>80 &euro;</strong>
</div>

<h3>Pourcentages successifs</h3>
<div class="warning">
  <strong>Attention :</strong> On ne peut PAS additionner les pourcentages ! Il faut multiplier les coefficients.
</div>
<div class="example">
  <strong>Exemple :</strong> +15% puis &minus;10%<br>
  Coefficient global = 1,15 &times; 0,90 = 1,035<br>
  Variation globale = +3,5% (et non +5%)
</div>

<h3>Proportionnalité</h3>
<div class="rule">
  <strong>Produit en croix :</strong> Si a/b = c/d, alors a &times; d = b &times; c.
</div>
<div class="example">
  <strong>Exemple :</strong> 3 kg de pommes coûtent 4,50 &euro;. Combien coûtent 5 kg ?<br>
  3 &rarr; 4,50<br>
  5 &rarr; x<br>
  x = 5 &times; 4,50 / 3 = <strong>7,50 &euro;</strong>
</div>

<h3>Vitesse, distance, temps</h3>
<div class="rule">
  <strong>Formules :</strong><br>
  Distance = Vitesse &times; Temps<br>
  Vitesse = Distance &divide; Temps<br>
  Temps = Distance &divide; Vitesse
</div>
<div class="tip">
  <strong>Astuce :</strong> Attention aux conversions de temps ! 1h30 = 1,5 h et 1h10 = 7/6 h (ou environ 1,167 h).
</div>
<div class="example">
  <strong>Exemple :</strong> 120 km en 1h30 (= 1,5 h) &rarr; Vitesse = 120 &divide; 1,5 = <strong>80 km/h</strong>
</div>
`,
      quiz: [
        {
          q: "Un article passe de 350 &euro; à 280 &euro;. Quel est le pourcentage de réduction ?",
          options: ["10%", "20%", "25%", "30%"],
          answer: 1,
          explanation: "Réduction = 350 &minus; 280 = 70 &euro;. Pourcentage = (70 / 350) &times; 100 = 20%."
        },
        {
          q: "Un prix augmente de 15% puis baisse de 10%. Quelle est la variation globale ?",
          options: ["+5%", "+3,5%", "+4,5%", "+2,5%"],
          answer: 1,
          explanation: "Coefficient global = 1,15 &times; 0,90 = 1,035. Variation globale = +3,5%."
        },
        {
          q: "Un véhicule roule à 60 km/h pendant 1h10. Quelle distance parcourt-il ?",
          options: ["60 km", "66 km", "70 km", "72 km"],
          answer: 2,
          explanation: "1h10 = 1 + 10/60 = 7/6 h. Distance = 60 &times; 7/6 = 70 km."
        },
        {
          q: "Après une réduction de 30%, un article coûte 56 &euro;. Quel était le prix initial ?",
          options: ["72,80 &euro;", "80 &euro;", "86 &euro;", "75 &euro;"],
          answer: 1,
          explanation: "Coefficient de réduction = 0,70. Prix initial = 56 &divide; 0,70 = 80 &euro;."
        },
        {
          q: "120 km en 1h30, quelle est la vitesse moyenne ?",
          options: ["60 km/h", "90 km/h", "80 km/h", "75 km/h"],
          answer: 2,
          explanation: "1h30 = 1,5 h. Vitesse = 120 &divide; 1,5 = 80 km/h."
        },
        {
          q: "Calculez 35% de 420.",
          options: ["140", "147", "152", "135"],
          answer: 1,
          explanation: "420 &times; 35 / 100 = 420 &times; 0,35 = 147."
        },
        {
          q: "Dans un service de 80 agents, 12 sont absents. Quel est le taux d'absentéisme ?",
          options: ["12%", "18%", "15%", "10%"],
          answer: 2,
          explanation: "(12 / 80) &times; 100 = 15%."
        },
        {
          q: "Un loyer de 650 &euro; augmente de 2,4%. Quel est le nouveau loyer ?",
          options: ["665,60 &euro;", "672,00 &euro;", "660,00 &euro;", "680,00 &euro;"],
          answer: 0,
          explanation: "650 &times; 1,024 = 665,60 &euro;."
        },
        {
          q: "Un trajet de 210 km est effectué en 2h30. Quelle est la vitesse moyenne ?",
          options: ["70 km/h", "84 km/h", "80 km/h", "90 km/h"],
          answer: 1,
          explanation: "2h30 = 2,5 h. Vitesse = 210 &divide; 2,5 = 84 km/h."
        },
        {
          q: "3 kg de cerises coûtent 12,60 &euro;. Combien coûtent 5 kg ?",
          options: ["18,00 &euro;", "21,00 &euro;", "19,50 &euro;", "22,50 &euro;"],
          answer: 1,
          explanation: "Prix au kg = 12,60 &divide; 3 = 4,20 &euro;. Pour 5 kg : 4,20 &times; 5 = 21,00 &euro;."
        },
        {
          q: "Un budget de 15 000 &euro; est réparti : 60% pour le personnel, 25% pour le matériel, le reste pour les frais généraux. Quel est le montant des frais généraux ?",
          options: ["1 500 &euro;", "2 000 &euro;", "2 250 &euro;", "2 500 &euro;"],
          answer: 2,
          explanation: "Frais généraux = 100% &minus; 60% &minus; 25% = 15%. Montant = 15 000 &times; 0,15 = 2 250 &euro;."
        },
        {
          q: "Un article coûte 120 &euro; TTC avec une TVA à 20%. Quel est le prix HT ?",
          options: ["96 &euro;", "100 &euro;", "104 &euro;", "110 &euro;"],
          answer: 1,
          explanation: "Prix TTC = Prix HT &times; 1,20. Donc Prix HT = 120 &divide; 1,20 = 100 &euro;."
        },
        {
          q: "Un prix baisse de 20% puis augmente de 20%. Le prix final est-il le même que le prix initial ?",
          options: ["Oui, le prix est le même", "Non, il est inférieur de 4%", "Non, il est supérieur de 4%", "Non, il est inférieur de 2%"],
          answer: 1,
          explanation: "Coefficient global = 0,80 &times; 1,20 = 0,96. Le prix final est 96% du prix initial, soit une baisse de 4%."
        },
        {
          q: "Une voiture parcourt 45 km en 30 minutes. Quelle est sa vitesse en km/h ?",
          options: ["45 km/h", "60 km/h", "75 km/h", "90 km/h"],
          answer: 3,
          explanation: "30 minutes = 0,5 h. Vitesse = 45 &divide; 0,5 = 90 km/h."
        },
        {
          q: "Sur 250 dossiers traités, 35 présentent une erreur. Quel pourcentage de dossiers est sans erreur ?",
          options: ["14%", "82%", "86%", "88%"],
          answer: 2,
          explanation: "Dossiers sans erreur = 250 &minus; 35 = 215. Pourcentage = (215 / 250) &times; 100 = 86%."
        },
        {
          q: "Un prix passe de 45 &euro; à 54 &euro;. Quel est le pourcentage d'augmentation ?",
          options: ["9%", "15%", "18%", "20%"],
          answer: 3,
          explanation: "Augmentation = 54 &minus; 45 = 9 &euro;. Pourcentage = (9 / 45) &times; 100 = 20%."
        },
        {
          q: "Quel est le coefficient multiplicateur correspondant à une baisse de 35% ?",
          options: ["0,35", "0,65", "1,35", "0,75"],
          answer: 1,
          explanation: "Coefficient = 1 &minus; 35/100 = 1 &minus; 0,35 = 0,65."
        },
        {
          q: "Après deux augmentations successives de 10%, un article initialement à 200 &euro; coûte :",
          options: ["240 &euro;", "220 &euro;", "242 &euro;", "244 &euro;"],
          answer: 2,
          explanation: "1re augmentation : 200 &times; 1,10 = 220. 2e augmentation : 220 &times; 1,10 = 242 &euro;. (Ou 200 &times; 1,10&sup2; = 200 &times; 1,21 = 242.)"
        },
        {
          q: "Si 8 ouvriers construisent un mur en 6 jours, combien de jours faudra-t-il à 12 ouvriers ?",
          options: ["3 jours", "4 jours", "5 jours", "9 jours"],
          answer: 1,
          explanation: "C'est une proportionnalité inverse. 8 &times; 6 = 48 jours-ouvriers. Avec 12 ouvriers : 48 &divide; 12 = 4 jours."
        },
        {
          q: "Un agent se déplace à 80 km/h. Quelle distance parcourt-il en 2h15 ?",
          options: ["160 km", "170 km", "175 km", "180 km"],
          answer: 3,
          explanation: "2h15 = 2,25 h. Distance = 80 &times; 2,25 = 180 km."
        }
      ]
    },

    // ──────────────────────────────────────────────
    // ÉQUATIONS ET FACTORISATION
    // ──────────────────────────────────────────────
    equations: {
      title: 'Équations et factorisation',
      course: `
<h3>Équations du 1er degré</h3>
<div class="rule">
  <strong>Principe :</strong> Isoler l'inconnue x d'un côté du signe =. Ce qu'on fait d'un côté, on le fait de l'autre.
</div>
<div class="example">
  <strong>Exemple :</strong> Résoudre 3x + 7 = 22<br>
  3x = 22 &minus; 7 = 15<br>
  x = 15 &divide; 3 = <strong>5</strong>
</div>
<div class="example">
  <strong>Exemple :</strong> Résoudre 2x &minus; (8 + 3x) = 2<br>
  2x &minus; 8 &minus; 3x = 2<br>
  &minus;x &minus; 8 = 2<br>
  &minus;x = 10<br>
  x = <strong>&minus;10</strong>
</div>

<h3>Mise en équation d'un problème</h3>
<div class="rule">
  <strong>Méthode :</strong>
  <ol>
    <li>Identifier l'inconnue et la nommer (x, n...)</li>
    <li>Traduire l'énoncé en équation</li>
    <li>Résoudre l'équation</li>
    <li>Vérifier la solution dans le contexte du problème</li>
  </ol>
</div>
<div class="example">
  <strong>Exemple :</strong> Une carte fidélité coûte 40 &euro;. Avec la carte, la séance coûte 23 &euro; au lieu de 28 &euro;. À partir de combien de séances est-ce rentable ?<br>
  Sans carte : 28n<br>
  Avec carte : 40 + 23n<br>
  On veut 40 + 23n &lt; 28n &rarr; 40 &lt; 5n &rarr; n &gt; 8.<br>
  La carte est rentable à partir de <strong>9 séances</strong>.
</div>

<h3>Développement</h3>
<div class="rule">
  <strong>Distributivité :</strong> a(b + c) = ab + ac<br>
  <strong>Double distributivité :</strong> (a + b)(c + d) = ac + ad + bc + bd
</div>
<div class="example">
  <strong>Exemple :</strong> Développer (3x + 2)(3x &minus; 2)<br>
  = 9x&sup2; &minus; 6x + 6x &minus; 4 = <strong>9x&sup2; &minus; 4</strong>
</div>

<h3>Identités remarquables</h3>
<table>
  <tr><th>Identité</th><th>Développement</th></tr>
  <tr><td>(a + b)&sup2;</td><td>a&sup2; + 2ab + b&sup2;</td></tr>
  <tr><td>(a &minus; b)&sup2;</td><td>a&sup2; &minus; 2ab + b&sup2;</td></tr>
  <tr><td>(a + b)(a &minus; b)</td><td>a&sup2; &minus; b&sup2;</td></tr>
</table>
<div class="example">
  <strong>Exemple :</strong> Factoriser 4x&sup2; &minus; 16x + 16<br>
  = 4(x&sup2; &minus; 4x + 4) = 4(x &minus; 2)&sup2;<br>
  On reconnaît (a &minus; b)&sup2; avec a = x et b = 2.
</div>

<h3>Programmes de calcul</h3>
<div class="rule">
  <strong>Principe :</strong> Un programme de calcul est une suite d'opérations. On peut le traduire en expression algébrique pour le résoudre.
</div>
<div class="example">
  <strong>Exemple :</strong> &laquo; Choisir un nombre, ajouter 1, multiplier par 5, soustraire 2. &raquo;<br>
  Avec n : (n + 1) &times; 5 &minus; 2 = 5n + 5 &minus; 2 = 5n + 3<br>
  Pour n = 2 : 5 &times; 2 + 3 = <strong>13</strong>
</div>

<h3>Factorisation</h3>
<div class="rule">
  <strong>Principe :</strong> Factoriser, c'est écrire une expression sous forme de produit. On cherche un facteur commun ou on utilise une identité remarquable.
</div>
<div class="example">
  <strong>Exemple :</strong> Factoriser 6x&sup2; + 9x<br>
  Facteur commun : 3x. Donc 6x&sup2; + 9x = 3x(2x + 3).
</div>
`,
      quiz: [
        {
          q: "Résolvez : 2x &minus; (8 + 3x) = 2",
          options: ["x = 10", "x = &minus;10", "x = 2", "x = &minus;2"],
          answer: 1,
          explanation: "2x &minus; 8 &minus; 3x = 2 &rarr; &minus;x &minus; 8 = 2 &rarr; &minus;x = 10 &rarr; x = &minus;10."
        },
        {
          q: "Factorisez : 4x&sup2; &minus; 16x + 16",
          options: ["4(x + 2)&sup2;", "4(x &minus; 2)&sup2;", "(4x &minus; 4)&sup2;", "2(2x &minus; 4)&sup2;"],
          answer: 1,
          explanation: "4x&sup2; &minus; 16x + 16 = 4(x&sup2; &minus; 4x + 4) = 4(x &minus; 2)&sup2;. On reconnaît l'identité (a &minus; b)&sup2;."
        },
        {
          q: "Programme de calcul : choisir un nombre, ajouter 1, multiplier par 5, soustraire 2. On choisit 2. Quel est le résultat ?",
          options: ["11", "12", "13", "15"],
          answer: 2,
          explanation: "2 + 1 = 3 &rarr; 3 &times; 5 = 15 &rarr; 15 &minus; 2 = 13."
        },
        {
          q: "Programme de calcul : choisir N, multiplier par 3, soustraire 7, diviser par 2. Le résultat est 10. Quel est N ?",
          options: ["7", "8", "9", "10"],
          answer: 2,
          explanation: "On remonte : résultat = 10 &rarr; avant division : 10 &times; 2 = 20 &rarr; avant soustraction : 20 + 7 = 27 &rarr; avant multiplication : 27 &divide; 3 = 9. Donc N = 9."
        },
        {
          q: "Développez (3x + 2)(3x &minus; 2).",
          options: ["9x&sup2; + 4", "9x&sup2; &minus; 4", "6x&sup2; &minus; 4", "9x&sup2; &minus; 12x + 4"],
          answer: 1,
          explanation: "C'est l'identité (a + b)(a &minus; b) = a&sup2; &minus; b&sup2;. Avec a = 3x et b = 2 : (3x)&sup2; &minus; 2&sup2; = 9x&sup2; &minus; 4."
        },
        {
          q: "Une carte fidélité coûte 40 &euro;, la séance passe de 28 &euro; à 23 &euro;. À partir de combien de séances la carte est-elle rentable ?",
          options: ["7 séances", "8 séances", "9 séances", "10 séances"],
          answer: 2,
          explanation: "Sans carte : 28n. Avec carte : 40 + 23n. On veut 40 + 23n < 28n &rarr; 40 < 5n &rarr; n > 8. À partir de 9 séances."
        },
        {
          q: "Résolvez : 5x + 3 = 2x + 18",
          options: ["x = 3", "x = 5", "x = 7", "x = 15"],
          answer: 1,
          explanation: "5x &minus; 2x = 18 &minus; 3 &rarr; 3x = 15 &rarr; x = 5."
        },
        {
          q: "Développez (x + 5)&sup2;.",
          options: ["x&sup2; + 25", "x&sup2; + 5x + 25", "x&sup2; + 10x + 25", "x&sup2; + 10x + 10"],
          answer: 2,
          explanation: "(a + b)&sup2; = a&sup2; + 2ab + b&sup2;. Avec a = x, b = 5 : x&sup2; + 2 &times; x &times; 5 + 25 = x&sup2; + 10x + 25."
        },
        {
          q: "Factorisez : 25x&sup2; &minus; 9",
          options: ["(5x + 3)(5x &minus; 3)", "(5x &minus; 3)&sup2;", "(25x + 9)(x &minus; 1)", "(5x + 9)(5x &minus; 1)"],
          answer: 0,
          explanation: "C'est l'identité a&sup2; &minus; b&sup2; = (a + b)(a &minus; b). Avec a = 5x et b = 3 : (5x + 3)(5x &minus; 3)."
        },
        {
          q: "Résolvez : 4(x &minus; 3) = 2x + 6",
          options: ["x = 6", "x = 9", "x = 3", "x = 12"],
          answer: 1,
          explanation: "4x &minus; 12 = 2x + 6 &rarr; 4x &minus; 2x = 6 + 12 &rarr; 2x = 18 &rarr; x = 9."
        },
        {
          q: "Factorisez : 3x&sup2; + 12x",
          options: ["3x(x + 4)", "3(x&sup2; + 4x)", "x(3x + 12)", "3x(x + 12)"],
          answer: 0,
          explanation: "Facteur commun = 3x. Donc 3x&sup2; + 12x = 3x(x + 4)."
        },
        {
          q: "Développez : 2(3x &minus; 4) + 5(x + 1)",
          options: ["11x &minus; 3", "11x + 3", "11x &minus; 9", "8x &minus; 3"],
          answer: 0,
          explanation: "2(3x &minus; 4) = 6x &minus; 8. 5(x + 1) = 5x + 5. Total : 6x &minus; 8 + 5x + 5 = 11x &minus; 3."
        },
        {
          q: "Un nombre augmenté de 14 donne le triple de ce nombre. Quel est ce nombre ?",
          options: ["5", "6", "7", "8"],
          answer: 2,
          explanation: "x + 14 = 3x &rarr; 14 = 2x &rarr; x = 7."
        },
        {
          q: "Programme de calcul : choisir N, élever au carré, retrancher 1, multiplier par 2. On obtient 48. Quel est N ?",
          options: ["4", "5", "6", "7"],
          answer: 1,
          explanation: "On remonte : 48 &divide; 2 = 24 &rarr; 24 + 1 = 25 &rarr; &radic;25 = 5. Donc N = 5."
        },
        {
          q: "Résolvez : x/3 + x/4 = 7",
          options: ["x = 10", "x = 12", "x = 14", "x = 21"],
          answer: 1,
          explanation: "Dénominateur commun = 12. 4x/12 + 3x/12 = 7 &rarr; 7x/12 = 7 &rarr; 7x = 84 &rarr; x = 12."
        },
        {
          q: "Développez (2x &minus; 3)&sup2;.",
          options: ["4x&sup2; &minus; 9", "4x&sup2; &minus; 6x + 9", "4x&sup2; &minus; 12x + 9", "2x&sup2; &minus; 12x + 9"],
          answer: 2,
          explanation: "(a &minus; b)&sup2; = a&sup2; &minus; 2ab + b&sup2;. Avec a = 2x, b = 3 : 4x&sup2; &minus; 2 &times; 2x &times; 3 + 9 = 4x&sup2; &minus; 12x + 9."
        },
        {
          q: "Factorisez : x&sup2; &minus; 6x + 9",
          options: ["(x &minus; 3)&sup2;", "(x + 3)&sup2;", "(x &minus; 9)(x + 1)", "(x &minus; 3)(x + 3)"],
          answer: 0,
          explanation: "On reconnaît (a &minus; b)&sup2; = a&sup2; &minus; 2ab + b&sup2;. Avec a = x, b = 3 : x&sup2; &minus; 6x + 9 = (x &minus; 3)&sup2;."
        },
        {
          q: "L'âge de Pierre est le double de celui de son fils. La somme de leurs âges est 54 ans. Quel est l'âge du fils ?",
          options: ["16 ans", "18 ans", "20 ans", "27 ans"],
          answer: 1,
          explanation: "Soit x l'âge du fils. Pierre a 2x ans. x + 2x = 54 &rarr; 3x = 54 &rarr; x = 18 ans."
        },
        {
          q: "Résolvez : 3(2x + 1) &minus; 2(x &minus; 4) = 23",
          options: ["x = 2", "x = 3", "x = 4", "x = 5"],
          answer: 1,
          explanation: "6x + 3 &minus; 2x + 8 = 23 &rarr; 4x + 11 = 23 &rarr; 4x = 12 &rarr; x = 3."
        },
        {
          q: "Factorisez : 16x&sup2; &minus; 81",
          options: ["(4x + 9)(4x &minus; 9)", "(8x + 9)(2x &minus; 9)", "(4x &minus; 9)&sup2;", "(16x + 81)(x &minus; 1)"],
          answer: 0,
          explanation: "C'est l'identité a&sup2; &minus; b&sup2; = (a + b)(a &minus; b). Avec a = 4x et b = 9 : (4x + 9)(4x &minus; 9)."
        }
      ]
    },

    // ──────────────────────────────────────────────
    // GÉOMÉTRIE
    // ──────────────────────────────────────────────
    geometrie: {
      title: 'Géométrie',
      course: `
<h3>Périmètre</h3>
<table>
  <tr><th>Figure</th><th>Formule</th></tr>
  <tr><td>Carré (côté c)</td><td>P = 4 &times; c</td></tr>
  <tr><td>Rectangle (L, l)</td><td>P = 2 &times; (L + l)</td></tr>
  <tr><td>Triangle</td><td>P = somme des 3 côtés</td></tr>
  <tr><td>Cercle (rayon r)</td><td>P = 2&pi;r</td></tr>
</table>

<h3>Aire (surfaces)</h3>
<table>
  <tr><th>Figure</th><th>Formule</th></tr>
  <tr><td>Carré (côté c)</td><td>A = c&sup2;</td></tr>
  <tr><td>Rectangle (L, l)</td><td>A = L &times; l</td></tr>
  <tr><td>Triangle (base b, hauteur h)</td><td>A = (b &times; h) / 2</td></tr>
  <tr><td>Cercle (rayon r)</td><td>A = &pi;r&sup2;</td></tr>
  <tr><td>Trapèze (bases B et b, hauteur h)</td><td>A = (B + b) &times; h / 2</td></tr>
  <tr><td>Parallélogramme (base b, hauteur h)</td><td>A = b &times; h</td></tr>
</table>

<h3>Volume</h3>
<table>
  <tr><th>Solide</th><th>Formule</th></tr>
  <tr><td>Pavé droit (L, l, h)</td><td>V = L &times; l &times; h</td></tr>
  <tr><td>Cube (arête a)</td><td>V = a&sup3;</td></tr>
  <tr><td>Cylindre (rayon r, hauteur h)</td><td>V = &pi;r&sup2;h</td></tr>
</table>

<h3>Conversions d'unités</h3>

<h4>Longueurs</h4>
<div class="rule">
  1 km = 1 000 m &nbsp;|&nbsp; 1 m = 100 cm &nbsp;|&nbsp; 1 cm = 10 mm
</div>

<h4>Aires</h4>
<div class="rule">
  1 m&sup2; = 10 000 cm&sup2; (car 1 m = 100 cm et 100&sup2; = 10 000)<br>
  1 km&sup2; = 1 000 000 m&sup2;
</div>

<h4>Volumes et capacités</h4>
<div class="rule">
  1 m&sup3; = 1 000 L &nbsp;|&nbsp; 1 L = 1 dm&sup3; &nbsp;|&nbsp; 1 mL = 1 cm&sup3;
</div>
<div class="tip">
  <strong>Astuce :</strong> Pour convertir des m&sup3; en litres, on multiplie par 1 000. Pour convertir des litres en m&sup3;, on divise par 1 000.
</div>

<h3>Théorème de Pythagore</h3>
<div class="rule">
  Dans un triangle <strong>rectangle</strong>, le carré de l'hypoténuse (le plus grand côté) est égal à la somme des carrés des deux autres côtés :<br>
  <strong>c&sup2; = a&sup2; + b&sup2;</strong>
</div>
<div class="example">
  <strong>Exemple :</strong> Un triangle rectangle a deux côtés de 3 m et 4 m. L'hypoténuse vaut :<br>
  c&sup2; = 3&sup2; + 4&sup2; = 9 + 16 = 25<br>
  c = &radic;25 = <strong>5 m</strong>
</div>
<div class="warning">
  <strong>Attention :</strong> Le théorème de Pythagore ne s'applique qu'aux triangles rectangles !
</div>
`,
      quiz: [
        {
          q: "Une salle mesure 5 m &times; 6 m. Quelle est son aire ?",
          options: ["22 m&sup2;", "30 m&sup2;", "35 m&sup2;", "25 m&sup2;"],
          answer: 1,
          explanation: "Aire = L &times; l = 5 &times; 6 = 30 m&sup2;."
        },
        {
          q: "Un local mesure 6 m &times; 5 m &times; 2,5 m. Quel est son volume ?",
          options: ["60 m&sup3;", "75 m&sup3;", "80 m&sup3;", "67,5 m&sup3;"],
          answer: 1,
          explanation: "Volume = L &times; l &times; h = 6 &times; 5 &times; 2,5 = 75 m&sup3;."
        },
        {
          q: "700 cartons de 20 cm &times; 25 cm &times; 50 cm doivent être stockés. Le volume disponible est 18,75 m&sup3;. Est-ce possible ?",
          options: ["Oui, il manque 1,25 m&sup3;", "Oui, il reste de la place", "Non, il manque de la place", "On ne peut pas savoir"],
          answer: 1,
          explanation: "Volume d'un carton = 0,20 &times; 0,25 &times; 0,50 = 0,025 m&sup3;. Volume total = 700 &times; 0,025 = 17,5 m&sup3;. Comme 17,5 < 18,75, oui, il reste de la place."
        },
        {
          q: "Quel est le périmètre d'un terrain rectangulaire de 120 m par 80 m ?",
          options: ["200 m", "400 m", "960 m", "9 600 m"],
          answer: 1,
          explanation: "Périmètre = 2 &times; (120 + 80) = 2 &times; 200 = 400 m."
        },
        {
          q: "Convertissez 2,5 m&sup3; en litres.",
          options: ["25 L", "250 L", "2 500 L", "25 000 L"],
          answer: 2,
          explanation: "1 m&sup3; = 1 000 L. Donc 2,5 m&sup3; = 2,5 &times; 1 000 = 2 500 L."
        },
        {
          q: "Un câble relie deux points distants de 3 m horizontalement et 4 m verticalement. Quelle est la longueur du câble ?",
          options: ["7 m", "5 m", "6 m", "3,5 m"],
          answer: 1,
          explanation: "Théorème de Pythagore : c&sup2; = 3&sup2; + 4&sup2; = 9 + 16 = 25. c = &radic;25 = 5 m."
        },
        {
          q: "Quelle est l'aire d'un triangle de base 12 cm et de hauteur 8 cm ?",
          options: ["48 cm&sup2;", "96 cm&sup2;", "20 cm&sup2;", "40 cm&sup2;"],
          answer: 0,
          explanation: "Aire = (base &times; hauteur) / 2 = (12 &times; 8) / 2 = 96 / 2 = 48 cm&sup2;."
        },
        {
          q: "Quelle est l'aire d'un cercle de rayon 7 cm ? (prendre &pi; &asymp; 3,14)",
          options: ["43,96 cm&sup2;", "153,86 cm&sup2;", "21,98 cm&sup2;", "307,72 cm&sup2;"],
          answer: 1,
          explanation: "Aire = &pi; &times; r&sup2; = 3,14 &times; 7&sup2; = 3,14 &times; 49 = 153,86 cm&sup2;."
        },
        {
          q: "Un couloir mesure 12 m de long et 1,50 m de large. On veut le carreler avec des dalles de 30 cm &times; 30 cm. Combien de dalles faut-il ?",
          options: ["100", "150", "200", "250"],
          answer: 2,
          explanation: "Aire du couloir = 12 &times; 1,5 = 18 m&sup2;. Aire d'une dalle = 0,30 &times; 0,30 = 0,09 m&sup2;. Nombre = 18 / 0,09 = 200 dalles."
        },
        {
          q: "Convertissez 3,5 m&sup2; en cm&sup2;.",
          options: ["350 cm&sup2;", "3 500 cm&sup2;", "35 000 cm&sup2;", "3,5 cm&sup2;"],
          answer: 2,
          explanation: "1 m&sup2; = 10 000 cm&sup2;. Donc 3,5 m&sup2; = 3,5 &times; 10 000 = 35 000 cm&sup2;."
        },
        {
          q: "Quel est le volume d'un cube d'arête 4 cm ?",
          options: ["16 cm&sup3;", "48 cm&sup3;", "64 cm&sup3;", "12 cm&sup3;"],
          answer: 2,
          explanation: "Volume = arête&sup3; = 4&sup3; = 4 &times; 4 &times; 4 = 64 cm&sup3;."
        },
        {
          q: "Un terrain trapézoïdal a des bases de 30 m et 20 m, et une hauteur de 15 m. Quelle est son aire ?",
          options: ["375 m&sup2;", "450 m&sup2;", "300 m&sup2;", "750 m&sup2;"],
          answer: 0,
          explanation: "Aire = (B + b) &times; h / 2 = (30 + 20) &times; 15 / 2 = 50 &times; 15 / 2 = 375 m&sup2;."
        },
        {
          q: "Un réservoir cylindrique a un rayon de 2 m et une hauteur de 3 m. Quel est son volume ? (prendre &pi; &asymp; 3,14)",
          options: ["37,68 m&sup3;", "12,56 m&sup3;", "18,84 m&sup3;", "75,36 m&sup3;"],
          answer: 0,
          explanation: "Volume = &pi; &times; r&sup2; &times; h = 3,14 &times; 4 &times; 3 = 37,68 m&sup3;."
        },
        {
          q: "Combien de litres d'eau contient un aquarium de 80 cm &times; 40 cm &times; 50 cm ?",
          options: ["16 L", "160 L", "1 600 L", "16 000 L"],
          answer: 1,
          explanation: "Volume = 80 &times; 40 &times; 50 = 160 000 cm&sup3;. Or 1 L = 1 000 cm&sup3;. Donc 160 000 / 1 000 = 160 L."
        },
        {
          q: "Quel est le périmètre d'un cercle de diamètre 10 cm ? (prendre &pi; &asymp; 3,14)",
          options: ["15,70 cm", "31,40 cm", "78,50 cm", "62,80 cm"],
          answer: 1,
          explanation: "Périmètre = &pi; &times; d = 3,14 &times; 10 = 31,40 cm (ou 2&pi;r = 2 &times; 3,14 &times; 5 = 31,40 cm)."
        },
        {
          q: "Un triangle rectangle a une hypoténuse de 13 cm et un côté de 5 cm. Quelle est la longueur du troisième côté ?",
          options: ["8 cm", "10 cm", "12 cm", "11 cm"],
          answer: 2,
          explanation: "Pythagore : 13&sup2; = 5&sup2; + b&sup2; &rarr; 169 = 25 + b&sup2; &rarr; b&sup2; = 144 &rarr; b = &radic;144 = 12 cm."
        },
        {
          q: "Une pièce carrée a une aire de 36 m&sup2;. Quel est son périmètre ?",
          options: ["12 m", "18 m", "24 m", "36 m"],
          answer: 2,
          explanation: "Côté = &radic;36 = 6 m. Périmètre = 4 &times; 6 = 24 m."
        },
        {
          q: "Un parallélogramme a une base de 9 cm et une hauteur de 6 cm. Quelle est son aire ?",
          options: ["27 cm&sup2;", "54 cm&sup2;", "15 cm&sup2;", "30 cm&sup2;"],
          answer: 1,
          explanation: "Aire = base &times; hauteur = 9 &times; 6 = 54 cm&sup2;."
        },
        {
          q: "Convertissez 4 500 mL en litres.",
          options: ["0,45 L", "4,5 L", "45 L", "450 L"],
          answer: 1,
          explanation: "1 L = 1 000 mL. Donc 4 500 mL = 4 500 / 1 000 = 4,5 L."
        },
        {
          q: "Un jardin rectangulaire de 25 m &times; 18 m est entouré d'une clôture. Un portail de 3 m n'a pas besoin de clôture. Quelle longueur de clôture faut-il ?",
          options: ["83 m", "86 m", "89 m", "43 m"],
          answer: 0,
          explanation: "Périmètre = 2 &times; (25 + 18) = 86 m. Moins le portail : 86 &minus; 3 = 83 m."
        }
      ]
    },

    // ──────────────────────────────────────────────
    // TABLEAUX ET STATISTIQUES
    // ──────────────────────────────────────────────
    statistiques: {
      title: 'Tableaux et statistiques',
      course: `
<h3>Lecture de tableaux</h3>
<p>Les tableaux à simple ou double entrée sont très fréquents dans les épreuves. Il faut savoir :</p>
<ul>
  <li>Lire les données en croisant ligne et colonne</li>
  <li>Calculer les totaux (par ligne, par colonne, total général)</li>
  <li>Vérifier la cohérence : le total par lignes = le total par colonnes</li>
</ul>

<h3>Moyenne arithmétique</h3>
<div class="rule">
  <strong>Formule :</strong> Moyenne = Somme des valeurs &divide; Nombre de valeurs
</div>
<div class="example">
  <strong>Exemple :</strong> Moyenne de 3, 5, 6, 7, 12, 15 :<br>
  Somme = 3 + 5 + 6 + 7 + 12 + 15 = 48<br>
  Moyenne = 48 &divide; 6 = <strong>8</strong>
</div>

<h3>Moyenne pondérée</h3>
<div class="rule">
  <strong>Formule :</strong> Moyenne pondérée = (somme des valeurs &times; effectifs) &divide; effectif total
</div>
<div class="example">
  <strong>Exemple :</strong><br>
  <table>
    <tr><th>Note</th><th>Effectif</th><th>Note &times; Effectif</th></tr>
    <tr><td>8</td><td>3</td><td>24</td></tr>
    <tr><td>12</td><td>5</td><td>60</td></tr>
    <tr><td>15</td><td>2</td><td>30</td></tr>
    <tr><td><strong>Total</strong></td><td><strong>10</strong></td><td><strong>114</strong></td></tr>
  </table>
  Moyenne pondérée = 114 &divide; 10 = <strong>11,4</strong>
</div>

<h3>Médiane</h3>
<div class="rule">
  <strong>Définition :</strong> La médiane est la valeur qui partage la série ordonnée en deux parties égales. La moitié des valeurs est inférieure et l'autre moitié est supérieure.
</div>
<div class="example">
  <strong>Exemple :</strong> Série ordonnée : 12, 15, 18, 22, 33 (5 valeurs, impair).<br>
  La médiane est la 3e valeur : <strong>18</strong>.
</div>
<div class="tip">
  <strong>Astuce :</strong> Si le nombre de valeurs est pair, la médiane est la moyenne des deux valeurs centrales.
</div>

<h3>Étendue</h3>
<div class="rule">
  <strong>Formule :</strong> Étendue = Valeur maximale &minus; Valeur minimale
</div>
<div class="example">
  <strong>Exemple :</strong> Série : 12, 15, 18, 22, 33. Étendue = 33 &minus; 12 = <strong>21</strong>
</div>

<h3>Taux de variation</h3>
<div class="rule">
  <strong>Formule :</strong> Taux de variation = ((V<sub>f</sub> &minus; V<sub>i</sub>) &divide; V<sub>i</sub>) &times; 100
</div>
<div class="example">
  <strong>Exemple :</strong> Les ventes passent de 240 à 312.<br>
  Taux = ((312 &minus; 240) / 240) &times; 100 = (72 / 240) &times; 100 = <strong>+30%</strong>
</div>
<div class="warning">
  <strong>Attention :</strong> On divise toujours par la valeur <strong>initiale</strong>, pas par la valeur finale.
</div>
`,
      quiz: [
        {
          q: "Quelle est la moyenne de la série : 3, 5, 6, 7, 12, 15 ?",
          options: ["7", "8", "9", "7,5"],
          answer: 1,
          explanation: "Somme = 3 + 5 + 6 + 7 + 12 + 15 = 48. Moyenne = 48 &divide; 6 = 8."
        },
        {
          q: "Données : 12, 15, 18, 22, 33. Quelle est la médiane ?",
          options: ["15", "18", "20", "22"],
          answer: 1,
          explanation: "5 valeurs ordonnées, la médiane est la 3e : 18."
        },
        {
          q: "Les ventes passent de 240 à 312. Quel est le taux de variation ?",
          options: ["+20%", "+25%", "+30%", "+23%"],
          answer: 2,
          explanation: "Taux = ((312 &minus; 240) / 240) &times; 100 = (72 / 240) &times; 100 = 30%."
        },
        {
          q: "Les consommations électriques trimestrielles sont : T1 = 1 250 kWh, T2 = 980 kWh, T3 = 870 kWh, T4 = 1 300 kWh. Quelle est la consommation annuelle ?",
          options: ["4 200 kWh", "4 400 kWh", "4 100 kWh", "4 500 kWh"],
          answer: 1,
          explanation: "Total = 1 250 + 980 + 870 + 1 300 = 4 400 kWh."
        },
        {
          q: "Dans la question précédente, quelle est la consommation moyenne trimestrielle ?",
          options: ["1 050 kWh", "1 100 kWh", "1 150 kWh", "1 200 kWh"],
          answer: 1,
          explanation: "Moyenne = 4 400 &divide; 4 = 1 100 kWh."
        },
        {
          q: "Un budget passe de 50 000 &euro; à 47 500 &euro;. Quel est le taux de variation ?",
          options: ["&minus;5%", "&minus;7,5%", "&minus;2,5%", "&minus;10%"],
          answer: 0,
          explanation: "Taux = ((47 500 &minus; 50 000) / 50 000) &times; 100 = (&minus;2 500 / 50 000) &times; 100 = &minus;5%."
        },
        {
          q: "Données : 4, 7, 7, 9, 11, 14. Quelle est la médiane ?",
          options: ["7", "8", "9", "7,5"],
          answer: 1,
          explanation: "6 valeurs (pair). Médiane = moyenne des 3e et 4e valeurs = (7 + 9) / 2 = 8."
        },
        {
          q: "Un agent note ses heures supplémentaires : lundi 2h, mardi 1h30, mercredi 0h, jeudi 2h30, vendredi 1h. Quelle est la moyenne quotidienne ?",
          options: ["1h12", "1h24", "1h30", "1h18"],
          answer: 1,
          explanation: "Total = 2 + 1,5 + 0 + 2,5 + 1 = 7 h. Moyenne = 7 / 5 = 1,4 h = 1h24 min."
        },
        {
          q: "Quelle est l'étendue de la série : 23, 45, 12, 67, 31, 8 ?",
          options: ["55", "59", "43", "67"],
          answer: 1,
          explanation: "Étendue = valeur max &minus; valeur min = 67 &minus; 8 = 59."
        },
        {
          q: "Un tableau indique les effectifs suivants par catégorie : A = 120, B = 350, C = 530. Quel pourcentage représente la catégorie B ?",
          options: ["30%", "35%", "40%", "25%"],
          answer: 1,
          explanation: "Total = 120 + 350 + 530 = 1 000. Part de B = (350 / 1 000) &times; 100 = 35%."
        },
        {
          q: "Une moyenne pondérée se calcule avec les notes 10 (coef. 2), 14 (coef. 3) et 8 (coef. 1). Quel est le résultat ?",
          options: ["10,67", "11,33", "12,00", "11,67"],
          answer: 3,
          explanation: "Somme pondérée = 10&times;2 + 14&times;3 + 8&times;1 = 20 + 42 + 8 = 70. Total des coefficients = 2 + 3 + 1 = 6. Moyenne = 70 &divide; 6 &asymp; 11,67."
        },
        {
          q: "Le nombre de dossiers traités passe de 450 en janvier à 540 en février. Quel est le taux de variation ?",
          options: ["+15%", "+18%", "+20%", "+25%"],
          answer: 2,
          explanation: "Taux = ((540 &minus; 450) / 450) &times; 100 = (90 / 450) &times; 100 = 20%."
        },
        {
          q: "Les trois postes de dépenses d'un budget représentent 42%, 31% et le reste. Quel est le troisième pourcentage ?",
          options: ["25%", "26%", "27%", "28%"],
          answer: 2,
          explanation: "100% &minus; 42% &minus; 31% = 27%."
        },
        {
          q: "Un poste de dépense passe de 2 000 &euro; au 1er trimestre à 2 300 &euro; au 2e trimestre. Quel est le taux de variation ?",
          options: ["13%", "15%", "12,5%", "10%"],
          answer: 1,
          explanation: "Taux = ((2 300 &minus; 2 000) / 2 000) &times; 100 = (300 / 2 000) &times; 100 = 15%."
        },
        {
          q: "La dépense moyenne mensuelle pour janvier (1 200 &euro;), février (980 &euro;) et mars (1 420 &euro;) est :",
          options: ["1 150 &euro;", "1 200 &euro;", "1 250 &euro;", "1 300 &euro;"],
          answer: 1,
          explanation: "Moyenne = (1 200 + 980 + 1 420) / 3 = 3 600 / 3 = 1 200 &euro;."
        }
      ]
    },

    // ──────────────────────────────────────────────
    // PROBABILITÉS
    // ──────────────────────────────────────────────
    probabilites: {
      title: 'Probabilités',
      course: `
<h3>Définition</h3>
<div class="rule">
  <strong>Probabilité d'un événement :</strong><br>
  P(A) = Nombre de cas favorables &divide; Nombre de cas possibles
</div>
<div class="example">
  <strong>Exemple :</strong> Un dé à 6 faces. Probabilité d'obtenir un 4 :<br>
  P(4) = 1/6 (1 cas favorable sur 6 possibles)
</div>

<h3>Propriétés fondamentales</h3>
<ul>
  <li>La probabilité est toujours comprise entre <strong>0</strong> et <strong>1</strong> (ou entre 0% et 100%)</li>
  <li><strong>Événement certain :</strong> P = 1 (ex : obtenir un nombre entre 1 et 6 avec un dé)</li>
  <li><strong>Événement impossible :</strong> P = 0 (ex : obtenir 7 avec un dé classique)</li>
</ul>

<h3>Événement complémentaire</h3>
<div class="rule">
  <strong>Formule :</strong> P(non A) = 1 &minus; P(A)
</div>
<div class="example">
  <strong>Exemple :</strong> Un sac contient 5 vertes, 3 rouges, 2 jaunes (10 boules).<br>
  P(rouge) = 3/10.<br>
  P(non rouge) = 1 &minus; 3/10 = <strong>7/10</strong>
</div>
<div class="tip">
  <strong>Astuce :</strong> Utiliser le complémentaire est souvent plus simple quand il y a beaucoup de cas favorables.
</div>

<h3>Événements incompatibles</h3>
<div class="rule">
  <strong>Définition :</strong> Deux événements sont incompatibles s'ils ne peuvent pas se produire en même temps.<br>
  Dans ce cas : P(A ou B) = P(A) + P(B)
</div>
<div class="example">
  <strong>Exemple :</strong> Probabilité de tirer une verte <strong>ou</strong> une jaune :<br>
  P(verte ou jaune) = P(verte) + P(jaune) = 5/10 + 2/10 = <strong>7/10</strong><br>
  (On ne peut pas tirer une boule qui soit à la fois verte et jaune.)
</div>

<h3>Tirage sans remise</h3>
<div class="rule">
  <strong>Principe :</strong> Si on ne remet pas l'objet tiré, le nombre total diminue au tirage suivant.
</div>
<div class="example">
  <strong>Exemple :</strong> Sac de 10 boules (5 vertes, 3 rouges, 2 jaunes). On tire une boule verte sans la remettre. Probabilité de tirer une rouge au 2e tirage :<br>
  Il reste 9 boules dont 3 rouges. P(rouge au 2e) = <strong>3/9 = 1/3</strong>
</div>

<h3>Arbre de probabilité</h3>
<div class="rule">
  <strong>Règles de l'arbre :</strong>
  <ul>
    <li>La somme des probabilités à chaque noeud = 1</li>
    <li>On <strong>multiplie</strong> le long d'une branche pour obtenir la probabilité d'un chemin</li>
    <li>On <strong>additionne</strong> les probabilités des chemins pour les événements qui s'excluent</li>
  </ul>
</div>
`,
      quiz: [
        {
          q: "Un sac contient 5 boules vertes, 3 rouges et 2 jaunes. Quelle est la probabilité de tirer une boule verte ?",
          options: ["5/8", "1/2", "3/10", "5/3"],
          answer: 1,
          explanation: "Total = 5 + 3 + 2 = 10 boules. P(verte) = 5/10 = 1/2."
        },
        {
          q: "Dans le même sac (5 vertes, 3 rouges, 2 jaunes), quelle est la probabilité de NE PAS tirer une rouge ?",
          options: ["3/10", "7/10", "1/2", "3/7"],
          answer: 1,
          explanation: "P(rouge) = 3/10. P(non rouge) = 1 &minus; 3/10 = 7/10."
        },
        {
          q: "Quelle est la probabilité de tirer une verte OU une jaune ?",
          options: ["5/10", "2/10", "7/10", "1/5"],
          answer: 2,
          explanation: "Événements incompatibles. P(verte ou jaune) = 5/10 + 2/10 = 7/10."
        },
        {
          q: "On tire une boule verte sans la remettre. Quelle est la probabilité de tirer une rouge au 2e tirage ?",
          options: ["3/10", "1/3", "3/8", "2/9"],
          answer: 1,
          explanation: "Après le 1er tirage, il reste 9 boules dont 3 rouges. P(rouge) = 3/9 = 1/3."
        },
        {
          q: "Dans un jeu de 52 cartes, quelle est la probabilité de tirer un as ?",
          options: ["1/52", "1/13", "4/13", "1/4"],
          answer: 1,
          explanation: "Il y a 4 as dans un jeu de 52 cartes. P(as) = 4/52 = 1/13."
        },
        {
          q: "On lance un dé à 6 faces. Quelle est la probabilité d'obtenir un nombre pair ?",
          options: ["1/3", "1/2", "2/3", "1/6"],
          answer: 1,
          explanation: "Nombres pairs : 2, 4, 6 (3 cas sur 6). P(pair) = 3/6 = 1/2."
        },
        {
          q: "On lance un dé. Quelle est la probabilité d'obtenir un nombre strictement supérieur à 4 ?",
          options: ["1/6", "1/3", "1/2", "2/3"],
          answer: 1,
          explanation: "Nombres > 4 : 5, 6 (2 cas sur 6). P = 2/6 = 1/3."
        },
        {
          q: "On lance deux pièces de monnaie. Quelle est la probabilité d'obtenir deux faces ?",
          options: ["1/2", "1/3", "1/4", "1/6"],
          answer: 2,
          explanation: "4 résultats possibles : (P,P), (P,F), (F,P), (F,F). P(deux faces) = 1/4."
        },
        {
          q: "Un sac contient 8 billes bleues et 12 billes rouges. Quelle est la probabilité de tirer une bille bleue ?",
          options: ["8/12", "2/5", "8/20", "12/20"],
          answer: 1,
          explanation: "Total = 8 + 12 = 20. P(bleue) = 8/20 = 2/5."
        },
        {
          q: "Dans un jeu de 52 cartes, quelle est la probabilité de tirer un coeur ?",
          options: ["1/2", "1/4", "13/52", "4/52"],
          answer: 1,
          explanation: "Il y a 13 coeurs dans un jeu de 52 cartes. P(coeur) = 13/52 = 1/4."
        },
        {
          q: "On lance un dé. Quelle est la probabilité de NE PAS obtenir un 6 ?",
          options: ["1/6", "5/6", "4/6", "1/3"],
          answer: 1,
          explanation: "P(6) = 1/6. P(non 6) = 1 &minus; 1/6 = 5/6."
        },
        {
          q: "Un sac contient 4 boules rouges et 6 boules bleues. On tire 2 boules sans remise. Quelle est la probabilité que la 1re soit rouge ET la 2e soit bleue ?",
          options: ["24/90", "4/15", "6/25", "2/9"],
          answer: 1,
          explanation: "P(1re rouge) = 4/10. Puis il reste 9 boules dont 6 bleues : P(2e bleue) = 6/9. P = 4/10 &times; 6/9 = 24/90 = 4/15."
        },
        {
          q: "Un événement a une probabilité de 0,35. Quelle est la probabilité de l'événement complémentaire ?",
          options: ["0,35", "0,55", "0,65", "0,75"],
          answer: 2,
          explanation: "P(complémentaire) = 1 &minus; 0,35 = 0,65."
        },
        {
          q: "On tire une carte dans un jeu de 52. Quelle est la probabilité de tirer un roi ou une dame ?",
          options: ["1/13", "2/13", "8/52", "1/26"],
          answer: 1,
          explanation: "4 rois + 4 dames = 8 cartes favorables. P = 8/52 = 2/13."
        },
        {
          q: "Un lot de 200 pièces contient 6 pièces défectueuses. On prélève une pièce au hasard. Quelle est la probabilité qu'elle soit conforme ?",
          options: ["3/100", "97/100", "6/200", "194/200"],
          answer: 1,
          explanation: "Pièces conformes = 200 &minus; 6 = 194. P(conforme) = 194/200 = 97/100."
        },
        {
          q: "On lance un dé à 6 faces. Quelle est la probabilité d'obtenir un multiple de 3 ?",
          options: ["1/6", "1/3", "1/2", "2/3"],
          answer: 1,
          explanation: "Multiples de 3 entre 1 et 6 : 3, 6 (2 cas). P = 2/6 = 1/3."
        },
        {
          q: "Quelle est la probabilité d'obtenir un nombre premier en lançant un dé ?",
          options: ["1/6", "1/3", "1/2", "2/3"],
          answer: 2,
          explanation: "Nombres premiers entre 1 et 6 : 2, 3, 5 (3 cas). P = 3/6 = 1/2."
        },
        {
          q: "Un sac contient 3 boules rouges, 5 bleues et 2 vertes. On tire une boule. Quelle est la probabilité qu'elle ne soit pas bleue ?",
          options: ["3/10", "5/10", "1/2", "2/5"],
          answer: 2,
          explanation: "P(bleue) = 5/10 = 1/2. P(non bleue) = 1 &minus; 1/2 = 1/2 (ou bien : 3 + 2 = 5 boules non bleues sur 10 = 1/2)."
        },
        {
          q: "On tire successivement 2 cartes d'un jeu de 52, sans remise. Quelle est la probabilité que les deux soient des as ?",
          options: ["1/169", "1/221", "4/52", "1/13"],
          answer: 1,
          explanation: "P(1er as) = 4/52. P(2e as sachant 1er as) = 3/51. P = (4/52) &times; (3/51) = 12/2652 = 1/221."
        },
        {
          q: "Dans une urne contenant 15 boules numérotées de 1 à 15, quelle est la probabilité de tirer un nombre pair ?",
          options: ["7/15", "8/15", "1/2", "6/15"],
          answer: 0,
          explanation: "Nombres pairs de 1 à 15 : 2, 4, 6, 8, 10, 12, 14 (7 nombres). P = 7/15."
        }
      ]
    },

    // ──────────────────────────────────────────────
    // PROBLÈMES TYPES CONCOURS
    // ──────────────────────────────────────────────
    problemes: {
      title: 'Problèmes types concours',
      course: `
<h3>Méthodologie de résolution</h3>
<div class="rule">
  <strong>Étapes clés :</strong>
  <ol>
    <li><strong>Lire</strong> l'énoncé entièrement, repérer les données et la question</li>
    <li><strong>Identifier</strong> le type de calcul (pourcentage, proportionnalité, géométrie, etc.)</li>
    <li><strong>Poser</strong> les calculs proprement, en indiquant les unités</li>
    <li><strong>Calculer</strong> étape par étape</li>
    <li><strong>Vérifier</strong> la cohérence du résultat (ordre de grandeur, unité)</li>
  </ol>
</div>

<h3>Types de problèmes fréquents au concours</h3>
<ul>
  <li><strong>Budget et répartition :</strong> calculs de pourcentages, répartition de dotations</li>
  <li><strong>Achats et TVA :</strong> prix HT, remises, TVA, prix TTC</li>
  <li><strong>Horaires et durées :</strong> calculs d'heures d'arrivée, durées de trajet, conversions</li>
  <li><strong>Location et coûts :</strong> comparaison de formules, coût au km</li>
  <li><strong>Abonnements et rentabilité :</strong> à partir de combien de fois un abonnement est rentable</li>
  <li><strong>Aménagement et surfaces :</strong> calculs d'aires, de volumes, coûts de travaux</li>
</ul>

<div class="tip">
  <strong>Conseil :</strong> Chaque question est indépendante. Lisez bien l'énoncé du scénario, puis répondez question par question en notant les données utiles.
</div>

<div class="warning">
  <strong>Attention aux unités :</strong> Vérifiez toujours que les unités sont cohérentes avant de calculer (m&sup2; vs cm&sup2;, heures vs minutes, &euro; HT vs &euro; TTC, etc.).
</div>
`,
      quiz: [
        // ── SCÉNARIO 1 : BUDGET ──
        {
          q: "<div class=\"scenario\"><strong>Scénario 1 &mdash; Budget</strong><br>Un organisme dispose d'un budget de 200 millions d'euros. La masse salariale représente 90%, les frais de fonctionnement 7% et l'investissement 3%.</div>Quel est le montant de la masse salariale ?",
          options: ["160 M&euro;", "170 M&euro;", "180 M&euro;", "190 M&euro;"],
          answer: 2,
          explanation: "Masse salariale = 200 &times; 90% = 200 &times; 0,90 = 180 M&euro;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 1 &mdash; Budget</strong><br>Un organisme dispose d'un budget de 200 millions d'euros. La masse salariale représente 90%, les frais de fonctionnement 7% et l'investissement 3%.</div>Quel est le montant des frais de fonctionnement ?",
          options: ["10 M&euro;", "12 M&euro;", "14 M&euro;", "16 M&euro;"],
          answer: 2,
          explanation: "Frais de fonctionnement = 200 &times; 7% = 200 &times; 0,07 = 14 M&euro;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 1 &mdash; Budget</strong><br>Un organisme dispose d'un budget de 200 millions d'euros. La masse salariale représente 90%, les frais de fonctionnement 7% et l'investissement 3%.</div>Le budget total est réduit de 5%. Quel est le nouveau montant total ?",
          options: ["185 M&euro;", "190 M&euro;", "195 M&euro;", "188 M&euro;"],
          answer: 1,
          explanation: "Nouveau budget = 200 &times; (1 &minus; 0,05) = 200 &times; 0,95 = 190 M&euro;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 1 &mdash; Budget</strong><br>Un organisme dispose d'un budget de 200 millions d'euros. La masse salariale représente 90%, les frais de fonctionnement 7% et l'investissement 3%. Le budget est réduit de 5% (nouveau total = 190 M&euro;). Les frais de fonctionnement restent à 14 M&euro;.</div>Quelle est la part des frais de fonctionnement dans le nouveau budget (arrondie au dixième) ?",
          options: ["7,0%", "7,4%", "7,8%", "8,0%"],
          answer: 1,
          explanation: "Part = (14 / 190) &times; 100 &asymp; 7,4%."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 1 &mdash; Budget</strong><br>Un organisme dispose d'un budget de 200 millions d'euros. La masse salariale est de 180 M&euro;.</div>Si la masse salariale augmente de 2%, quel est son nouveau montant ?",
          options: ["180,36 M&euro;", "182,00 M&euro;", "183,60 M&euro;", "184,00 M&euro;"],
          answer: 2,
          explanation: "Nouveau montant = 180 &times; 1,02 = 183,60 M&euro;."
        },

        // ── SCÉNARIO 2 : COMMERCIAL ──
        {
          q: "<div class=\"scenario\"><strong>Scénario 2 &mdash; Commercial</strong><br>Un secrétariat achète 500 ramettes de papier à 3,50 &euro; HT l'unité. Il bénéficie d'une remise de 10% et la TVA est de 20%.</div>Quel est le prix HT total avant remise ?",
          options: ["1 500 &euro;", "1 650 &euro;", "1 750 &euro;", "1 800 &euro;"],
          answer: 2,
          explanation: "Prix HT total = 500 &times; 3,50 = 1 750 &euro;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 2 &mdash; Commercial</strong><br>Un secrétariat achète 500 ramettes de papier à 3,50 &euro; HT l'unité. Il bénéficie d'une remise de 10% et la TVA est de 20%. Prix HT total avant remise : 1 750 &euro;.</div>Quel est le prix HT après remise de 10% ?",
          options: ["1 400 &euro;", "1 500 &euro;", "1 575 &euro;", "1 600 &euro;"],
          answer: 2,
          explanation: "Remise = 1 750 &times; 10% = 175 &euro;. Prix HT après remise = 1 750 &minus; 175 = 1 575 &euro;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 2 &mdash; Commercial</strong><br>Un secrétariat achète 500 ramettes de papier. Après remise de 10%, le prix HT est de 1 575 &euro;. La TVA est de 20%.</div>Quel est le montant de la TVA ?",
          options: ["157,50 &euro;", "262,50 &euro;", "315 &euro;", "350 &euro;"],
          answer: 2,
          explanation: "TVA = 1 575 &times; 20% = 1 575 &times; 0,20 = 315 &euro;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 2 &mdash; Commercial</strong><br>Un secrétariat achète 500 ramettes. Après remise, le prix HT est de 1 575 &euro; et la TVA est de 315 &euro;.</div>Quel est le prix TTC total ?",
          options: ["1 750 &euro;", "1 850 &euro;", "1 890 &euro;", "1 925 &euro;"],
          answer: 2,
          explanation: "Prix TTC = 1 575 + 315 = 1 890 &euro;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 2 &mdash; Commercial</strong><br>Un secrétariat achète 500 ramettes pour un total TTC de 1 890 &euro;.</div>Quel est le prix TTC par ramette ?",
          options: ["3,50 &euro;", "3,78 &euro;", "3,15 &euro;", "4,20 &euro;"],
          answer: 1,
          explanation: "Prix TTC par ramette = 1 890 &divide; 500 = 3,78 &euro;."
        },

        // ── SCÉNARIO 3 : VOYAGE ──
        {
          q: "<div class=\"scenario\"><strong>Scénario 3 &mdash; Voyage</strong><br>Un agent part de Paris à 8h15. Le 1er vol dure 2h45.</div>À quelle heure arrive-t-il après le 1er vol ?",
          options: ["10h45", "11h00", "10h30", "11h15"],
          answer: 1,
          explanation: "8h15 + 2h45 = 10h60 = 11h00."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 3 &mdash; Voyage</strong><br>Un agent arrive de son 1er vol à 11h00. Il a une escale de 1h20.</div>À quelle heure repart-il (2e vol) ?",
          options: ["12h00", "12h10", "12h20", "12h30"],
          answer: 2,
          explanation: "11h00 + 1h20 = 12h20."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 3 &mdash; Voyage</strong><br>Un agent repart à 12h20 pour un 2e vol de 3h10.</div>À quelle heure arrive-t-il à destination ?",
          options: ["15h10", "15h20", "15h30", "15h40"],
          answer: 2,
          explanation: "12h20 + 3h10 = 15h30."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 3 &mdash; Voyage</strong><br>Un agent part de Paris à 8h15 et arrive à destination à 15h30.</div>Quelle est la durée totale du trajet ?",
          options: ["6h45", "7h00", "7h15", "7h30"],
          answer: 2,
          explanation: "De 8h15 à 15h30 : 15h30 &minus; 8h15 = 7h15."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 3 &mdash; Voyage</strong><br>L'agent doit convertir des couronnes danoises en euros. Le taux de change est 1 &euro; = 7,46 DKK. Il a 500 DKK.</div>Combien d'euros cela représente-t-il (arrondi à l'euro) ?",
          options: ["63 &euro;", "65 &euro;", "67 &euro;", "70 &euro;"],
          answer: 2,
          explanation: "500 &divide; 7,46 &asymp; 67,02 &euro;, soit environ 67 &euro;."
        },

        // ── SCÉNARIO 4 : LOCATION VÉHICULE ──
        {
          q: "<div class=\"scenario\"><strong>Scénario 4 &mdash; Location véhicule</strong><br>Un service loue un véhicule électrique à 270 &euro; HT/mois. L'autonomie est de 300 km par charge complète. La recharge coûte 8 &euro;.</div>Quel est le coût mensuel de location HT ?",
          options: ["240 &euro;", "250 &euro;", "260 &euro;", "270 &euro;"],
          answer: 3,
          explanation: "Le coût mensuel de location HT est de 270 &euro; (donné dans l'énoncé)."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 4 &mdash; Location véhicule</strong><br>Un véhicule électrique a une autonomie de 300 km par charge. Le service parcourt 1 200 km par mois.</div>Combien de recharges complètes sont nécessaires ?",
          options: ["3", "4", "5", "6"],
          answer: 1,
          explanation: "1 200 &divide; 300 = 4 recharges."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 4 &mdash; Location véhicule</strong><br>La location coûte 270 &euro; HT/mois. Il faut 4 recharges à 8 &euro; chacune.</div>Quel est le coût mensuel total HT (location + recharges) ?",
          options: ["278 &euro;", "294 &euro;", "302 &euro;", "310 &euro;"],
          answer: 2,
          explanation: "Coût recharges = 4 &times; 8 = 32 &euro;. Total HT = 270 + 32 = 302 &euro;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 4 &mdash; Location véhicule</strong><br>Le coût mensuel total HT est de 302 &euro;. La TVA est de 20%.</div>Quel est le coût TTC mensuel ?",
          options: ["338,40 &euro;", "350,00 &euro;", "362,40 &euro;", "372,00 &euro;"],
          answer: 2,
          explanation: "Coût TTC = 302 &times; 1,20 = 362,40 &euro;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 4 &mdash; Location véhicule</strong><br>Le coût TTC mensuel est de 362,40 &euro; pour 1 200 km.</div>Quel est le coût au kilomètre (arrondi au centime) ?",
          options: ["0,25 &euro;", "0,28 &euro;", "0,30 &euro;", "0,33 &euro;"],
          answer: 2,
          explanation: "Coût au km = 362,40 &divide; 1 200 = 0,302 &euro;, soit environ 0,30 &euro;/km."
        },

        // ── SCÉNARIO 5 : CARTE FIDÉLITÉ ──
        {
          q: "<div class=\"scenario\"><strong>Scénario 5 &mdash; Carte fidélité</strong><br>Un centre de bien-être propose des séances à 28 &euro; l'unité. Une carte fidélité à 45 &euro; donne accès à des séances à 23 &euro; l'unité.</div>Quel est le coût de 10 séances sans carte ?",
          options: ["230 &euro;", "250 &euro;", "270 &euro;", "280 &euro;"],
          answer: 3,
          explanation: "10 &times; 28 = 280 &euro;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 5 &mdash; Carte fidélité</strong><br>Séance sans carte : 28 &euro;. Carte fidélité : 45 &euro;, puis séance à 23 &euro;.</div>Quel est le coût de 10 séances avec la carte ?",
          options: ["265 &euro;", "270 &euro;", "275 &euro;", "280 &euro;"],
          answer: 2,
          explanation: "45 + 10 &times; 23 = 45 + 230 = 275 &euro;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 5 &mdash; Carte fidélité</strong><br>Séance sans carte : 28 &euro;. Carte fidélité : 45 &euro;, puis séance à 23 &euro;.</div>À partir de combien de séances la carte est-elle rentable ?",
          options: ["8 séances", "9 séances", "10 séances", "11 séances"],
          answer: 2,
          explanation: "On résout 45 + 23n < 28n &rarr; 45 < 5n &rarr; n > 9. La carte devient rentable à partir de 10 séances."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 5 &mdash; Carte fidélité</strong><br>Séance sans carte : 28 &euro;. Carte fidélité : 45 &euro;, puis séance à 23 &euro;.</div>Quelle économie réalise-t-on sur 20 séances avec la carte ?",
          options: ["45 &euro;", "50 &euro;", "55 &euro;", "60 &euro;"],
          answer: 2,
          explanation: "Sans carte : 20 &times; 28 = 560 &euro;. Avec carte : 45 + 20 &times; 23 = 45 + 460 = 505 &euro;. Économie = 560 &minus; 505 = 55 &euro;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 5 &mdash; Carte fidélité</strong><br>Carte fidélité : 45 &euro;, puis séance à 23 &euro;.</div>Quel est le coût total de 15 séances avec la carte ?",
          options: ["375 &euro;", "380 &euro;", "385 &euro;", "390 &euro;"],
          answer: 3,
          explanation: "45 + 15 &times; 23 = 45 + 345 = 390 &euro;."
        },

        // ── SCÉNARIO 6 : AMÉNAGEMENT ──
        {
          q: "<div class=\"scenario\"><strong>Scénario 6 &mdash; Aménagement</strong><br>Un bureau de 8 m &times; 5 m doit être aménagé. La zone A (3 m &times; 5 m) est réservée au stockage. Le reste est l'espace de travail.</div>Quelle est l'aire totale du bureau ?",
          options: ["30 m&sup2;", "35 m&sup2;", "40 m&sup2;", "45 m&sup2;"],
          answer: 2,
          explanation: "Aire totale = 8 &times; 5 = 40 m&sup2;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 6 &mdash; Aménagement</strong><br>Un bureau de 8 m &times; 5 m. La zone A mesure 3 m &times; 5 m (stockage).</div>Quelle est l'aire de la zone A ?",
          options: ["12 m&sup2;", "15 m&sup2;", "18 m&sup2;", "20 m&sup2;"],
          answer: 1,
          explanation: "Aire de la zone A = 3 &times; 5 = 15 m&sup2;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 6 &mdash; Aménagement</strong><br>Bureau de 40 m&sup2; au total. Zone A (stockage) = 15 m&sup2;.</div>Quelle est l'aire de l'espace de travail ?",
          options: ["20 m&sup2;", "22 m&sup2;", "25 m&sup2;", "28 m&sup2;"],
          answer: 2,
          explanation: "Espace de travail = 40 &minus; 15 = 25 m&sup2;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 6 &mdash; Aménagement</strong><br>L'espace de travail fait 25 m&sup2;. On pose de la moquette à 22 &euro;/m&sup2;.</div>Quel est le coût de la moquette ?",
          options: ["500 &euro;", "525 &euro;", "550 &euro;", "575 &euro;"],
          answer: 2,
          explanation: "Coût = 25 &times; 22 = 550 &euro;."
        },
        {
          q: "<div class=\"scenario\"><strong>Scénario 6 &mdash; Aménagement</strong><br>La zone A (stockage) mesure 3 m &times; 5 m. La hauteur sous plafond est de 2,8 m.</div>Quel est le volume de la zone A ?",
          options: ["36 m&sup3;", "39 m&sup3;", "42 m&sup3;", "45 m&sup3;"],
          answer: 2,
          explanation: "Volume = 3 &times; 5 &times; 2,8 = 42 m&sup3;."
        }
      ]
    }

  }
};
