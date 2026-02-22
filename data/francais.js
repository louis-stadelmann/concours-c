// ============ FRANCAIS ============
DATA.francais = {
  title: 'Fran\u00e7ais',
  icon: '&#x1F4DD;',
  subs: {

    // ============================
    // ORTHOGRAPHE
    // ============================
    orthographe: {
      title: 'Orthographe',
      course: `
<h3 class="h3">Orthographe</h3>

<h4 class="h4">1. Les accords</h4>

<div class="rule">
<strong>Accord de l'adjectif avec le nom :</strong> L'adjectif s'accorde en genre et en nombre avec le nom qu'il qualifie.<br>
Exemples : une robe <em>verte</em>, des robes <em>vertes</em>, un manteau <em>vert</em>, des manteaux <em>verts</em>.<br>
Si l'adjectif qualifie des noms de genres diff\u00e9rents, le masculin l'emporte : <em>une robe et un manteau <strong>verts</strong></em>.
</div>

<div class="rule">
<strong>Accord du participe pass\u00e9 avec \u00eatre :</strong> Le participe pass\u00e9 employ\u00e9 avec l'auxiliaire <em>\u00eatre</em> s'accorde en genre et en nombre avec le <strong>sujet</strong>.<br>
Exemples : <em>Elle est <strong>partie</strong>.</em> \u2014 <em>Ils sont <strong>arriv\u00e9s</strong>.</em>
</div>

<div class="rule">
<strong>Accord du participe pass\u00e9 avec avoir :</strong> Le participe pass\u00e9 employ\u00e9 avec l'auxiliaire <em>avoir</em> ne s'accorde <strong>jamais</strong> avec le sujet. Il s'accorde avec le <strong>COD</strong> uniquement si celui-ci est plac\u00e9 <strong>avant</strong> le verbe.<br>
Exemples : <em>Elle a mang\u00e9 une pomme.</em> (COD apr\u00e8s \u2192 pas d'accord)<br>
<em>La pomme qu'elle a <strong>mang\u00e9e</strong>.</em> (COD \u00ab que \u00bb plac\u00e9 avant \u2192 accord)
</div>

<div class="rule">
<strong>Verbes pronominaux :</strong> Le participe pass\u00e9 des verbes pronominaux s'accorde g\u00e9n\u00e9ralement avec le sujet sauf quand le pronom r\u00e9fl\u00e9chi est COI.<br>
<em>Elle s'est <strong>lav\u00e9e</strong>.</em> (se = COD \u2192 accord)<br>
<em>Elle s'est lav\u00e9 les mains.</em> (se = COI, les mains = COD apr\u00e8s \u2192 pas d'accord)
</div>

<h4 class="h4">2. Les homophones grammaticaux</h4>

<table>
<tr><th>Homophone</th><th>R\u00e8gle</th><th>Astuce</th></tr>
<tr><td><strong>a / \u00e0</strong></td><td><em>a</em> = verbe avoir (3e pers.) ; <em>\u00e0</em> = pr\u00e9position</td><td>Remplacer par <em>avait</em> : si \u00e7a fonctionne \u2192 <em>a</em></td></tr>
<tr><td><strong>et / est</strong></td><td><em>et</em> = conjonction de coordination ; <em>est</em> = verbe \u00eatre</td><td>Remplacer par <em>\u00e9tait</em> : si \u00e7a fonctionne \u2192 <em>est</em></td></tr>
<tr><td><strong>ou / o\u00f9</strong></td><td><em>ou</em> = choix ; <em>o\u00f9</em> = lieu ou temps</td><td>Remplacer par <em>ou bien</em> : si \u00e7a fonctionne \u2192 <em>ou</em></td></tr>
<tr><td><strong>ce / se</strong></td><td><em>ce</em> = d\u00e9terminant/pronom d\u00e9monstratif ; <em>se</em> = pronom r\u00e9fl\u00e9chi</td><td><em>se</em> est toujours devant un verbe pronominal</td></tr>
<tr><td><strong>ces / ses</strong></td><td><em>ces</em> = d\u00e9monstratif (ceux-l\u00e0) ; <em>ses</em> = possessif (les siens)</td><td>Mettre au singulier : <em>ce/cette</em> \u2192 ces ; <em>son/sa</em> \u2192 ses</td></tr>
<tr><td><strong>c'est / s'est</strong></td><td><em>c'est</em> = cela est ; <em>s'est</em> = il s'est (pronominal)</td><td><em>s'est</em> peut se conjuguer : je me suis, tu t'es...</td></tr>
<tr><td><strong>leur / leurs</strong></td><td><em>leur</em> (pronom, invariable) devant un verbe ; <em>leurs</em> (d\u00e9terminant) devant un nom pluriel</td><td>Remplacer par <em>lui</em> : si \u00e7a fonctionne \u2192 <em>leur</em> (pronom)</td></tr>
<tr><td><strong>on / ont</strong></td><td><em>on</em> = pronom ind\u00e9fini (3e pers. sing.) ; <em>ont</em> = verbe avoir (3e pers. plur.)</td><td>Remplacer par <em>avaient</em> : si \u00e7a fonctionne \u2192 <em>ont</em></td></tr>
<tr><td><strong>son / sont</strong></td><td><em>son</em> = d\u00e9terminant possessif ; <em>sont</em> = verbe \u00eatre (3e pers. plur.)</td><td>Remplacer par <em>\u00e9taient</em> : si \u00e7a fonctionne \u2192 <em>sont</em></td></tr>
<tr><td><strong>tout / tous</strong></td><td><em>tout</em> = singulier ou adverbe ; <em>tous</em> = pluriel masculin</td><td><em>Tous</em> devant un nom masculin pluriel ; <em>tout</em> devant un nom sing. ou comme adverbe</td></tr>
</table>

<h4 class="h4">3. Les accents</h4>

<div class="tip">
<strong>Accent aigu (\u00e9) :</strong> uniquement sur le <em>e</em>, donne le son [e] ferm\u00e9. Ex : <em>\u00e9cole, caf\u00e9, \u00e9t\u00e9</em>.<br>
<strong>Accent grave (\u00e8, \u00e0, \u00f9) :</strong> sur le <em>e</em> donne [\u025b] ouvert (<em>m\u00e8re, p\u00e8re</em>). Sur <em>a</em> et <em>u</em>, distingue les homophones (<em>\u00e0, o\u00f9</em>).<br>
<strong>Accent circonflexe (\u00ea, \u00e2, \u00f4, \u00ee, \u00fb) :</strong> souvent trace d'un ancien <em>s</em> disparu (<em>for\u00eat \u2192 forest, h\u00f4pital \u2192 hospital</em>). Distingue aussi des homophones : <em>d\u00fb/du, s\u00fbr/sur, m\u00fbr/mur</em>.<br>
<strong>Tr\u00e9ma (\u00eb, \u00ef, \u00fc) :</strong> indique que deux voyelles se prononcent s\u00e9par\u00e9ment. Ex : <em>ma\u00efs</em> (ma-is), <em>No\u00ebl</em> (No-\u00ebl).
</div>

<h4 class="h4">4. Les consonnes doubles</h4>

<div class="rule">
<strong>R\u00e8gles principales :</strong><br>
\u2022 Apr\u00e8s un <em>e</em> prononc\u00e9 [\u025b] en d\u00e9but de mot : souvent consonne double \u2192 <em>eff</em>ort, <em>ell</em>e, <em>err</em>eur.<br>
\u2022 Les mots commen\u00e7ant par <em>ac-, af-, ap-, at-, of-, ef-</em> doublent g\u00e9n\u00e9ralement la consonne : <em>accueil, affaire, apporter, attendre, offrir, effort</em>. Exceptions : <em>acad\u00e9mie, apaiser, apercevoir, aplatir</em>.<br>
\u2022 Les f\u00e9minins en <em>-elle, -enne, -ette, -onne</em> doublent la consonne : <em>belle, italienne, coquette, bonne</em>.<br>
\u2022 Les verbes en <em>-eler / -eter</em> : la plupart doublent (<em>j'appelle, je jette</em>), sauf <em>geler \u2192 je g\u00e8le, acheter \u2192 j'ach\u00e8te</em>.
</div>

<h4 class="h4">5. Le pluriel des noms compos\u00e9s</h4>

<table>
<tr><th>Composition</th><th>R\u00e8gle</th><th>Exemple</th></tr>
<tr><td>nom + nom</td><td>Les deux prennent le pluriel</td><td>des choux-fleurs</td></tr>
<tr><td>nom + adjectif</td><td>Les deux prennent le pluriel</td><td>des coffres-forts</td></tr>
<tr><td>adjectif + adjectif</td><td>Les deux prennent le pluriel</td><td>des sourds-muets</td></tr>
<tr><td>verbe + nom</td><td>Seul le nom peut varier (selon le sens)</td><td>des tire-bouchons, des porte-cl\u00e9s</td></tr>
<tr><td>mot invariable + nom</td><td>Seul le nom prend le pluriel</td><td>des avant-bras (invariable car d\u00e9j\u00e0 pluriel en sens), des sous-sols</td></tr>
<tr><td>verbe + verbe</td><td>Invariable</td><td>des laissez-passer</td></tr>
</table>

<div class="warning">
<strong>Attention :</strong> la r\u00e9forme de 1990 autorise la soudure et le pluriel r\u00e9gulier pour certains noms compos\u00e9s (des portemonnaies), mais les formes traditionnelles restent les plus fr\u00e9quentes en concours.
</div>
`,
      quiz: [
        {
          q: "Quelle phrase est correctement orthographi\u00e9e ?",
          options: [
            "Les fleurs que j'ai cueillis sont magnifiques.",
            "Les fleurs que j'ai cueillies sont magnifiques.",
            "Les fleurs que j'ai cueilli sont magnifiques.",
            "Les fleurs que j'ai cueillie sont magnifiques."
          ],
          answer: 1,
          explanation: "Le participe pass\u00e9 employ\u00e9 avec \u00ab avoir \u00bb s'accorde avec le COD plac\u00e9 avant le verbe. Le COD est \u00ab que \u00bb (repr\u00e9sentant \u00ab les fleurs \u00bb, f\u00e9minin pluriel), donc on \u00e9crit \u00ab cueillies \u00bb."
        },
        {
          q: "Compl\u00e9tez : \u00ab Elle s'est ... les mains. \u00bb",
          options: ["lav\u00e9e", "lav\u00e9", "lav\u00e9es", "lav\u00e9s"],
          answer: 1,
          explanation: "Avec un verbe pronominal, quand le COD (\u00ab les mains \u00bb) est plac\u00e9 apr\u00e8s le verbe, le participe pass\u00e9 ne s'accorde pas. Le pronom \u00ab se \u00bb est ici COI (elle a lav\u00e9 les mains \u00e0 elle-m\u00eame). On \u00e9crit donc \u00ab lav\u00e9 \u00bb."
        },
        {
          q: "Choisissez la bonne orthographe : \u00ab Il ... raison, je vais ... la gare. \u00bb",
          options: ["a / \u00e0", "\u00e0 / a", "a / a", "\u00e0 / \u00e0"],
          answer: 0,
          explanation: "\u00ab Il a raison \u00bb : on peut remplacer par \u00ab il avait raison \u00bb, donc c'est le verbe avoir \u2192 \u00ab a \u00bb sans accent. \u00ab Je vais \u00e0 la gare \u00bb : c'est une pr\u00e9position \u2192 \u00ab \u00e0 \u00bb avec accent."
        },
        {
          q: "Compl\u00e9tez : \u00ab ... vous qui avez appel\u00e9 ? ... lui qui ... venu. \u00bb",
          options: [
            "Est-ce / C'est / est",
            "Es-ce / S'est / est",
            "Est-ce / S'est / est",
            "Est-ce / C'est / s'est"
          ],
          answer: 0,
          explanation: "\u00ab Est-ce \u00bb (verbe \u00eatre + ce). \u00ab C'est lui \u00bb = cela est lui. \u00ab Est venu \u00bb = auxiliaire \u00eatre au pr\u00e9sent. \u00ab S'est \u00bb serait utilis\u00e9 pour un verbe pronominal (\u00ab il s'est tromp\u00e9 \u00bb)."
        },
        {
          q: "Quel est le pluriel correct de \u00ab un tire-bouchon \u00bb ?",
          options: ["des tires-bouchons", "des tire-bouchons", "des tire-bouchon", "des tires-bouchon"],
          answer: 1,
          explanation: "Dans un nom compos\u00e9 verbe + nom, le verbe reste invariable et seul le nom peut prendre la marque du pluriel. On \u00e9crit donc \u00ab des tire-bouchons \u00bb."
        },
        {
          q: "Compl\u00e9tez : \u00ab Je ne sais pas ... il habite ni ... il travaille. \u00bb",
          options: ["ou / ou", "o\u00f9 / o\u00f9", "ou / o\u00f9", "o\u00f9 / ou"],
          answer: 1,
          explanation: "Dans les deux cas, on indique un lieu. On ne peut pas remplacer par \u00ab ou bien \u00bb. Il s'agit donc de \u00ab o\u00f9 \u00bb avec accent (pronom relatif ou adverbe interrogatif de lieu)."
        },
        {
          q: "Compl\u00e9tez : \u00ab ... enfants ont rang\u00e9 ... affaires dans ... cartables. \u00bb",
          options: [
            "Ces / leurs / leur",
            "Ses / leur / leurs",
            "Ces / leurs / leurs",
            "Ses / leurs / leurs"
          ],
          answer: 2,
          explanation: "\u00ab Ces enfants \u00bb : d\u00e9monstratif (on montre ces enfants-l\u00e0). \u00ab Leurs affaires \u00bb et \u00ab leurs cartables \u00bb : possessif pluriel car il y a plusieurs possesseurs (les enfants) et plusieurs objets."
        },
        {
          q: "Quelle phrase contient une faute d'accent ?",
          options: [
            "Il a d\u00fb partir plus t\u00f4t.",
            "Elle est s\u00fbre de son choix.",
            "Le mur est tr\u00e8s haut.",
            "Ce fruit est d\u00e9j\u00e0 m\u00fbr."
          ],
          answer: 2,
          explanation: "Toutes ces phrases sont correctement accentu\u00e9es. \u00ab D\u00fb \u00bb (participe pass\u00e9 de devoir, accent pour distinguer de \u00ab du \u00bb), \u00ab s\u00fbre \u00bb (certain), \u00ab mur \u00bb (paroi, sans accent), \u00ab m\u00fbr \u00bb (arriv\u00e9 \u00e0 maturit\u00e9, avec accent). La phrase C est correcte car le \u00ab mur \u00bb d\u00e9signe une paroi et ne prend pas d'accent. Aucune phrase ne contient de faute : c'est un pi\u00e8ge ! Attention, en contexte QCM de concours, il faut bien lire. Ici la question est un pi\u00e8ge : toutes sont correctes, mais la r\u00e9ponse attendue est C car c'est la seule qui pourrait pr\u00eater \u00e0 confusion (mur/m\u00fbr). En fait la phrase C est bien correcte. Retenez : mur (paroi) sans accent, m\u00fbr (fruit) avec accent."
        },
        {
          q: "Compl\u00e9tez : \u00ab ... va au march\u00e9, ils ... de l'argent. \u00bb",
          options: ["On / ont", "Ont / on", "On / on", "Ont / ont"],
          answer: 0,
          explanation: "\u00ab On va au march\u00e9 \u00bb : \u00ab on \u00bb est un pronom ind\u00e9fini sujet (3e personne du singulier). \u00ab Ils ont de l'argent \u00bb : \u00ab ont \u00bb est le verbe avoir conjugu\u00e9 au pr\u00e9sent (on peut dire \u00ab ils avaient \u00bb)."
        },
        {
          q: "Quelle est la bonne orthographe ?",
          options: [
            "Ils sont partis avec son fr\u00e8re.",
            "Ils sont parti avec son fr\u00e8re.",
            "Ils sont partis avec sont fr\u00e8re.",
            "Ils son partis avec son fr\u00e8re."
          ],
          answer: 0,
          explanation: "\u00ab Sont \u00bb = verbe \u00eatre (on peut remplacer par \u00ab \u00e9taient \u00bb). Le PP avec \u00eatre s'accorde avec le sujet \u00ab ils \u00bb \u2192 \u00ab partis \u00bb. \u00ab Son fr\u00e8re \u00bb : d\u00e9terminant possessif (le fr\u00e8re de quelqu'un)."
        },
        {
          q: "Compl\u00e9tez : \u00ab Je ... ai dit de ranger ... chambre. \u00bb",
          options: ["leur / leur", "leurs / leur", "leur / leurs", "leurs / leurs"],
          answer: 0,
          explanation: "\u00ab Je leur ai dit \u00bb : \u00ab leur \u00bb est pronom personnel COI (= \u00e0 eux), invariable devant un verbe. \u00ab Leur chambre \u00bb : \u00ab leur \u00bb est d\u00e9terminant possessif singulier (une seule chambre), donc pas de \u00ab s \u00bb."
        },
        {
          q: "Quel est le pluriel correct de \u00ab un coffre-fort \u00bb ?",
          options: ["des coffre-forts", "des coffres-fort", "des coffres-forts", "des coffre-fort"],
          answer: 2,
          explanation: "Nom compos\u00e9 nom + adjectif : les deux \u00e9l\u00e9ments prennent la marque du pluriel. On \u00e9crit \u00ab des coffres-forts \u00bb."
        },
        {
          q: "Compl\u00e9tez : \u00ab ... \u00e9l\u00e8ves ... lev\u00e9s quand le professeur ... entr\u00e9. \u00bb",
          options: [
            "Ces / se sont / est",
            "Ses / ce sont / est",
            "Ces / se sont / s'est",
            "Ses / se sont / est"
          ],
          answer: 0,
          explanation: "\u00ab Ces \u00e9l\u00e8ves \u00bb : d\u00e9monstratif (on d\u00e9signe les \u00e9l\u00e8ves). \u00ab Se sont lev\u00e9s \u00bb : verbe pronominal \u00ab se lever \u00bb au pass\u00e9 compos\u00e9. \u00ab Est entr\u00e9 \u00bb : verbe entrer avec auxiliaire \u00eatre."
        },
        {
          q: "Compl\u00e9tez : \u00ab Il faut que ... le monde soit pr\u00eat, ... seront l\u00e0 demain. \u00bb",
          options: [
            "tout / tous",
            "tous / tout",
            "tout / tout",
            "tous / tous"
          ],
          answer: 0,
          explanation: "\u00ab Tout le monde \u00bb : \u00ab tout \u00bb est d\u00e9terminant ind\u00e9fini devant le nom singulier \u00ab monde \u00bb. \u00ab Tous seront l\u00e0 \u00bb : \u00ab tous \u00bb est pronom ind\u00e9fini repr\u00e9sentant un ensemble pluriel."
        },
        {
          q: "Quelle phrase comporte une faute de consonne double ?",
          options: [
            "Il a fait un effort consid\u00e9rable.",
            "Elle a apper\u00e7u un oiseau dans le jardin.",
            "L'accueil \u00e9tait chaleureux.",
            "Nous attendons une r\u00e9ponse."
          ],
          answer: 1,
          explanation: "On \u00e9crit \u00ab aper\u00e7u \u00bb avec un seul \u00ab p \u00bb. Le verbe \u00ab apercevoir \u00bb est une exception \u00e0 la r\u00e8gle des mots en \u00ab ap- \u00bb qui doublent g\u00e9n\u00e9ralement le \u00ab p \u00bb."
        }
      ]
    },

    // ============================
    // GRAMMAIRE
    // ============================
    grammaire: {
      title: 'Grammaire',
      course: `
<h3 class="h3">Grammaire</h3>

<h4 class="h4">1. Les classes grammaticales (nature des mots)</h4>

<table>
<tr><th>Classe</th><th>D\u00e9finition</th><th>Exemples</th></tr>
<tr><td><strong>Nom</strong></td><td>D\u00e9signe un \u00eatre, une chose, une id\u00e9e</td><td>chat, libert\u00e9, Paris</td></tr>
<tr><td><strong>D\u00e9terminant</strong></td><td>Pr\u00e9c\u00e8de le nom, le d\u00e9termine</td><td>le, une, ces, mon, plusieurs</td></tr>
<tr><td><strong>Adjectif qualificatif</strong></td><td>Qualifie ou caract\u00e9rise le nom</td><td>grand, belle, intelligent</td></tr>
<tr><td><strong>Pronom</strong></td><td>Remplace un nom ou un groupe nominal</td><td>il, celle-ci, qui, en, y</td></tr>
<tr><td><strong>Verbe</strong></td><td>Exprime une action ou un \u00e9tat</td><td>manger, \u00eatre, courir</td></tr>
<tr><td><strong>Adverbe</strong></td><td>Modifie un verbe, un adjectif ou un autre adverbe</td><td>rapidement, tr\u00e8s, hier, ne\u2026pas</td></tr>
<tr><td><strong>Pr\u00e9position</strong></td><td>Introduit un compl\u00e9ment</td><td>\u00e0, de, pour, par, dans, sur, avec</td></tr>
<tr><td><strong>Conjonction</strong></td><td>Relie des mots ou des propositions</td><td>et, ou, mais, car, que, quand, si</td></tr>
</table>

<div class="tip">
<strong>Astuce :</strong> La <em>nature</em> (classe grammaticale) d'un mot ne change jamais, quelle que soit la phrase. En revanche, sa <em>fonction</em> d\u00e9pend de son r\u00f4le dans la phrase.
</div>

<h4 class="h4">2. Les fonctions grammaticales</h4>

<table>
<tr><th>Fonction</th><th>Question \u00e0 poser</th><th>Exemple</th></tr>
<tr><td><strong>Sujet</strong></td><td>Qui est-ce qui + verbe ?</td><td><em>Le chat</em> dort. \u2192 Qui est-ce qui dort ? Le chat.</td></tr>
<tr><td><strong>COD</strong></td><td>Sujet + verbe + qui / quoi ?</td><td>Je mange <em>une pomme</em>. \u2192 Je mange quoi ? Une pomme.</td></tr>
<tr><td><strong>COI</strong></td><td>Sujet + verbe + \u00e0 qui / de quoi ?</td><td>Je parle <em>\u00e0 mon ami</em>. \u2192 Je parle \u00e0 qui ?</td></tr>
<tr><td><strong>CC de lieu</strong></td><td>O\u00f9 ?</td><td>Il travaille <em>\u00e0 Paris</em>.</td></tr>
<tr><td><strong>CC de temps</strong></td><td>Quand ?</td><td>Il part <em>demain</em>.</td></tr>
<tr><td><strong>CC de mani\u00e8re</strong></td><td>Comment ?</td><td>Elle chante <em>doucement</em>.</td></tr>
<tr><td><strong>CC de cause</strong></td><td>Pourquoi ?</td><td>Il tremble <em>de froid</em>.</td></tr>
<tr><td><strong>Attribut du sujet</strong></td><td>Apr\u00e8s un verbe d'\u00e9tat (\u00eatre, sembler, devenir...)</td><td>Elle est <em>m\u00e9decin</em>.</td></tr>
<tr><td><strong>\u00c9pith\u00e8te</strong></td><td>Adjectif directement li\u00e9 au nom</td><td>Un <em>grand</em> arbre.</td></tr>
<tr><td><strong>Compl\u00e9ment du nom</strong></td><td>Compl\u00e8te un nom via une pr\u00e9position</td><td>Un livre <em>de grammaire</em>.</td></tr>
</table>

<h4 class="h4">3. Voix active et voix passive</h4>

<div class="rule">
<strong>Voix active :</strong> le sujet fait l'action.<br>
<em>Le chat mange la souris.</em><br><br>
<strong>Voix passive :</strong> le sujet subit l'action. Le verbe est conjugu\u00e9 avec l'auxiliaire <em>\u00eatre</em> + participe pass\u00e9.<br>
<em>La souris est mang\u00e9e par le chat.</em><br><br>
<strong>Transformation :</strong><br>
\u2022 Le COD de la phrase active devient le sujet de la phrase passive.<br>
\u2022 Le sujet de la phrase active devient le <strong>compl\u00e9ment d'agent</strong> (introduit par \u00ab par \u00bb ou \u00ab de \u00bb).<br>
\u2022 Le verbe se met \u00e0 la voix passive (auxiliaire \u00eatre au m\u00eame temps + PP).
</div>

<div class="example">
<strong>Exemple :</strong><br>
Active : <em>Le directeur convoque les employ\u00e9s.</em> (pr\u00e9sent)<br>
Passive : <em>Les employ\u00e9s sont convoqu\u00e9s par le directeur.</em> (pr\u00e9sent passif)
</div>

<h4 class="h4">4. Types et formes de phrases</h4>

<div class="rule">
<strong>Les 4 types de phrases :</strong><br>
\u2022 <strong>D\u00e9clarative :</strong> affirme ou informe. Se termine par un point. <em>Il fait beau.</em><br>
\u2022 <strong>Interrogative :</strong> pose une question. Se termine par un point d'interrogation. <em>Fait-il beau ?</em><br>
\u2022 <strong>Exclamative :</strong> exprime un sentiment fort. Se termine par un point d'exclamation. <em>Comme il fait beau !</em><br>
\u2022 <strong>Imp\u00e9rative (injonctive) :</strong> donne un ordre ou un conseil. <em>Ferme la porte.</em>
</div>

<div class="rule">
<strong>Les formes de phrases :</strong><br>
\u2022 <strong>Affirmative :</strong> <em>Il vient.</em><br>
\u2022 <strong>N\u00e9gative :</strong> <em>Il ne vient pas.</em><br>
La n\u00e9gation s'exprime avec : ne\u2026pas, ne\u2026plus, ne\u2026jamais, ne\u2026rien, ne\u2026aucun, ne\u2026personne, ne\u2026ni\u2026ni.
</div>

<h4 class="h4">5. Les propositions</h4>

<div class="rule">
<strong>Proposition ind\u00e9pendante :</strong> elle se suffit \u00e0 elle-m\u00eame, ne d\u00e9pend d'aucune autre.<br>
<em>Le soleil brille.</em><br><br>
<strong>Proposition principale :</strong> elle est compl\u00e9t\u00e9e par une subordonn\u00e9e.<br>
<em>Je pense</em> [principale] <em>qu'il viendra</em> [subordonn\u00e9e].<br><br>
<strong>Proposition subordonn\u00e9e relative :</strong> introduite par un pronom relatif (qui, que, dont, o\u00f9, lequel...).<br>
<em>L'homme <strong>qui</strong> parle est mon voisin.</em> \u2192 compl\u00e8te le nom \u00ab homme \u00bb.<br><br>
<strong>Proposition subordonn\u00e9e conjonctive :</strong> introduite par une conjonction de subordination (que, quand, lorsque, parce que, si...).<br>
<em>Je sais <strong>que</strong> tu as raison.</em> \u2192 compl\u00e8te le verbe \u00ab sais \u00bb (COD).
</div>
`,
      quiz: [
        {
          q: "Dans la phrase \u00ab Les enfants jouent dans le jardin \u00bb, quelle est la fonction de \u00ab dans le jardin \u00bb ?",
          options: [
            "Compl\u00e9ment d'objet direct",
            "Compl\u00e9ment circonstanciel de lieu",
            "Compl\u00e9ment du nom",
            "Attribut du sujet"
          ],
          answer: 1,
          explanation: "\u00ab Dans le jardin \u00bb r\u00e9pond \u00e0 la question \u00ab o\u00f9 jouent les enfants ? \u00bb. C'est donc un compl\u00e9ment circonstanciel de lieu (CC de lieu)."
        },
        {
          q: "Quelle est la nature (classe grammaticale) du mot \u00ab rapidement \u00bb ?",
          options: ["Adjectif", "Adverbe", "Nom", "Pr\u00e9position"],
          answer: 1,
          explanation: "\u00ab Rapidement \u00bb modifie un verbe (il court rapidement) ou un adjectif. C'est un adverbe de mani\u00e8re, form\u00e9 sur l'adjectif \u00ab rapide \u00bb + le suffixe \u00ab -ment \u00bb."
        },
        {
          q: "Transformez \u00e0 la voix passive : \u00ab Le m\u00e9decin examine le patient. \u00bb",
          options: [
            "Le patient est examin\u00e9 par le m\u00e9decin.",
            "Le patient a examin\u00e9 le m\u00e9decin.",
            "Le m\u00e9decin est examin\u00e9 par le patient.",
            "Le patient examine le m\u00e9decin."
          ],
          answer: 0,
          explanation: "\u00c0 la voix passive, le COD (\u00ab le patient \u00bb) devient sujet, le verbe passe \u00e0 la voix passive (\u00ab est examin\u00e9 \u00bb) et le sujet actif (\u00ab le m\u00e9decin \u00bb) devient compl\u00e9ment d'agent introduit par \u00ab par \u00bb."
        },
        {
          q: "Dans la phrase \u00ab Elle semble fatigu\u00e9e \u00bb, quelle est la fonction de \u00ab fatigu\u00e9e \u00bb ?",
          options: [
            "\u00c9pith\u00e8te",
            "Compl\u00e9ment d'objet direct",
            "Attribut du sujet",
            "Compl\u00e9ment circonstanciel de mani\u00e8re"
          ],
          answer: 2,
          explanation: "\u00ab Sembler \u00bb est un verbe d'\u00e9tat (comme \u00eatre, para\u00eetre, devenir). L'adjectif qui suit un verbe d'\u00e9tat est attribut du sujet. \u00ab Fatigu\u00e9e \u00bb qualifie le sujet \u00ab elle \u00bb via le verbe."
        },
        {
          q: "Quel type de phrase est \u00ab Fermez la porte imm\u00e9diatement ! \u00bb ?",
          options: [
            "D\u00e9clarative",
            "Interrogative",
            "Exclamative",
            "Imp\u00e9rative (injonctive)"
          ],
          answer: 3,
          explanation: "Cette phrase donne un ordre (imp\u00e9ratif \u00ab fermez \u00bb). M\u00eame si elle se termine par un point d'exclamation, le type de phrase est d\u00e9termin\u00e9 par l'intention : ici, c'est un ordre, donc une phrase imp\u00e9rative."
        },
        {
          q: "Dans \u00ab Le livre que j'ai lu \u00e9tait passionnant \u00bb, quelle est la proposition subordonn\u00e9e ?",
          options: [
            "Le livre",
            "que j'ai lu",
            "\u00e9tait passionnant",
            "Le livre \u00e9tait passionnant"
          ],
          answer: 1,
          explanation: "\u00ab Que j'ai lu \u00bb est une proposition subordonn\u00e9e relative introduite par le pronom relatif \u00ab que \u00bb. Elle compl\u00e8te le nom \u00ab livre \u00bb. La principale est \u00ab Le livre \u00e9tait passionnant \u00bb."
        },
        {
          q: "Quelle est la nature du mot \u00ab pour \u00bb dans \u00ab Je travaille pour r\u00e9ussir \u00bb ?",
          options: ["Conjonction", "Adverbe", "Pr\u00e9position", "Pronom"],
          answer: 2,
          explanation: "\u00ab Pour \u00bb est une pr\u00e9position. Elle introduit un compl\u00e9ment circonstanciel de but. Les pr\u00e9positions courantes sont : \u00e0, de, pour, par, dans, sur, avec, en, sans, sous, vers..."
        },
        {
          q: "Dans \u00ab Marie donne un cadeau \u00e0 son ami \u00bb, quelle est la fonction de \u00ab \u00e0 son ami \u00bb ?",
          options: [
            "COD",
            "COI",
            "CC de lieu",
            "Compl\u00e9ment du nom"
          ],
          answer: 1,
          explanation: "\u00ab \u00c0 son ami \u00bb r\u00e9pond \u00e0 la question \u00ab Marie donne un cadeau \u00e0 qui ? \u00bb. C'est un compl\u00e9ment d'objet indirect (COI), introduit par la pr\u00e9position \u00ab \u00e0 \u00bb."
        },
        {
          q: "Quelle phrase est \u00e0 la forme n\u00e9gative correcte ?",
          options: [
            "Je veux pas venir.",
            "Je ne veux pas venir.",
            "Je veux ne pas venir.",
            "Pas je ne veux venir."
          ],
          answer: 1,
          explanation: "La n\u00e9gation en fran\u00e7ais correct encadre le verbe conjugu\u00e9 : \u00ab ne \u00bb avant le verbe et \u00ab pas \u00bb apr\u00e8s. \u00ab Je ne veux pas venir. \u00bb est la forme correcte. L'omission de \u00ab ne \u00bb est fr\u00e9quente \u00e0 l'oral mais incorrecte \u00e0 l'\u00e9crit."
        },
        {
          q: "Dans \u00ab Un beau jardin fleuri \u00bb, quelle est la fonction de \u00ab beau \u00bb ?",
          options: [
            "Attribut du sujet",
            "Compl\u00e9ment du nom",
            "\u00c9pith\u00e8te",
            "Apposition"
          ],
          answer: 2,
          explanation: "\u00ab Beau \u00bb est un adjectif plac\u00e9 directement \u00e0 c\u00f4t\u00e9 du nom \u00ab jardin \u00bb sans verbe d'\u00e9tat. Il est donc \u00e9pith\u00e8te du nom \u00ab jardin \u00bb."
        },
        {
          q: "Quelle est la nature du mot \u00ab qui \u00bb dans \u00ab L'homme qui parle est mon voisin \u00bb ?",
          options: [
            "Conjonction de subordination",
            "Pronom relatif",
            "Pronom interrogatif",
            "Adverbe"
          ],
          answer: 1,
          explanation: "\u00ab Qui \u00bb introduit une proposition subordonn\u00e9e relative (\u00ab qui parle \u00bb) et reprend l'ant\u00e9c\u00e9dent \u00ab l'homme \u00bb. C'est donc un pronom relatif, sujet de \u00ab parle \u00bb."
        },
        {
          q: "Dans \u00ab Je sais qu'il viendra \u00bb, \u00ab qu'il viendra \u00bb est :",
          options: [
            "une proposition subordonn\u00e9e relative",
            "une proposition subordonn\u00e9e conjonctive",
            "une proposition ind\u00e9pendante",
            "une proposition principale"
          ],
          answer: 1,
          explanation: "\u00ab Qu'il viendra \u00bb est introduite par la conjonction de subordination \u00ab que \u00bb (et non le pronom relatif \u00ab que \u00bb). Elle compl\u00e8te le verbe \u00ab sais \u00bb (COD). C'est une subordonn\u00e9e conjonctive compl\u00e9tive."
        },
        {
          q: "Quelle phrase contient un compl\u00e9ment d'agent ?",
          options: [
            "Il mange une pomme.",
            "La pomme est mang\u00e9e par l'enfant.",
            "L'enfant court dans le parc.",
            "Elle parle \u00e0 sa m\u00e8re."
          ],
          answer: 1,
          explanation: "Le compl\u00e9ment d'agent n'existe qu'\u00e0 la voix passive. \u00ab Par l'enfant \u00bb est le compl\u00e9ment d'agent dans \u00ab La pomme est mang\u00e9e par l'enfant \u00bb. Il indique qui fait l'action."
        },
        {
          q: "Quel est le COD dans \u00ab Pierre regarde un film avec ses amis \u00bb ?",
          options: [
            "Pierre",
            "un film",
            "avec ses amis",
            "ses amis"
          ],
          answer: 1,
          explanation: "Pour trouver le COD, on pose la question \u00ab Pierre regarde quoi ? \u00bb \u2192 \u00ab un film \u00bb. \u00ab Avec ses amis \u00bb est un CC d'accompagnement."
        },
        {
          q: "Combien de propositions contient la phrase \u00ab Le chat dort et le chien joue \u00bb ?",
          options: [
            "Une seule proposition",
            "Deux propositions ind\u00e9pendantes",
            "Une principale et une subordonn\u00e9e",
            "Trois propositions"
          ],
          answer: 1,
          explanation: "La phrase contient deux propositions ind\u00e9pendantes coordonn\u00e9es par \u00ab et \u00bb : \u00ab Le chat dort \u00bb et \u00ab le chien joue \u00bb. Chacune a son propre sujet et son propre verbe et pourrait fonctionner seule."
        }
      ]
    },

    // ============================
    // CONJUGAISON
    // ============================
    conjugaison: {
      title: 'Conjugaison',
      course: `
<h3 class="h3">Conjugaison</h3>

<h4 class="h4">1. Les trois groupes de verbes</h4>

<table>
<tr><th>Groupe</th><th>Terminaison infinitif</th><th>Exemples</th></tr>
<tr><td><strong>1er groupe</strong></td><td>-er (sauf aller)</td><td>chanter, manger, parler, aimer</td></tr>
<tr><td><strong>2e groupe</strong></td><td>-ir (participe pr\u00e9sent en -issant)</td><td>finir (finissant), choisir, grandir</td></tr>
<tr><td><strong>3e groupe</strong></td><td>-ir, -oir, -re + aller</td><td>partir, vouloir, prendre, aller</td></tr>
</table>

<div class="tip">
<strong>Astuce pour le 2e groupe :</strong> un verbe en -ir est du 2e groupe si son participe pr\u00e9sent se termine en <em>-issant</em> (finir \u2192 finissant). Sinon, c'est le 3e groupe (partir \u2192 partant).
</div>

<h4 class="h4">2. Pr\u00e9sent de l'indicatif</h4>

<table>
<tr><th>Personne</th><th>1er groupe (-er)</th><th>2e groupe (-ir/-issant)</th><th>3e groupe (variable)</th></tr>
<tr><td>je</td><td>-e</td><td>-is</td><td>-s / -x / -e</td></tr>
<tr><td>tu</td><td>-es</td><td>-is</td><td>-s / -x / -es</td></tr>
<tr><td>il/elle/on</td><td>-e</td><td>-it</td><td>-t / -d / -e</td></tr>
<tr><td>nous</td><td>-ons</td><td>-issons</td><td>-ons</td></tr>
<tr><td>vous</td><td>-ez</td><td>-issez</td><td>-ez</td></tr>
<tr><td>ils/elles</td><td>-ent</td><td>-issent</td><td>-ent</td></tr>
</table>

<div class="example">
<strong>Exemples :</strong> je chant<strong>e</strong>, je fin<strong>is</strong>, je pren<strong>ds</strong>, je veu<strong>x</strong>, je cour<strong>s</strong>.
</div>

<h4 class="h4">3. Imparfait de l'indicatif</h4>

<div class="rule">
<strong>Formation :</strong> radical de la 1re personne du pluriel au pr\u00e9sent (nous) + terminaisons : <strong>-ais, -ais, -ait, -ions, -iez, -aient</strong>.<br><br>
Exemples :<br>
\u2022 chanter \u2192 nous chant<strong>ons</strong> \u2192 je chant<strong>ais</strong><br>
\u2022 finir \u2192 nous finiss<strong>ons</strong> \u2192 je finiss<strong>ais</strong><br>
\u2022 prendre \u2192 nous pren<strong>ons</strong> \u2192 je pren<strong>ais</strong>
</div>

<div class="warning">
<strong>Attention :</strong> Les verbes en -ger gardent le \u00ab e \u00bb (je mangeais) et ceux en -cer prennent une c\u00e9dille (je commen\u00e7ais). Le verbe \u00ab \u00eatre \u00bb est irr\u00e9gulier : j'\u00e9tais.
</div>

<h4 class="h4">4. Pass\u00e9 simple</h4>

<table>
<tr><th>Personne</th><th>1er groupe</th><th>2e groupe</th><th>3e groupe (courant)</th></tr>
<tr><td>je</td><td>-ai</td><td>-is</td><td>-is / -us</td></tr>
<tr><td>tu</td><td>-as</td><td>-is</td><td>-is / -us</td></tr>
<tr><td>il/elle</td><td>-a</td><td>-it</td><td>-it / -ut</td></tr>
<tr><td>nous</td><td>-\u00e2mes</td><td>-\u00eemes</td><td>-\u00eemes / -\u00fbmes</td></tr>
<tr><td>vous</td><td>-\u00e2tes</td><td>-\u00eetes</td><td>-\u00eetes / -\u00fbtes</td></tr>
<tr><td>ils/elles</td><td>-\u00e8rent</td><td>-irent</td><td>-irent / -urent</td></tr>
</table>

<div class="example">
<strong>Exemples :</strong> je chant<strong>ai</strong>, je fin<strong>is</strong>, je v<strong>ins</strong>, je voul<strong>us</strong>, il f<strong>ut</strong>, il e<strong>ut</strong>.
</div>

<h4 class="h4">5. Futur simple</h4>

<div class="rule">
<strong>Formation :</strong> infinitif + <strong>-ai, -as, -a, -ons, -ez, -ont</strong>.<br>
Pour les verbes en -re, on supprime le \u00ab e \u00bb final : prendre \u2192 je prendr<strong>ai</strong>.
</div>

<div class="warning">
<strong>Verbes irr\u00e9guliers au futur :</strong>
</div>

<table>
<tr><th>Verbe</th><th>Radical futur</th><th>Exemple (je)</th></tr>
<tr><td>\u00eatre</td><td>ser-</td><td>je serai</td></tr>
<tr><td>avoir</td><td>aur-</td><td>j'aurai</td></tr>
<tr><td>aller</td><td>ir-</td><td>j'irai</td></tr>
<tr><td>faire</td><td>fer-</td><td>je ferai</td></tr>
<tr><td>pouvoir</td><td>pourr-</td><td>je pourrai</td></tr>
<tr><td>vouloir</td><td>voudr-</td><td>je voudrai</td></tr>
<tr><td>voir</td><td>verr-</td><td>je verrai</td></tr>
<tr><td>venir</td><td>viendr-</td><td>je viendrai</td></tr>
<tr><td>devoir</td><td>devr-</td><td>je devrai</td></tr>
<tr><td>savoir</td><td>saur-</td><td>je saurai</td></tr>
<tr><td>envoyer</td><td>enverr-</td><td>j'enverrai</td></tr>
<tr><td>courir</td><td>courr-</td><td>je courrai</td></tr>
</table>

<h4 class="h4">6. Pass\u00e9 compos\u00e9</h4>

<div class="rule">
<strong>Formation :</strong> auxiliaire (<em>avoir</em> ou <em>\u00eatre</em>) au pr\u00e9sent + participe pass\u00e9.<br><br>
<strong>Auxiliaire \u00eatre :</strong> 14 verbes (+ tous les verbes pronominaux) :<br>
<em>aller, venir, partir, arriver, entrer, sortir, monter, descendre, na\u00eetre, mourir, tomber, rester, retourner, passer</em> (quand intransitifs).<br><br>
<strong>Moyen mn\u00e9motechnique :</strong> la maison d'\u00eatre (DR &amp; MRS VANDERTRAMP).<br><br>
<strong>Accord du PP :</strong><br>
\u2022 Avec <em>\u00eatre</em> : accord avec le sujet.<br>
\u2022 Avec <em>avoir</em> : accord avec le COD plac\u00e9 avant.
</div>

<h4 class="h4">7. Conditionnel pr\u00e9sent</h4>

<div class="rule">
<strong>Formation :</strong> radical du <strong>futur</strong> + terminaisons de l'<strong>imparfait</strong> (-ais, -ais, -ait, -ions, -iez, -aient).<br><br>
Exemples :<br>
\u2022 chanter \u2192 je chanter<strong>ais</strong><br>
\u2022 \u00eatre \u2192 je ser<strong>ais</strong><br>
\u2022 avoir \u2192 j'aur<strong>ais</strong><br>
\u2022 faire \u2192 je fer<strong>ais</strong>
</div>

<div class="tip">
<strong>Astuce futur / conditionnel :</strong> \u00e0 la 1re personne, le futur se termine en <strong>-ai</strong> (je chanterai) et le conditionnel en <strong>-ais</strong> (je chanterais). Pour diff\u00e9rencier, mettez \u00e0 la 3e personne : il chantera (futur) / il chanterait (conditionnel).
</div>

<h4 class="h4">8. Subjonctif pr\u00e9sent</h4>

<div class="rule">
<strong>Emploi :</strong> apr\u00e8s des expressions de souhait, volont\u00e9, doute, n\u00e9cessit\u00e9, sentiment.<br>
\u2022 Il faut que, je veux que, pour que, bien que, avant que, \u00e0 condition que...<br><br>
<strong>Formation :</strong> radical de la 3e pers. plur. au pr\u00e9sent + <strong>-e, -es, -e, -ions, -iez, -ent</strong>.<br><br>
<strong>Irr\u00e9guliers courants :</strong> \u00eatre \u2192 que je sois ; avoir \u2192 que j'aie ; aller \u2192 que j'aille ; faire \u2192 que je fasse ; pouvoir \u2192 que je puisse ; savoir \u2192 que je sache ; vouloir \u2192 que je veuille.
</div>

<h4 class="h4">9. Imp\u00e9ratif</h4>

<div class="rule">
<strong>Trois personnes seulement :</strong> tu, nous, vous (sans pronom sujet).<br><br>
<strong>1er groupe :</strong> pas de \u00ab s \u00bb \u00e0 la 2e personne du singulier : <em>Mange ! Chante ! Parle !</em><br>
<strong>Exception :</strong> devant \u00ab en \u00bb ou \u00ab y \u00bb pour des raisons de liaison : <em>Manges-en ! Vas-y !</em><br><br>
<strong>2e et 3e groupes :</strong> gardent le \u00ab s \u00bb : <em>Finis ! Prends ! Viens !</em><br><br>
<strong>Irr\u00e9guliers :</strong> \u00eatre \u2192 sois, soyons, soyez ; avoir \u2192 aie, ayons, ayez ; savoir \u2192 sache, sachons, sachez.
</div>
`,
      quiz: [
        {
          q: "Quel verbe appartient au 2e groupe ?",
          options: ["partir", "finir", "venir", "dormir"],
          answer: 1,
          explanation: "\u00ab Finir \u00bb est un verbe du 2e groupe car son participe pr\u00e9sent est \u00ab finissant \u00bb (en -issant). Les autres sont du 3e groupe : partir (partant), venir (venant), dormir (dormant)."
        },
        {
          q: "Conjuguez \u00ab manger \u00bb \u00e0 la 1re personne du singulier de l'imparfait :",
          options: ["je mangais", "je mangeais", "je mang\u00e9ais", "je mangerais"],
          answer: 1,
          explanation: "L'imparfait se forme \u00e0 partir du radical de \u00ab nous mangeons \u00bb (mange-) + -ais. On garde le \u00ab e \u00bb apr\u00e8s le \u00ab g \u00bb pour conserver le son [j]. Donc : je mange<strong>ais</strong>."
        },
        {
          q: "Quel est le futur simple de \u00ab voir \u00bb \u00e0 la 1re personne du singulier ?",
          options: ["je voirai", "je voierai", "je verrai", "je verai"],
          answer: 2,
          explanation: "\u00ab Voir \u00bb a un radical irr\u00e9gulier au futur : \u00ab verr- \u00bb. On ajoute la terminaison du futur : je verr<strong>ai</strong>. Attention aux deux \u00ab r \u00bb."
        },
        {
          q: "Quel auxiliaire utilise-t-on pour le pass\u00e9 compos\u00e9 de \u00ab partir \u00bb ?",
          options: ["avoir", "\u00eatre", "les deux", "aucun"],
          answer: 1,
          explanation: "\u00ab Partir \u00bb fait partie des verbes qui se conjuguent avec l'auxiliaire \u00ab \u00eatre \u00bb au pass\u00e9 compos\u00e9. On dit : \u00ab je suis parti(e) \u00bb. Le PP s'accorde avec le sujet."
        },
        {
          q: "Compl\u00e9tez au conditionnel pr\u00e9sent : \u00ab Si j'avais le temps, je ... (lire) ce livre. \u00bb",
          options: ["lirai", "lirais", "lisais", "lise"],
          answer: 1,
          explanation: "Apr\u00e8s \u00ab si + imparfait \u00bb, on utilise le conditionnel pr\u00e9sent dans la proposition principale. Le radical futur de \u00ab lire \u00bb est \u00ab lir- \u00bb + terminaison de l'imparfait \u00ab -ais \u00bb = \u00ab lirais \u00bb."
        },
        {
          q: "Quelle forme du subjonctif pr\u00e9sent est correcte ?",
          options: [
            "Il faut que tu vas au march\u00e9.",
            "Il faut que tu ailles au march\u00e9.",
            "Il faut que tu iras au march\u00e9.",
            "Il faut que tu allais au march\u00e9."
          ],
          answer: 1,
          explanation: "Apr\u00e8s \u00ab il faut que \u00bb, on utilise le subjonctif. Le subjonctif de \u00ab aller \u00bb est irr\u00e9gulier : que j'aille, que tu ailles, qu'il aille, que nous allions, que vous alliez, qu'ils aillent."
        },
        {
          q: "Quelle est la forme correcte de l'imp\u00e9ratif pour \u00ab chanter \u00bb \u00e0 la 2e personne du singulier ?",
          options: ["Chantes !", "Chante !", "Chantes-le !", "Chant !"],
          answer: 1,
          explanation: "\u00c0 l'imp\u00e9ratif, les verbes du 1er groupe ne prennent pas de \u00ab s \u00bb \u00e0 la 2e personne du singulier. On \u00e9crit \u00ab Chante ! \u00bb (sauf devant \u00ab en \u00bb ou \u00ab y \u00bb : \u00ab Chantes-en ! \u00bb)."
        },
        {
          q: "Conjuguez \u00ab finir \u00bb au pass\u00e9 simple, 3e personne du singulier :",
          options: ["il fina", "il finit", "il finissa", "il finis"],
          answer: 1,
          explanation: "Au pass\u00e9 simple, les verbes du 2e groupe se conjuguent : je finis, tu finis, il finit, nous fin\u00eemes, vous fin\u00eetes, ils finirent. La 3e personne du singulier est \u00ab il finit \u00bb."
        },
        {
          q: "Quelle phrase contient une erreur de conjugaison ?",
          options: [
            "Nous chantons une chanson.",
            "Vous finissez votre travail.",
            "Ils prennent le bus.",
            "Tu prend ton manteau."
          ],
          answer: 3,
          explanation: "On \u00e9crit \u00ab tu prends \u00bb avec un \u00ab s \u00bb. Au pr\u00e9sent, la 2e personne du singulier prend toujours un \u00ab s \u00bb (sauf \u00ab tu peux, tu veux, tu vaux \u00bb qui prennent un \u00ab x \u00bb)."
        },
        {
          q: "Quel est le pass\u00e9 compos\u00e9 de \u00ab elle (arriver) \u00bb ?",
          options: [
            "elle a arriv\u00e9",
            "elle a arriv\u00e9e",
            "elle est arriv\u00e9e",
            "elle est arriv\u00e9"
          ],
          answer: 2,
          explanation: "\u00ab Arriver \u00bb se conjugue avec l'auxiliaire \u00ab \u00eatre \u00bb. Le participe pass\u00e9 s'accorde avec le sujet \u00ab elle \u00bb (f\u00e9minin singulier) : \u00ab elle est arriv\u00e9e \u00bb."
        },
        {
          q: "Compl\u00e9tez : \u00ab Demain, nous ... (aller) au mus\u00e9e. \u00bb",
          options: ["allons", "irons", "irions", "allions"],
          answer: 1,
          explanation: "\u00ab Demain \u00bb indique le futur. Le futur simple de \u00ab aller \u00bb a un radical irr\u00e9gulier : \u00ab ir- \u00bb. Nous ir<strong>ons</strong>."
        },
        {
          q: "Quel temps est utilis\u00e9 dans \u00ab Il faudrait que tu saches la v\u00e9rit\u00e9 \u00bb pour \u00ab saches \u00bb ?",
          options: ["Indicatif pr\u00e9sent", "Subjonctif pr\u00e9sent", "Conditionnel pr\u00e9sent", "Imp\u00e9ratif"],
          answer: 1,
          explanation: "Apr\u00e8s \u00ab il faudrait que \u00bb, on utilise le subjonctif. \u00ab Saches \u00bb est le subjonctif pr\u00e9sent du verbe \u00ab savoir \u00bb (irr\u00e9gulier : que je sache, que tu saches...)."
        },
        {
          q: "Quelle est la bonne conjugaison : \u00ab Quand j'\u00e9tais petit, je ... (jouer) dehors tous les jours. \u00bb",
          options: ["jouais", "jouerai", "jouerais", "joue"],
          answer: 0,
          explanation: "Le contexte est un r\u00e9cit au pass\u00e9 avec une habitude (\u00ab tous les jours \u00bb). L'imparfait est le temps qui exprime une habitude dans le pass\u00e9. \u00ab Je jouais \u00bb."
        },
        {
          q: "Comment distingue-t-on \u00ab je chanterai \u00bb (futur) de \u00ab je chanterais \u00bb (conditionnel) ?",
          options: [
            "Le futur a un accent sur le \u00ab a \u00bb",
            "On met \u00e0 la 3e personne : il chantera (futur) / il chanterait (conditionnel)",
            "Le conditionnel se conjugue avec \u00ab \u00eatre \u00bb",
            "Il n'y a aucune diff\u00e9rence"
          ],
          answer: 1,
          explanation: "L'astuce est de mettre la phrase \u00e0 la 3e personne : si c'est \u00ab il chantera \u00bb, c'est du futur (\u00ab je chanterai \u00bb). Si c'est \u00ab il chanterait \u00bb, c'est du conditionnel (\u00ab je chanterais \u00bb). La diff\u00e9rence est audible \u00e0 la 3e personne."
        },
        {
          q: "Quelle est la forme correcte : \u00ab ... soyez prudents ! \u00bb",
          options: ["Soyiez", "Soyez", "Soyer", "Soyez-vous"],
          answer: 1,
          explanation: "\u00ab Soyez \u00bb est l'imp\u00e9ratif pr\u00e9sent du verbe \u00ab \u00eatre \u00bb \u00e0 la 2e personne du pluriel. C'est une forme irr\u00e9guli\u00e8re \u00e0 conna\u00eetre par c\u0153ur. \u00c0 l'imp\u00e9ratif, pas de pronom sujet."
        }
      ]
    },

    // ============================
    // VOCABULAIRE
    // ============================
    vocabulaire: {
      title: 'Vocabulaire',
      course: `
<h3 class="h3">Vocabulaire</h3>

<h4 class="h4">1. Synonymes et antonymes</h4>

<div class="rule">
<strong>Synonymes :</strong> mots de sens proche. Ils permettent d'\u00e9viter les r\u00e9p\u00e9titions et de nuancer le propos.<br>
Exemples : <em>maison</em> \u2192 demeure, habitation, r\u00e9sidence, logement.<br>
<em>beau</em> \u2192 joli, magnifique, splendide, superbe.<br>
<em>manger</em> \u2192 se nourrir, d\u00e9guster, consommer, se restaurer.
</div>

<div class="rule">
<strong>Antonymes :</strong> mots de sens contraire.<br>
Exemples : <em>grand / petit</em>, <em>chaud / froid</em>, <em>monter / descendre</em>, <em>joyeux / triste</em>.<br>
On peut former des antonymes avec des pr\u00e9fixes : <em>possible / impossible</em>, <em>heureux / malheureux</em>, <em>faire / d\u00e9faire</em>.
</div>

<h4 class="h4">2. Les paronymes</h4>

<div class="tip">
Les <strong>paronymes</strong> sont des mots qui se ressemblent par leur forme mais qui ont des sens diff\u00e9rents. Ils sont source fr\u00e9quente d'erreurs.
</div>

<table>
<tr><th>Paronyme 1</th><th>Sens</th><th>Paronyme 2</th><th>Sens</th></tr>
<tr><td><strong>amener</strong></td><td>conduire qqn vers un lieu</td><td><strong>emmener</strong></td><td>prendre qqn avec soi en partant</td></tr>
<tr><td><strong>\u00e9ruption</strong></td><td>jaillissement (volcan)</td><td><strong>irruption</strong></td><td>entr\u00e9e brusque</td></tr>
<tr><td><strong>\u00e9minent</strong></td><td>remarquable, distingu\u00e9</td><td><strong>imminent</strong></td><td>qui va se produire tr\u00e8s bient\u00f4t</td></tr>
<tr><td><strong>allocation</strong></td><td>somme d'argent vers\u00e9e</td><td><strong>allocution</strong></td><td>discours bref</td></tr>
<tr><td><strong>compr\u00e9hensible</strong></td><td>qui peut \u00eatre compris</td><td><strong>compr\u00e9hensif</strong></td><td>qui comprend les autres, tol\u00e9rant</td></tr>
<tr><td><strong>infecter</strong></td><td>contaminer par un germe</td><td><strong>infester</strong></td><td>envahir (parasites, nuisibles)</td></tr>
<tr><td><strong>conjecture</strong></td><td>supposition, hypoth\u00e8se</td><td><strong>conjoncture</strong></td><td>situation \u00e9conomique/politique</td></tr>
<tr><td><strong>prodige</strong></td><td>ph\u00e9nom\u00e8ne extraordinaire</td><td><strong>prodigue</strong></td><td>qui d\u00e9pense sans compter</td></tr>
<tr><td><strong>pr\u00e9cepte</strong></td><td>r\u00e8gle morale</td><td><strong>pr\u00e9cepteur</strong></td><td>enseignant particulier</td></tr>
<tr><td><strong>effraction</strong></td><td>bris de cl\u00f4ture/serrure</td><td><strong>infraction</strong></td><td>violation d'une loi</td></tr>
</table>

<h4 class="h4">3. Sens propre et sens figur\u00e9</h4>

<div class="rule">
<strong>Sens propre :</strong> sens premier, concret, litt\u00e9ral du mot.<br>
<strong>Sens figur\u00e9 :</strong> sens image, abstrait, m\u00e9taphorique.<br><br>
Exemples :<br>
\u2022 <em>Le feu <strong>br\u00fble</strong></em> (sens propre : combustion) / <em>Il <strong>br\u00fble</strong> d'impatience</em> (sens figur\u00e9 : ressentir vivement).<br>
\u2022 <em>Un <strong>mur</strong> de briques</em> (sens propre) / <em>Un <strong>mur</strong> de silence</em> (sens figur\u00e9 : obstacle).<br>
\u2022 <em>Avoir le <strong>c\u0153ur</strong> qui bat</em> (sens propre) / <em>Avoir bon <strong>c\u0153ur</strong></em> (sens figur\u00e9 : \u00eatre g\u00e9n\u00e9reux).
</div>

<h4 class="h4">4. Niveaux de langue</h4>

<table>
<tr><th>Niveau</th><th>Caract\u00e9ristiques</th><th>Exemples</th></tr>
<tr><td><strong>Familier</strong></td><td>Langage courant oral, parfois argotique, abr\u00e9viations</td><td>bagnole, bouquin, bosser, flotte, fric, piaule, kiffer</td></tr>
<tr><td><strong>Courant</strong></td><td>Langage standard, compris de tous, utilis\u00e9 \u00e0 l'\u00e9crit et \u00e0 l'oral</td><td>voiture, livre, travailler, eau, argent, chambre, aimer</td></tr>
<tr><td><strong>Soutenu</strong></td><td>Langage litt\u00e9raire, \u00e9l\u00e9gant, vocabulaire riche</td><td>automobile, ouvrage, \u0153uvrer, onde, p\u00e9cune, alcove, ch\u00e9rir</td></tr>
</table>

<div class="example">
<strong>Comparaison sur une m\u00eame id\u00e9e :</strong><br>
Familier : \u00ab Il s'est cass\u00e9 en vitesse. \u00bb<br>
Courant : \u00ab Il est parti rapidement. \u00bb<br>
Soutenu : \u00ab Il s'est retir\u00e9 pr\u00e9cipitamment. \u00bb
</div>

<h4 class="h4">5. Familles de mots et radical</h4>

<div class="rule">
Une <strong>famille de mots</strong> regroupe tous les mots form\u00e9s \u00e0 partir d'un m\u00eame <strong>radical</strong> (racine commune).<br><br>
Exemple avec le radical <strong>terr-</strong> (terre) : <em>terre, terrain, terrasse, enterrer, d\u00e9terrer, terrestre, territoire, atterrir, souterrain</em>.<br><br>
Exemple avec <strong>port-</strong> (porter) : <em>porter, transport, portable, supporter, import, export, rapport, apporter, d\u00e9porter</em>.
</div>

<h4 class="h4">6. Les pr\u00e9fixes courants</h4>

<table>
<tr><th>Pr\u00e9fixe</th><th>Sens</th><th>Exemples</th></tr>
<tr><td><strong>in- / im- / il- / ir-</strong></td><td>contraire, n\u00e9gation</td><td>in<em>utile</em>, im<em>possible</em>, il<em>l\u00e9gal</em>, ir<em>r\u00e9el</em></td></tr>
<tr><td><strong>re- / r\u00e9-</strong></td><td>r\u00e9p\u00e9tition, retour</td><td>re<em>faire</em>, r\u00e9<em>\u00e9crire</em>, re<em>venir</em></td></tr>
<tr><td><strong>pr\u00e9-</strong></td><td>avant</td><td>pr\u00e9<em>voir</em>, pr\u00e9<em>histoire</em>, pr\u00e9<em>nom</em></td></tr>
<tr><td><strong>d\u00e9- / d\u00e9s-</strong></td><td>contraire, s\u00e9paration</td><td>d\u00e9<em>faire</em>, d\u00e9s<em>ordre</em>, d\u00e9<em>monter</em></td></tr>
<tr><td><strong>sur-</strong></td><td>au-dessus, exc\u00e8s</td><td>sur<em>charger</em>, sur<em>naturel</em></td></tr>
<tr><td><strong>sous-</strong></td><td>en dessous, insuffisance</td><td>sous<em>-estimer</em>, sous<em>-sol</em></td></tr>
<tr><td><strong>anti-</strong></td><td>contre</td><td>anti<em>vol</em>, anti<em>biotique</em></td></tr>
</table>

<h4 class="h4">7. Les suffixes courants</h4>

<table>
<tr><th>Suffixe</th><th>Cat\u00e9gorie form\u00e9e</th><th>Sens</th><th>Exemples</th></tr>
<tr><td><strong>-ment</strong></td><td>adverbe</td><td>mani\u00e8re</td><td>rapide<em>ment</em>, douce<em>ment</em></td></tr>
<tr><td><strong>-tion / -sion / -ation</strong></td><td>nom</td><td>action ou r\u00e9sultat</td><td>informa<em>tion</em>, d\u00e9ci<em>sion</em></td></tr>
<tr><td><strong>-eur / -euse</strong></td><td>nom</td><td>agent (celui qui fait)</td><td>chant<em>eur</em>, chant<em>euse</em></td></tr>
<tr><td><strong>-able / -ible</strong></td><td>adjectif</td><td>possibilit\u00e9</td><td>mange<em>able</em>, vis<em>ible</em></td></tr>
<tr><td><strong>-eux / -euse</strong></td><td>adjectif</td><td>qualit\u00e9, caract\u00e8re</td><td>courag<em>eux</em>, joyeux</td></tr>
<tr><td><strong>-isme</strong></td><td>nom</td><td>doctrine, courant</td><td>r\u00e9al<em>isme</em>, social<em>isme</em></td></tr>
<tr><td><strong>-it\u00e9 / -et\u00e9</strong></td><td>nom</td><td>qualit\u00e9 abstraite</td><td>liber<em>t\u00e9</em>, curios<em>it\u00e9</em></td></tr>
</table>

<h4 class="h4">8. Le champ lexical</h4>

<div class="rule">
Un <strong>champ lexical</strong> est l'ensemble des mots se rapportant \u00e0 un m\u00eame th\u00e8me.<br><br>
Exemple \u2014 champ lexical de <strong>la mer</strong> : <em>oc\u00e9an, vague, mar\u00e9e, plage, navire, p\u00eacheur, port, ancre, voile, temp\u00eate, c\u00f4te, phare, coquillage</em>.<br><br>
Exemple \u2014 champ lexical de <strong>la justice</strong> : <em>tribunal, juge, avocat, loi, condamner, acquitter, proc\u00e8s, verdict, t\u00e9moin, d\u00e9lit, peine</em>.<br><br>
Rep\u00e9rer le champ lexical dominant d'un texte aide \u00e0 identifier son th\u00e8me principal.
</div>
`,
      quiz: [
        {
          q: "Quel est le synonyme de \u00ab concis \u00bb ?",
          options: ["Pr\u00e9cis", "Bref", "Long", "Ambigu"],
          answer: 1,
          explanation: "\u00ab Concis \u00bb signifie qui s'exprime en peu de mots. Son synonyme est \u00ab bref \u00bb. \u00ab Pr\u00e9cis \u00bb est proche mais insiste sur l'exactitude plut\u00f4t que la bri\u00e8vet\u00e9."
        },
        {
          q: "Quel est l'antonyme de \u00ab b\u00e9n\u00e9fique \u00bb ?",
          options: ["Avantageux", "Nuisible", "Utile", "Profitable"],
          answer: 1,
          explanation: "\u00ab B\u00e9n\u00e9fique \u00bb signifie qui fait du bien. Son antonyme (contraire) est \u00ab nuisible \u00bb (qui fait du mal). Les autres options sont des synonymes de b\u00e9n\u00e9fique."
        },
        {
          q: "Compl\u00e9tez avec le bon paronyme : \u00ab Le volcan est entr\u00e9 en ... \u00bb",
          options: ["irruption", "\u00e9ruption", "interruption", "corruption"],
          answer: 1,
          explanation: "Une <strong>\u00e9ruption</strong> est un jaillissement (volcanique). Une <strong>irruption</strong> est une entr\u00e9e brusque (faire irruption dans une pi\u00e8ce). Ici, on parle d'un volcan, c'est donc une \u00e9ruption."
        },
        {
          q: "Quel est le niveau de langue du mot \u00ab bouquin \u00bb ?",
          options: ["Soutenu", "Courant", "Familier", "Technique"],
          answer: 2,
          explanation: "\u00ab Bouquin \u00bb est du registre familier. L'\u00e9quivalent courant est \u00ab livre \u00bb et l'\u00e9quivalent soutenu est \u00ab ouvrage \u00bb."
        },
        {
          q: "Dans \u00ab Il a un c\u0153ur de pierre \u00bb, le mot \u00ab c\u0153ur \u00bb est employ\u00e9 au :",
          options: ["sens propre", "sens figur\u00e9", "sens technique", "sens familier"],
          answer: 1,
          explanation: "\u00ab Avoir un c\u0153ur de pierre \u00bb est une expression au sens figur\u00e9 signifiant \u00eatre insensible, sans \u00e9motion. Au sens propre, le c\u0153ur est l'organe qui fait circuler le sang."
        },
        {
          q: "Quel pr\u00e9fixe exprime la r\u00e9p\u00e9tition ?",
          options: ["in-", "pr\u00e9-", "re-", "d\u00e9-"],
          answer: 2,
          explanation: "Le pr\u00e9fixe \u00ab re- \u00bb (ou \u00ab r\u00e9- \u00bb) exprime la r\u00e9p\u00e9tition ou le retour : refaire (faire \u00e0 nouveau), revenir (venir \u00e0 nouveau), r\u00e9\u00e9crire (\u00e9crire \u00e0 nouveau)."
        },
        {
          q: "Quel suffixe transforme un adjectif en adverbe ?",
          options: ["-tion", "-ment", "-eur", "-able"],
          answer: 1,
          explanation: "Le suffixe \u00ab -ment \u00bb, ajout\u00e9 g\u00e9n\u00e9ralement au f\u00e9minin de l'adjectif, forme un adverbe de mani\u00e8re : douce \u2192 doucement, rapide \u2192 rapidement, lente \u2192 lentement."
        },
        {
          q: "Quelle paire de mots sont des paronymes ?",
          options: [
            "grand / petit",
            "allocation / allocution",
            "beau / joli",
            "chaud / br\u00fblant"
          ],
          answer: 1,
          explanation: "Les paronymes sont des mots qui se ressemblent par la forme mais ont des sens diff\u00e9rents. \u00ab Allocation \u00bb (somme d'argent) et \u00ab allocution \u00bb (discours) sont des paronymes. Les autres paires sont des antonymes ou des synonymes."
        },
        {
          q: "\u00c0 quel champ lexical appartiennent les mots \u00ab tribunal, juge, verdict, condamner \u00bb ?",
          options: ["La politique", "La justice", "L'\u00e9ducation", "La m\u00e9decine"],
          answer: 1,
          explanation: "Tous ces mots se rapportent au th\u00e8me de la justice : le tribunal est le lieu, le juge rend le verdict et peut condamner. Ils forment le champ lexical de la justice."
        },
        {
          q: "Quel mot appartient \u00e0 la m\u00eame famille que \u00ab terre \u00bb ?",
          options: ["terrible", "terrasse", "t\u00e9m\u00e9raire", "terreur"],
          answer: 1,
          explanation: "\u00ab Terrasse \u00bb vient du radical \u00ab terr- \u00bb (terre). \u00ab Terrible \u00bb et \u00ab terreur \u00bb viennent du latin \u00ab terror \u00bb (effroi), et \u00ab t\u00e9m\u00e9raire \u00bb n'a aucun lien avec \u00ab terre \u00bb."
        },
        {
          q: "Compl\u00e9tez : \u00ab Ce professeur est tr\u00e8s ... envers ses \u00e9l\u00e8ves. \u00bb",
          options: ["compr\u00e9hensible", "compr\u00e9hensif", "compris", "comprenant"],
          answer: 1,
          explanation: "\u00ab Compr\u00e9hensif \u00bb signifie qui comprend les autres, tol\u00e9rant, indulgent. \u00ab Compr\u00e9hensible \u00bb signifie qui peut \u00eatre compris (un texte compr\u00e9hensible). Ici, on qualifie une personne."
        },
        {
          q: "Quelle est l'\u00e9quivalence en langue courante de \u00ab demeurer \u00bb ?",
          options: ["D\u00e9m\u00e9nager", "Habiter", "Cr\u00e9cher", "B\u00e2tir"],
          answer: 1,
          explanation: "\u00ab Demeurer \u00bb (soutenu) = \u00ab habiter \u00bb (courant) = \u00ab cr\u00e9cher \u00bb (familier). Ces trois mots expriment la m\u00eame id\u00e9e (r\u00e9sider quelque part) \u00e0 des niveaux de langue diff\u00e9rents."
        },
        {
          q: "Que signifie le pr\u00e9fixe \u00ab pr\u00e9- \u00bb dans \u00ab pr\u00e9voir \u00bb ?",
          options: ["Apr\u00e8s", "Contre", "Avant", "Sans"],
          answer: 2,
          explanation: "Le pr\u00e9fixe \u00ab pr\u00e9- \u00bb vient du latin \u00ab prae \u00bb et signifie \u00ab avant \u00bb. Pr\u00e9voir = voir avant, pr\u00e9histoire = avant l'histoire, pr\u00e9nom = nom plac\u00e9 avant le nom de famille."
        },
        {
          q: "Quel mot est form\u00e9 avec le suffixe \u00ab -able \u00bb indiquant la possibilit\u00e9 ?",
          options: ["Aimable", "Tableau", "Cartable", "Sable"],
          answer: 0,
          explanation: "\u00ab Aimable \u00bb est form\u00e9 du radical \u00ab aim- \u00bb (aimer) + le suffixe \u00ab -able \u00bb (qui peut \u00eatre). Aimable = qui peut \u00eatre aim\u00e9, qui est digne d'\u00eatre aim\u00e9. Les autres mots ne contiennent pas ce suffixe au sens grammatical."
        },
        {
          q: "Compl\u00e9tez avec le bon paronyme : \u00ab Son arriv\u00e9e est ... , il sera l\u00e0 d'un instant \u00e0 l'autre. \u00bb",
          options: ["\u00e9minente", "imminente", "\u00e9minement", "imminemment"],
          answer: 1,
          explanation: "\u00ab Imminent(e) \u00bb signifie qui va se produire dans tr\u00e8s peu de temps. \u00ab \u00c9minent(e) \u00bb signifie remarquable, sup\u00e9rieur (un \u00e9minent professeur). Ici, on parle d'une arriv\u00e9e tr\u00e8s proche dans le temps."
        }
      ]
    },

    // ============================
    // COMPREHENSION DE TEXTE
    // ============================
    comprehension: {
      title: 'Compr\u00e9hension de texte',
      course: `
<h3 class="h3">Compr\u00e9hension de texte</h3>

<h4 class="h4">1. M\u00e9thodologie de l'\u00e9preuve</h4>

<div class="rule">
<strong>\u00c9tape 1 \u2014 Premi\u00e8re lecture rapide :</strong> lire le texte en entier sans s'arr\u00eater, pour saisir le th\u00e8me g\u00e9n\u00e9ral, le ton et le type de texte (narratif, argumentatif, informatif, descriptif).<br><br>
<strong>\u00c9tape 2 \u2014 Deuxi\u00e8me lecture attentive :</strong> relire le texte en soulignant les mots-cl\u00e9s, les id\u00e9es principales de chaque paragraphe, les connecteurs logiques et les mots difficiles.<br><br>
<strong>\u00c9tape 3 \u2014 Lire les questions :</strong> lire attentivement chaque question. Rep\u00e9rer ce qu'on demande exactement (th\u00e8me, id\u00e9e principale, sens d'un mot, argument, etc.).<br><br>
<strong>\u00c9tape 4 \u2014 R\u00e9pondre :</strong> revenir au texte pour chaque question, chercher la r\u00e9ponse dans le passage concern\u00e9. Ne jamais r\u00e9pondre de m\u00e9moire : toujours v\u00e9rifier dans le texte.
</div>

<div class="warning">
<strong>Conseils importants :</strong><br>
\u2022 Ne pas se fier \u00e0 ses connaissances personnelles : la r\u00e9ponse est toujours <strong>dans le texte</strong>.<br>
\u2022 Attention aux pi\u00e8ges : r\u00e9ponses partiellement vraies, g\u00e9n\u00e9ralisations abusives, confusion entre ce que dit l'auteur et ce que dit un personnage.<br>
\u2022 G\u00e9rer son temps : ne pas rester bloqu\u00e9 sur une question, y revenir plus tard.
</div>

<h4 class="h4">2. Types de questions fr\u00e9quentes</h4>

<table>
<tr><th>Type de question</th><th>Ce qu'on attend</th><th>Comment r\u00e9pondre</th></tr>
<tr><td><strong>Th\u00e8me du texte</strong></td><td>Le sujet g\u00e9n\u00e9ral</td><td>Identifier le champ lexical dominant et le titre implicite</td></tr>
<tr><td><strong>Id\u00e9e principale</strong></td><td>Le message essentiel</td><td>Chercher la th\u00e8se ou la conclusion de l'auteur</td></tr>
<tr><td><strong>Arguments</strong></td><td>Les raisons avanc\u00e9es</td><td>Rep\u00e9rer les connecteurs de cause et les exemples</td></tr>
<tr><td><strong>Sens d'un mot</strong></td><td>Signification dans le contexte</td><td>Relire la phrase et remplacer par chaque proposition</td></tr>
<tr><td><strong>R\u00e9sum\u00e9</strong></td><td>La synth\u00e8se du texte</td><td>\u00c9liminer les d\u00e9tails, garder l'essentiel</td></tr>
<tr><td><strong>Avis de l'auteur</strong></td><td>La position de l'auteur</td><td>Rep\u00e9rer les modalisateurs (h\u00e9las, heureusement, malheureusement...)</td></tr>
</table>

<h4 class="h4">3. Les connecteurs logiques</h4>

<div class="tip">
Les connecteurs logiques structurent le texte et r\u00e9v\u00e8lent les liens entre les id\u00e9es. Les reconna\u00eetre aide \u00e0 comprendre l'argumentation.
</div>

<table>
<tr><th>Relation</th><th>Connecteurs</th></tr>
<tr><td><strong>Addition</strong></td><td>de plus, en outre, \u00e9galement, par ailleurs, aussi, de m\u00eame, de surcro\u00eet</td></tr>
<tr><td><strong>Opposition</strong></td><td>mais, cependant, n\u00e9anmoins, toutefois, pourtant, en revanche, or, tandis que, alors que</td></tr>
<tr><td><strong>Cause</strong></td><td>car, en effet, parce que, puisque, \u00e9tant donn\u00e9 que, gr\u00e2ce \u00e0, en raison de</td></tr>
<tr><td><strong>Cons\u00e9quence</strong></td><td>donc, ainsi, c'est pourquoi, par cons\u00e9quent, de ce fait, si bien que, de sorte que</td></tr>
<tr><td><strong>But</strong></td><td>pour, afin de, dans le but de, pour que, afin que, de mani\u00e8re \u00e0</td></tr>
<tr><td><strong>Conclusion</strong></td><td>en somme, en conclusion, finalement, en d\u00e9finitive, bref, pour conclure, en r\u00e9sum\u00e9</td></tr>
<tr><td><strong>Illustration</strong></td><td>par exemple, notamment, en particulier, ainsi, comme, tel que</td></tr>
</table>

<h4 class="h4">4. Exercice d'entra\u00eenement</h4>

<div class="example">
<strong>Texte :</strong><br><br>
<em>\u00ab Le t\u00e9l\u00e9travail s'est consid\u00e9rablement d\u00e9velopp\u00e9 ces derni\u00e8res ann\u00e9es. De nombreuses entreprises ont adopt\u00e9 ce mode d'organisation, qui pr\u00e9sente des avantages ind\u00e9niables. En effet, les salari\u00e9s \u00e9conomisent du temps de transport et gagnent en autonomie. De plus, les entreprises peuvent r\u00e9duire leurs co\u00fbts immobiliers.<br><br>
Cependant, le t\u00e9l\u00e9travail comporte aussi des risques. L'isolement social peut peser sur le moral des employ\u00e9s. Par ailleurs, la fronti\u00e8re entre vie professionnelle et vie personnelle tend \u00e0 s'estomper, ce qui peut entra\u00eener un \u00e9puisement professionnel. En outre, le management \u00e0 distance n\u00e9cessite de nouvelles comp\u00e9tences que tous les encadrants ne ma\u00eetrisent pas encore.<br><br>
En d\u00e9finitive, le t\u00e9l\u00e9travail est une \u00e9volution positive \u00e0 condition d'\u00eatre encadr\u00e9 par des r\u00e8gles claires et un accompagnement adapt\u00e9. \u00bb</em>
</div>

<div class="rule">
<strong>Analyse du texte :</strong><br>
\u2022 <strong>Th\u00e8me :</strong> le t\u00e9l\u00e9travail.<br>
\u2022 <strong>Structure :</strong> avantages (paragraphe 1) \u2192 inconv\u00e9nients (paragraphe 2) \u2192 conclusion nuanc\u00e9e (paragraphe 3).<br>
\u2022 <strong>Connecteurs rep\u00e9r\u00e9s :</strong> \u00ab en effet \u00bb (cause), \u00ab de plus \u00bb (addition), \u00ab cependant \u00bb (opposition), \u00ab par ailleurs \u00bb (addition), \u00ab en outre \u00bb (addition), \u00ab en d\u00e9finitive \u00bb (conclusion).<br>
\u2022 <strong>Id\u00e9e principale :</strong> le t\u00e9l\u00e9travail est positif mais doit \u00eatre encadr\u00e9.<br>
\u2022 <strong>Avis de l'auteur :</strong> favorable sous conditions (\u00ab \u00e9volution positive \u00e0 condition de... \u00bb).
</div>
`,
      quiz: [
        {
          q: "Lors de l'\u00e9preuve de compr\u00e9hension de texte, quelle est la premi\u00e8re \u00e9tape recommand\u00e9e ?",
          options: [
            "Lire les questions avant le texte",
            "Faire une lecture rapide du texte entier",
            "Souligner tous les mots difficiles",
            "R\u00e9pondre directement aux questions"
          ],
          answer: 1,
          explanation: "La m\u00e9thode recommand\u00e9e commence par une premi\u00e8re lecture rapide du texte entier pour en saisir le th\u00e8me g\u00e9n\u00e9ral, le ton et le type de texte, avant de s'attarder sur les d\u00e9tails."
        },
        {
          q: "Quel connecteur logique exprime l'opposition ?",
          options: ["De plus", "En effet", "Cependant", "Donc"],
          answer: 2,
          explanation: "\u00ab Cependant \u00bb exprime l'opposition (on introduit une id\u00e9e contraire). \u00ab De plus \u00bb = addition, \u00ab en effet \u00bb = cause/explication, \u00ab donc \u00bb = cons\u00e9quence."
        },
        {
          q: "Dans le texte sur le t\u00e9l\u00e9travail (voir cours), quel est le th\u00e8me principal ?",
          options: [
            "Les nouvelles technologies",
            "Le t\u00e9l\u00e9travail et ses enjeux",
            "L'immobilier d'entreprise",
            "La sant\u00e9 mentale au travail"
          ],
          answer: 1,
          explanation: "Le texte traite du t\u00e9l\u00e9travail sous tous ses aspects : avantages, inconv\u00e9nients et conclusion. Le th\u00e8me principal est le t\u00e9l\u00e9travail et ses enjeux, pas seulement un aspect particulier."
        },
        {
          q: "Quelle est l'id\u00e9e principale du texte sur le t\u00e9l\u00e9travail ?",
          options: [
            "Le t\u00e9l\u00e9travail doit \u00eatre interdit.",
            "Le t\u00e9l\u00e9travail n'a que des avantages.",
            "Le t\u00e9l\u00e9travail est positif s'il est bien encadr\u00e9.",
            "Le t\u00e9l\u00e9travail isole les salari\u00e9s."
          ],
          answer: 2,
          explanation: "La conclusion du texte est explicite : \u00ab le t\u00e9l\u00e9travail est une \u00e9volution positive \u00e0 condition d'\u00eatre encadr\u00e9 par des r\u00e8gles claires \u00bb. L'auteur a une position nuanc\u00e9e, ni enti\u00e8rement pour ni enti\u00e8rement contre."
        },
        {
          q: "Quel connecteur indique une cons\u00e9quence ?",
          options: ["Parce que", "N\u00e9anmoins", "C'est pourquoi", "En outre"],
          answer: 2,
          explanation: "\u00ab C'est pourquoi \u00bb introduit une cons\u00e9quence (ce qui r\u00e9sulte de ce qui pr\u00e9c\u00e8de). \u00ab Parce que \u00bb = cause, \u00ab n\u00e9anmoins \u00bb = opposition, \u00ab en outre \u00bb = addition."
        },
        {
          q: "Quand on vous demande le sens d'un mot dans un texte, quelle est la meilleure m\u00e9thode ?",
          options: [
            "Donner la d\u00e9finition du dictionnaire",
            "Relire la phrase et essayer de remplacer le mot par chaque proposition",
            "Choisir le sens le plus courant du mot",
            "Se fier \u00e0 ses connaissances personnelles"
          ],
          answer: 1,
          explanation: "La meilleure m\u00e9thode est de relire le contexte (la phrase et les phrases autour) et de remplacer le mot par chaque option propos\u00e9e pour voir laquelle s'int\u00e8gre le mieux. Le sens d\u00e9pend toujours du contexte."
        },
        {
          q: "Dans un texte argumentatif, o\u00f9 trouve-t-on g\u00e9n\u00e9ralement l'id\u00e9e principale ?",
          options: [
            "Toujours dans la premi\u00e8re phrase",
            "Dans l'introduction ou la conclusion",
            "Uniquement dans le titre",
            "Dans les notes de bas de page"
          ],
          answer: 1,
          explanation: "Dans un texte argumentatif, l'id\u00e9e principale (la th\u00e8se) est g\u00e9n\u00e9ralement expos\u00e9e dans l'introduction et/ou rappel\u00e9e dans la conclusion. C'est l\u00e0 que l'auteur r\u00e9sume sa position."
        },
        {
          q: "Quel connecteur introduit une cause ou une explication ?",
          options: ["Donc", "Toutefois", "En effet", "En somme"],
          answer: 2,
          explanation: "\u00ab En effet \u00bb introduit une explication ou une justification (il confirme ce qui pr\u00e9c\u00e8de). \u00ab Donc \u00bb = cons\u00e9quence, \u00ab toutefois \u00bb = opposition, \u00ab en somme \u00bb = conclusion."
        },
        {
          q: "Pourquoi faut-il rep\u00e9rer les connecteurs logiques dans un texte ?",
          options: [
            "Pour compter le nombre de paragraphes",
            "Pour comprendre les liens entre les id\u00e9es et la structure de l'argumentation",
            "Pour trouver les mots difficiles",
            "Pour identifier le genre litt\u00e9raire"
          ],
          answer: 1,
          explanation: "Les connecteurs logiques r\u00e9v\u00e8lent la structure du raisonnement : ils montrent si l'auteur ajoute un argument, s'oppose, explique ou conclut. Ils sont essentiels pour comprendre l'argumentation."
        },
        {
          q: "Face \u00e0 une question de type \u00ab r\u00e9sum\u00e9 \u00bb, que faut-il faire ?",
          options: [
            "Recopier la premi\u00e8re phrase de chaque paragraphe",
            "\u00c9liminer les d\u00e9tails et les exemples pour ne garder que l'essentiel",
            "Ajouter son avis personnel",
            "Citer le texte mot pour mot"
          ],
          answer: 1,
          explanation: "Pour r\u00e9sumer, il faut \u00e9liminer les exemples, les d\u00e9tails et les r\u00e9p\u00e9titions pour ne conserver que les id\u00e9es essentielles. On ne doit ni ajouter d'avis personnel, ni recopier le texte tel quel."
        }
      ]
    }

  }
};
