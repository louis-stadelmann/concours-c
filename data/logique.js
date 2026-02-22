DATA.logique = {
  title: 'Bonus : Logique et Raisonnement',
  icon: '&#x1F9E9;',
  subs: {
    suites: {
      title: 'Suites et s\u00e9ries',
      course: `
<div class="warning">
  <strong>Bonus :</strong> La logique et le raisonnement ne font pas partie du programme officiel du concours commun externe, mais ces exercices sont parfois intégrés dans l'épreuve de mathématiques. Ils constituent un excellent entraînement complémentaire.
</div>
<h3>Suites num\u00e9riques et alphabetiques</h3>

<h4>1. Suites arithm\u00e9tiques (+ n)</h4>
<p>Une <strong>suite arithm\u00e9tique</strong> est une suite de nombres o\u00f9 l'on ajoute toujours le m\u00eame nombre (appel\u00e9 <em>raison</em>) pour passer d'un terme au suivant.</p>
<div class="example">
  <strong>Exemple :</strong> 3, 7, 11, 15, 19, ...<br>
  Raison = <strong>+4</strong> (on ajoute 4 \u00e0 chaque fois).<br>
  Terme suivant : 19 + 4 = <strong>23</strong>.
</div>
<div class="tip">
  <strong>M\u00e9thode :</strong> Calculez la diff\u00e9rence entre deux termes cons\u00e9cutifs. Si elle est constante, c'est une suite arithm\u00e9tique.
</div>

<h4>2. Suites g\u00e9om\u00e9triques (\u00d7 n)</h4>
<p>Une <strong>suite g\u00e9om\u00e9trique</strong> est une suite o\u00f9 l'on multiplie toujours par le m\u00eame nombre (appel\u00e9 <em>raison</em>) pour passer d'un terme au suivant.</p>
<div class="example">
  <strong>Exemple :</strong> 2, 6, 18, 54, ...<br>
  Raison = <strong>\u00d73</strong> (on multiplie par 3 \u00e0 chaque fois).<br>
  Terme suivant : 54 \u00d7 3 = <strong>162</strong>.
</div>

<h4>3. Suites mixtes</h4>
<p>Certaines suites combinent plusieurs op\u00e9rations ou alternent entre deux r\u00e8gles.</p>
<div class="example">
  <strong>Exemple 1 :</strong> 1, 2, 4, 7, 11, 16, ...<br>
  Diff\u00e9rences : +1, +2, +3, +4, +5 \u2192 la diff\u00e9rence augmente de 1 \u00e0 chaque fois.<br>
  Terme suivant : 16 + 6 = <strong>22</strong>.
</div>
<div class="example">
  <strong>Exemple 2 :</strong> 2, 6, 4, 12, 10, 30, ...<br>
  R\u00e8gle altern\u00e9e : \u00d73, \u22122, \u00d73, \u22122, \u00d73<br>
  Terme suivant : 30 \u2212 2 = <strong>28</strong>.
</div>

<h4>4. Suites alphab\u00e9tiques</h4>
<p>Chaque lettre correspond \u00e0 un num\u00e9ro : <strong>A=1, B=2, C=3, ... Z=26</strong>.</p>
<table>
  <tr><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th><th>H</th><th>I</th><th>J</th><th>K</th><th>L</th><th>M</th></tr>
  <tr><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td><td>13</td></tr>
  <tr><th>N</th><th>O</th><th>P</th><th>Q</th><th>R</th><th>S</th><th>T</th><th>U</th><th>V</th><th>W</th><th>X</th><th>Y</th><th>Z</th></tr>
  <tr><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td>20</td><td>21</td><td>22</td><td>23</td><td>24</td><td>25</td><td>26</td></tr>
</table>
<div class="example">
  <strong>Exemple :</strong> A, D, G, J, ?<br>
  Positions : 1, 4, 7, 10 \u2192 on avance de <strong>+3</strong> lettres.<br>
  Suivant : 10 + 3 = 13 = <strong>M</strong>.
</div>

<h4>5. Trouver l'intrus</h4>
<p>On vous donne une liste de nombres ou de lettres, et vous devez identifier celui qui <strong>ne suit pas la r\u00e8gle</strong> des autres.</p>
<div class="example">
  <strong>Exemple :</strong> 2, 4, 8, 14, 16, 32<br>
  Suite g\u00e9om\u00e9trique \u00d72 : 2, 4, 8, 16, 32. L'intrus est <strong>14</strong>.
</div>
<div class="tip">
  <strong>Astuce :</strong> Cherchez d'abord la r\u00e8gle g\u00e9n\u00e9rale, puis v\u00e9rifiez chaque terme.
</div>

<h4>6. Suites de figures</h4>
<p>La logique peut aussi s'appliquer \u00e0 des figures g\u00e9om\u00e9triques (rotation, sym\u00e9trie, ajout d'\u00e9l\u00e9ments). Rep\u00e9rez :</p>
<ul>
  <li>Le nombre d'\u00e9l\u00e9ments qui augmente ou diminue</li>
  <li>Les rotations (quart de tour, demi-tour)</li>
  <li>Les alternances de couleur ou de forme</li>
  <li>Les sym\u00e9tries (horizontale, verticale)</li>
</ul>
`,
      quiz: [
        {
          q: 'Quel nombre compl\u00e8te la suite : 2, 5, 8, 11, ?',
          options: ['13', '14', '15', '12'],
          answer: 1,
          explanation: 'Suite arithm\u00e9tique de raison +3. 11 + 3 = 14.'
        },
        {
          q: 'Quel nombre compl\u00e8te la suite : 3, 6, 12, 24, ?',
          options: ['36', '48', '30', '42'],
          answer: 1,
          explanation: 'Suite g\u00e9om\u00e9trique de raison \u00d72. 24 \u00d7 2 = 48.'
        },
        {
          q: 'Quel nombre compl\u00e8te la suite : 1, 4, 9, 16, 25, ?',
          options: ['30', '35', '36', '49'],
          answer: 2,
          explanation: 'Ce sont les carr\u00e9s parfaits : 1\u00b2, 2\u00b2, 3\u00b2, 4\u00b2, 5\u00b2. Le suivant est 6\u00b2 = 36.'
        },
        {
          q: 'Quelle lettre compl\u00e8te la suite : A, C, E, G, ?',
          options: ['H', 'I', 'J', 'K'],
          answer: 1,
          explanation: 'Positions : 1, 3, 5, 7. On avance de +2 \u00e0 chaque fois. 7 + 2 = 9 = I.'
        },
        {
          q: 'Quel nombre compl\u00e8te la suite : 2, 3, 5, 8, 12, ?',
          options: ['15', '16', '17', '18'],
          answer: 2,
          explanation: 'Les diff\u00e9rences sont : +1, +2, +3, +4. La diff\u00e9rence suivante est +5. 12 + 5 = 17.'
        },
        {
          q: 'Quel est l\u2019intrus dans la s\u00e9rie : 2, 5, 10, 17, 25, 37 ?',
          options: ['5', '10', '25', '37'],
          answer: 2,
          explanation: 'La suite suit la r\u00e8gle n\u00b2 + 1 : 1\u00b2+1=2, 2\u00b2+1=5, 3\u00b2+1=10, 4\u00b2+1=17, 5\u00b2+1=26, 6\u00b2+1=37. L\u2019intrus est 25 (devrait \u00eatre 26).'
        },
        {
          q: 'Quel nombre compl\u00e8te la suite : 100, 95, 85, 70, ?',
          options: ['50', '55', '60', '45'],
          answer: 0,
          explanation: 'Les diff\u00e9rences sont : \u22125, \u221210, \u221215. La diff\u00e9rence suivante est \u221220. 70 \u2212 20 = 50.'
        },
        {
          q: 'Quelle lettre compl\u00e8te la suite : B, E, I, N, ?',
          options: ['R', 'S', 'T', 'U'],
          answer: 2,
          explanation: 'Positions : 2, 5, 9, 14. Diff\u00e9rences : +3, +4, +5. Suivant : +6 \u2192 14 + 6 = 20 = T.'
        },
        {
          q: 'Quel nombre compl\u00e8te la suite : 1, 1, 2, 3, 5, 8, ?',
          options: ['11', '12', '13', '14'],
          answer: 2,
          explanation: 'C\u2019est la suite de Fibonacci : chaque terme est la somme des deux pr\u00e9c\u00e9dents. 5 + 8 = 13.'
        },
        {
          q: 'Quel nombre compl\u00e8te la suite : 4, 8, 6, 12, 10, 20, ?',
          options: ['16', '18', '22', '40'],
          answer: 1,
          explanation: 'R\u00e8gle altern\u00e9e : \u00d72, \u22122, \u00d72, \u22122, \u00d72, \u22122. 20 \u2212 2 = 18.'
        }
      ]
    },
    raisonnement: {
      title: 'Raisonnement logique',
      course: `
<h3>Raisonnement logique</h3>

<h4>1. Les analogies</h4>
<p>Le principe : <strong>\u00ab A est \u00e0 B ce que C est \u00e0 ? \u00bb</strong>. Il faut trouver la relation entre A et B, puis l'appliquer \u00e0 C.</p>
<div class="example">
  <strong>Exemple :</strong> \u00ab Chat est \u00e0 chaton ce que chien est \u00e0 ? \u00bb<br>
  Relation : animal adulte \u2192 son petit. R\u00e9ponse : <strong>chiot</strong>.
</div>
<p>Types d'analogies fr\u00e9quentes :</p>
<ul>
  <li><strong>Synonymes / antonymes :</strong> Grand est \u00e0 petit ce que chaud est \u00e0 froid</li>
  <li><strong>Partie / tout :</strong> Doigt est \u00e0 main ce que orteil est \u00e0 pied</li>
  <li><strong>Cat\u00e9gorie :</strong> Rose est \u00e0 fleur ce que ch\u00eane est \u00e0 arbre</li>
  <li><strong>Fonction :</strong> Couteau est \u00e0 couper ce que stylo est \u00e0 \u00e9crire</li>
</ul>

<h4>2. Les syllogismes</h4>
<p>Un <strong>syllogisme</strong> est un raisonnement logique compos\u00e9 de deux pr\u00e9misses et d'une conclusion.</p>
<div class="rule">
  <strong>Structure :</strong><br>
  Pr\u00e9misse 1 : Tous les A sont B.<br>
  Pr\u00e9misse 2 : C est un A.<br>
  Conclusion : Donc C est B.
</div>
<div class="example">
  <strong>Exemple :</strong><br>
  Tous les fonctionnaires ont un devoir de neutralit\u00e9.<br>
  Marie est fonctionnaire.<br>
  Donc Marie a un devoir de neutralit\u00e9. <strong>\u2192 VRAI</strong>
</div>
<div class="warning">
  <strong>Pi\u00e8ge fr\u00e9quent :</strong> \u00ab Tous les chats sont des animaux. Mon chien est un animal. Donc mon chien est un chat. \u00bb \u2192 <strong>FAUX</strong> ! Ce n'est pas parce que tous les A sont B que tous les B sont A.
</div>

<h4>3. D\u00e9duction logique</h4>
<p>Il s'agit de tirer des conclusions certaines \u00e0 partir d'informations donn\u00e9es.</p>
<div class="tip">
  <strong>M\u00e9thode :</strong>
  <ol>
    <li>Listez toutes les informations donn\u00e9es</li>
    <li>Rep\u00e9rez ce qui est certain (affirm\u00e9) et ce qui est impossible (ni\u00e9)</li>
    <li>Proc\u00e9dez par \u00e9limination</li>
    <li>V\u00e9rifiez que votre conclusion ne contredit aucune information</li>
  </ol>
</div>

<h4>4. Probl\u00e8mes de logique (\u00ab Qui est qui ? \u00bb)</h4>
<p>On vous donne des indices pour associer des personnes \u00e0 des caract\u00e9ristiques (m\u00e9tier, ville, couleur...).</p>
<div class="example">
  <strong>Exemple :</strong><br>
  Alice, Bob et Claire habitent \u00e0 Paris, Lyon et Marseille (pas forc\u00e9ment dans cet ordre).<br>
  - Alice n'habite pas \u00e0 Paris.<br>
  - Bob n'habite ni \u00e0 Paris ni \u00e0 Marseille.<br>
  \u2192 Bob habite \u00e0 <strong>Lyon</strong>. Alice n'est pas \u00e0 Paris, donc Alice est \u00e0 <strong>Marseille</strong> et Claire est \u00e0 <strong>Paris</strong>.
</div>
<div class="tip">
  <strong>Astuce :</strong> Utilisez un tableau \u00e0 double entr\u00e9e pour croiser les informations et cochez / barrez les cases au fur et \u00e0 mesure.
</div>

<h4>5. Chronologie et ordonnancement</h4>
<p>On vous demande de remettre des \u00e9v\u00e9nements dans l'ordre \u00e0 partir d'indices temporels.</p>
<div class="example">
  <strong>Exemple :</strong><br>
  - Pierre est arriv\u00e9 avant Marie.<br>
  - Luc est arriv\u00e9 apr\u00e8s Marie mais avant Julie.<br>
  - Sophie est arriv\u00e9e en dernier.<br>
  Ordre : <strong>Pierre \u2192 Marie \u2192 Luc \u2192 Julie \u2192 Sophie</strong>.
</div>
<div class="tip">
  <strong>Conseil :</strong> Dessinez une fl\u00e8che chronologique et placez les \u00e9l\u00e9ments un par un en utilisant les indices \u00ab avant \u00bb / \u00ab apr\u00e8s \u00bb.
</div>
`,
      quiz: [
        {
          q: '\u00ab Livre est \u00e0 biblioth\u00e8que ce que tableau est \u00e0 ? \u00bb',
          options: ['Peintre', 'Mus\u00e9e', 'Cadre', 'Galerie'],
          answer: 1,
          explanation: 'Un livre se trouve dans une biblioth\u00e8que, un tableau se trouve dans un mus\u00e9e. La relation est : objet \u2192 lieu de conservation.'
        },
        {
          q: 'Tous les employ\u00e9s de la mairie sont des agents publics. Sophie travaille \u00e0 la mairie. Quelle conclusion est correcte ?',
          options: [
            'Sophie n\u2019est pas agent public',
            'Sophie est agent public',
            'Tous les agents publics travaillent \u00e0 la mairie',
            'On ne peut rien conclure'
          ],
          answer: 1,
          explanation: 'Syllogisme valide : tous les employ\u00e9s de la mairie sont agents publics + Sophie travaille \u00e0 la mairie = Sophie est agent public.'
        },
        {
          q: 'Alice est plus grande que Bob. Claire est plus petite que Bob. Qui est le/la plus petit(e) ?',
          options: ['Alice', 'Bob', 'Claire', 'On ne peut pas savoir'],
          answer: 2,
          explanation: 'Alice > Bob > Claire. Claire est la plus petite.'
        },
        {
          q: 'Dans un bureau, 4 personnes (A, B, C, D) sont assises en ligne. A n\u2019est pas \u00e0 c\u00f4t\u00e9 de B. C est entre A et D. Quel est l\u2019ordre ?',
          options: ['A-C-D-B', 'B-A-C-D', 'B-D-C-A', 'A-C-D-B ou B-D-C-A'],
          answer: 3,
          explanation: 'C est entre A et D, donc on a A-C-D ou D-C-A. B n\u2019est pas \u00e0 c\u00f4t\u00e9 de A, donc B est \u00e0 c\u00f4t\u00e9 de D. Ordres possibles : A-C-D-B ou B-D-C-A.'
        },
        {
          q: 'Si tous les cercles sont bleus et que certains carr\u00e9s sont bleus, laquelle de ces affirmations est vraie ?',
          options: [
            'Tous les carr\u00e9s sont des cercles',
            'Certains objets bleus sont des carr\u00e9s',
            'Aucun carr\u00e9 n\u2019est bleu',
            'Tous les objets bleus sont des cercles'
          ],
          answer: 1,
          explanation: 'On sait que certains carr\u00e9s sont bleus, donc certains objets bleus sont des carr\u00e9s. Les autres affirmations sont fausses ou ind\u00e9montrables.'
        },
        {
          q: '\u00ab M\u00e9decin est \u00e0 h\u00f4pital ce que professeur est \u00e0 ? \u00bb',
          options: ['\u00c9l\u00e8ve', '\u00c9cole', 'Cours', 'Dipl\u00f4me'],
          answer: 1,
          explanation: 'Le m\u00e9decin exerce \u00e0 l\u2019h\u00f4pital, le professeur exerce \u00e0 l\u2019\u00e9cole. Relation : professionnel \u2192 lieu d\u2019exercice.'
        },
        {
          q: 'Pierre est arriv\u00e9 avant Luc. Marie est arriv\u00e9e apr\u00e8s Luc mais avant Julie. Qui est arriv\u00e9(e) en troisi\u00e8me ?',
          options: ['Pierre', 'Luc', 'Marie', 'Julie'],
          answer: 2,
          explanation: 'Ordre : Pierre \u2192 Luc \u2192 Marie \u2192 Julie. Marie est arriv\u00e9e en troisi\u00e8me position.'
        },
        {
          q: 'Aucun chat ne sait voler. Minou est un chat. Quelle conclusion est correcte ?',
          options: [
            'Minou sait peut-\u00eatre voler',
            'Minou ne sait pas voler',
            'Certains chats savent voler',
            'On ne peut rien conclure'
          ],
          answer: 1,
          explanation: 'Syllogisme valide avec pr\u00e9misse n\u00e9gative universelle : aucun chat ne vole + Minou est un chat = Minou ne vole pas.'
        },
        {
          q: 'Trois amis (X, Y, Z) aiment chacun un sport diff\u00e9rent (foot, tennis, natation). X n\u2019aime pas le foot. Y n\u2019aime ni le foot ni la natation. Quel sport aime Z ?',
          options: ['Foot', 'Tennis', 'Natation', 'On ne peut pas savoir'],
          answer: 0,
          explanation: 'Y n\u2019aime ni le foot ni la natation \u2192 Y aime le tennis. X n\u2019aime pas le foot \u2192 X aime la natation. Il reste le foot pour Z.'
        },
        {
          q: 'Si \u00ab A implique B \u00bb est vrai et que B est faux, que peut-on conclure ?',
          options: [
            'A est vrai',
            'A est faux',
            'On ne peut rien conclure',
            'A et B sont vrais'
          ],
          answer: 1,
          explanation: 'C\u2019est le raisonnement par contrapos\u00e9e (modus tollens) : si A \u21d2 B est vrai et B est faux, alors A est n\u00e9cessairement faux.'
        }
      ]
    }
  }
};
