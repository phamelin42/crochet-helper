import { TermArticles } from './types';

/** Trois diminutions de crochet : `sc2tog`, `dc2tog` et `dc3tog`. */
export const DECREASES: TermArticles = {
  sc2tog: {
    en: {
      how: [
        'Sc2tog stands for “single crochet two together”. It is a decrease: two stitches of the row below become one, so the row is one stitch shorter afterwards. Patterns use it to close the top of an amigurumi, to narrow a sleeve or to shape the edge of a blanket.',
        'Insert the hook into the next stitch, yarn over and pull up a loop. You now have two loops on the hook. Do not finish the stitch: leave it open.',
        'Insert the hook into the following stitch, yarn over and pull up another loop. Three loops sit on the hook.',
        'Yarn over once more and pull through all three loops at once. One stitch closes over two stitches of the row below. A sc2tog is the same height as an ordinary single crochet, only narrower at the base, so it blends into the fabric.',
        'The two stitches you worked into are consumed, which is why the total goes down by one. If the pattern writes “sc2tog” twice in a row, repeat the whole gesture: that is two decreases, and four stitches become two.',
      ],
      inPattern:
        'Take the round “Rnd 7: *sc in next 2 sts, sc2tog; rep from * around (18)”. “Rnd 7” is the seventh round. The asterisk opens a group to repeat. “sc in next 2 sts” means one single crochet in each of the next two stitches. “sc2tog” is the decrease, worked over the following two stitches. “rep from * around” asks you to start the group again until the round is complete. Each group uses four stitches of the round below and makes three. The number in brackets, 18, is the total you should hold at the end of the round: count it.',
      usUk: 'Careful: the name changes. In a British pattern, the same movement is written “dc2tog”, because the British “double crochet” is the American single crochet. An American “dc2tog” is another decrease, worked in taller stitches. If a pattern does not say which convention it uses, look at its stitch list: if it has “sc” and no “dc” in the tallest rows, it is American. French patterns write “2 ms ensemble” or “dim”.',
      mistakes: [
        'Pulling through only two of the three loops. The decrease stays open and you carry an extra loop on the hook. Pull through everything before moving on.',
        'Working both loops into the same stitch. That is not a decrease, only a messy single crochet. The two loops come from two neighbouring stitches.',
        'Leaving a hole at the decrease. In amigurumi, a loose gap appears between the two stitches if the yarn is slack. Pull the working yarn a little firmer on the last pull-through, and consider working into the front loops only, as some patterns suggest.',
      ],
      tip: 'A decrease is easy to miss when you count. Put a marker in the first stitch of each round, and count the round against the number in brackets whenever you reach the marker. If you are off by one, look at the last sc2tog: it is the likeliest place for a slipped loop.',
    },
    fr: {
      how: [
        'Sc2tog vient de « single crochet two together » : deux mailles serrées travaillées ensemble. C’est une diminution : deux mailles du rang précédent n’en font plus qu’une, et le rang compte une maille de moins ensuite. Les patrons l’emploient pour fermer le dessus d’un amigurumi, rétrécir une manche ou façonner le bord d’une couverture.',
        'Piquez le crochet dans la maille suivante, faites un jeté et ramenez une boucle. Deux boucles sont sur le crochet. Ne terminez pas la maille : laissez-la ouverte.',
        'Piquez le crochet dans la maille d’après, faites un jeté et ramenez une autre boucle. Trois boucles sont maintenant sur le crochet.',
        'Faites un nouveau jeté et passez-le à travers les trois boucles à la fois. Une seule maille se referme sur deux mailles du rang précédent. Un sc2tog a la hauteur d’une maille serrée ordinaire, mais sa base est plus étroite : il se fond dans l’ouvrage.',
        'Les deux mailles travaillées sont consommées, d’où le total qui baisse d’une unité. Quand le patron écrit deux fois « sc2tog » de suite, répétez le geste entier : ce sont deux diminutions, et quatre mailles en deviennent deux.',
      ],
      inPattern:
        'Lisons le tour « Rnd 7: *sc in next 2 sts, sc2tog; rep from * around (18) ». « Rnd 7 » désigne le septième tour. L’astérisque ouvre un groupe à répéter. « sc in next 2 sts » veut dire une maille serrée dans chacune des deux mailles suivantes. « sc2tog » est la diminution, travaillée sur les deux mailles d’après. « rep from * around » demande de recommencer le groupe jusqu’à la fin du tour. Chaque groupe consomme quatre mailles du tour précédent et en fabrique trois. Le nombre entre parenthèses, 18, est le total à tenir en fin de tour : comptez-le.',
      usUk: 'Attention, le nom change. Dans un patron britannique, le même geste s’écrit « dc2tog », car la « double crochet » britannique est la maille serrée américaine. Un « dc2tog » américain est une autre diminution, en mailles plus hautes. Si le patron n’indique pas sa convention, regardez sa liste de mailles : avec « sc » et sans « dc » dans les rangs les plus hauts, il est américain. Les patrons français écrivent « 2 ms ensemble » ou « dim ».',
      mistakes: [
        'Ne passer le fil qu’à travers deux des trois boucles. La diminution reste ouverte et une boucle de trop demeure sur le crochet. Passez à travers toutes les boucles avant de continuer.',
        'Travailler les deux boucles dans la même maille. Ce n’est pas une diminution, seulement une maille serrée désordonnée. Les deux boucles viennent de deux mailles voisines.',
        'Laisser un trou à la diminution. En amigurumi, un petit jour apparaît entre les deux mailles si le fil est lâche. Serrez un peu le fil au dernier passage, et pensez à travailler dans les seuls brins avant, comme certains patrons le suggèrent.',
      ],
      tip: 'Une diminution passe inaperçue au comptage. Placez un marqueur dans la première maille de chaque tour, et comparez le total au nombre entre parenthèses chaque fois que vous y revenez. S’il vous manque une maille, regardez le dernier sc2tog : c’est l’endroit le plus probable d’une boucle échappée.',
    },
  },
  dc2tog: {
    en: {
      how: [
        'Dc2tog stands for “double crochet two together”. It is a decrease worked in tall stitches: two double crochets are started, then closed as one. The row ends up one stitch shorter. You meet it in lace edges, shawls and the shaping of garments.',
        'Yarn over, insert the hook into the next stitch, yarn over and pull up a loop. Yarn over and pull through two loops. Two loops remain on the hook: the first double crochet is half done. Stop there.',
        'Yarn over again and insert the hook into the following stitch. Yarn over, pull up a loop, yarn over and pull through two loops. Three loops now sit on the hook: one from the first stitch, two from the second.',
        'Yarn over and pull through all three loops at once. The two stitches close into a single, slightly leaning, stitch that is as tall as a double crochet.',
        'The same idea applies to every “tog” decrease: each stitch is worked up to its last step, left open, and a single final pull-through joins them. Learning it once in dc2tog lets you read sc2tog and dc3tog, which follow the same pattern.',
      ],
      inPattern:
        'Take the row “Row 4: ch 2, dc2tog, dc across to last 2 sts, dc2tog, turn (18)”. “Row 4” is the fourth row. “ch 2” makes the turning chain, which here does not count as a stitch. The first “dc2tog” decreases at the start of the row. “dc across to last 2 sts” means one double crochet in every stitch until two remain. The second “dc2tog” decreases at the end, and “turn” asks you to flip the work. The row loses one stitch on each side, so you hold two stitches fewer than before: the 18 in brackets is your check.',
      usUk: 'Careful: the name changes. A British pattern writes the same movement “tr2tog”, because the British “treble crochet” is the American double crochet. In a British pattern, “dc2tog” is a decrease in single crochet, which an American writes “sc2tog”. French patterns write “2 brides ensemble”.',
      mistakes: [
        'Finishing the first double crochet fully. You then work two ordinary stitches and nothing is decreased. Stop with two loops on the hook, as described.',
        'Forgetting the final yarn over before the last pull-through. The three loops do not close together and the stitch is left half open. Check that all three loops go through at once.',
        'Counting the turning chain as a stitch, or not counting it, against the pattern’s own rule. Read how the pattern treats “ch 2”: it changes the total at the end of the row.',
      ],
      tip: 'Decreasing at both ends is easier to follow if you mark the last stitch of the row below with a marker before you start. When you come back for the end decrease, the marker shows where the two last stitches are, so the final dc2tog falls where it should.',
    },
    fr: {
      how: [
        'Dc2tog vient de « double crochet two together » : deux brides travaillées ensemble. C’est une diminution en mailles hautes : on commence deux brides, puis on les referme en une seule. Le rang compte une maille de moins ensuite. On la rencontre dans les bordures ajourées, les châles et le façonnage des vêtements.',
        'Faites un jeté, piquez le crochet dans la maille suivante, faites un jeté et ramenez une boucle. Jeté, puis passez à travers deux boucles. Il reste deux boucles sur le crochet : la première bride est à moitié faite. Arrêtez-vous là.',
        'Faites un nouveau jeté et piquez dans la maille d’après. Jeté, ramenez une boucle, jeté et passez à travers deux boucles. Trois boucles sont maintenant sur le crochet : une de la première bride, deux de la seconde.',
        'Faites un jeté et passez-le à travers les trois boucles à la fois. Les deux mailles se referment en une seule, légèrement penchée, aussi haute qu’une bride.',
        'Toutes les diminutions « tog » suivent la même idée : chaque maille est travaillée jusqu’à sa dernière étape, laissée ouverte, puis un seul passage final les réunit. L’apprendre avec dc2tog permet de lire sc2tog et dc3tog.',
      ],
      inPattern:
        'Lisons le rang « Row 4: ch 2, dc2tog, dc across to last 2 sts, dc2tog, turn (18) ». « Row 4 » désigne le quatrième rang. « ch 2 » fait la chaînette de départ, qui ne compte pas ici comme une maille. Le premier « dc2tog » diminue au début du rang. « dc across to last 2 sts » veut dire une bride dans chaque maille jusqu’à ce qu’il en reste deux. Le second « dc2tog » diminue en fin de rang, et « turn » demande de retourner l’ouvrage. Le rang perd une maille de chaque côté : vous tenez deux mailles de moins qu’avant, et le 18 entre parenthèses vous sert de contrôle.',
      usUk: 'Attention, le nom change. Un patron britannique écrit le même geste « tr2tog », car la « treble crochet » britannique est la bride américaine. Dans un patron britannique, « dc2tog » est une diminution de maille serrée, que les Américaines écrivent « sc2tog ». Les patrons français écrivent « 2 brides ensemble ».',
      mistakes: [
        'Terminer entièrement la première bride. Vous faites alors deux mailles ordinaires et rien ne diminue. Arrêtez-vous avec deux boucles sur le crochet, comme décrit.',
        'Oublier le dernier jeté avant le passage final. Les trois boucles ne se referment pas ensemble et la maille reste à demi ouverte. Vérifiez que les trois boucles passent d’un coup.',
        'Compter la chaînette de départ comme une maille, ou ne pas la compter, contre la règle du patron. Lisez comment il traite « ch 2 » : cela change le total en fin de rang.',
      ],
      tip: 'Diminuer aux deux bouts se suit mieux avec un marqueur dans la dernière maille du rang précédent, posé avant de commencer. En revenant pour la diminution de fin, le marqueur montre où sont les deux dernières mailles : le dernier dc2tog tombe où il doit.',
    },
  },
  dc3tog: {
    en: {
      how: [
        'Dc3tog stands for “double crochet three together”. It is a decrease that works three double crochets as one: three stitches become one, so the row loses two stitches at a time. It is stronger than dc2tog and gives a sharper point, as in the tips of a shawl, a lace motif or a cluster stitch.',
        'Start a double crochet in the next stitch: yarn over, insert the hook, yarn over, pull up a loop, yarn over and pull through two loops. Two loops remain on the hook. Leave it there.',
        'Do exactly the same in the following stitch. You now have three loops on the hook. Repeat it a third time in the stitch after that: four loops are on the hook, one from each stitch plus the one you began with.',
        'Yarn over and pull through all four loops at once. Three stitches have become one, standing on top of three stitches of the row below.',
        'Because it takes three stitches and gives one, the total drops by two. Count that when the pattern gives you a number in brackets at the end of the row.',
      ],
      inPattern:
        'Take the row “Row 5: ch 3, *dc3tog, ch 3; rep from * across, turn.” “Row 5” is the fifth row. “ch 3” is the first chain. The asterisk opens a group: “dc3tog” is the decrease, then “ch 3” makes three chains before the next one. “rep from * across” asks you to start the group again until the end of the row, and “turn” flips the work. Each group uses three stitches of the row below and leaves one stitch with a gap of three chains beside it: the row becomes a line of small points, which is how the lacy rows of many shawls are made.',
      usUk: 'Careful: the name changes. A British pattern writes the same movement “tr3tog”, because the British “treble crochet” is the American double crochet. French patterns write “3 brides ensemble”. The number in the name is always the number of stitches closed together, not the number of stitches lost.',
      mistakes: [
        'Closing the three stitches too early, as soon as two are open. The result is a dc2tog and the row keeps one stitch too many. Wait until three stitches are open, four loops on the hook.',
        'Working into a stitch twice, or skipping one. The three stitches come from three neighbouring stitches of the row below, with no space in between.',
        'Pulling the final loop too tight. Four loops are thick on the hook and the point can pucker. Keep the stitches loose while you work them, and tighten only when they are closed.',
      ],
      tip: 'The first time, work a dc3tog on a row of plain stitches, then check that you started with three and ended with one. A decrease that takes three stitches is the easiest to get wrong, and seeing it alone makes the same stitch in a pattern much easier to follow from a distance.',
    },
    fr: {
      how: [
        'Dc3tog vient de « double crochet three together » : trois brides travaillées ensemble. C’est une diminution qui referme trois brides en une : trois mailles n’en font plus qu’une, et le rang perd deux mailles à chaque fois. Elle est plus forte que dc2tog et donne une pointe plus nette, comme aux pointes d’un châle, dans un motif ajouré ou dans un point groupé.',
        'Commencez une bride dans la maille suivante : jeté, piquez le crochet, jeté, ramenez une boucle, jeté et passez à travers deux boucles. Il reste deux boucles sur le crochet. Laissez-les.',
        'Faites exactement la même chose dans la maille d’après. Trois boucles sont maintenant sur le crochet. Recommencez une troisième fois dans la maille suivante : quatre boucles sont sur le crochet, une par maille plus celle du départ.',
        'Faites un jeté et passez-le à travers les quatre boucles à la fois. Trois mailles n’en forment plus qu’une, posée sur trois mailles du rang précédent.',
        'Puisqu’elle prend trois mailles et n’en donne qu’une, le total baisse de deux. Tenez-en compte quand le patron donne un nombre entre parenthèses à la fin du rang.',
      ],
      inPattern:
        'Lisons le rang « Row 5: ch 3, *dc3tog, ch 3; rep from * across, turn. » « Row 5 » désigne le cinquième rang. « ch 3 » est la première chaînette. L’astérisque ouvre un groupe : « dc3tog » est la diminution, puis « ch 3 » fait trois mailles en l’air avant la suivante. « rep from * across » demande de recommencer le groupe jusqu’à la fin du rang, et « turn » retourne l’ouvrage. Chaque groupe consomme trois mailles du rang précédent et laisse une maille avec, à côté, un vide de trois mailles en l’air : le rang devient une ligne de petites pointes, comme les rangs ajourés de nombreux châles.',
      usUk: 'Attention, le nom change. Un patron britannique écrit le même geste « tr3tog », car la « treble crochet » britannique est la bride américaine. Les patrons français écrivent « 3 brides ensemble ». Le nombre dans le nom est toujours celui des mailles refermées ensemble, pas celui des mailles perdues.',
      mistakes: [
        'Refermer les trois mailles trop tôt, dès que deux sont ouvertes. Vous obtenez un dc2tog et le rang garde une maille de trop. Attendez d’avoir trois mailles ouvertes, soit quatre boucles sur le crochet.',
        'Travailler deux fois dans une même maille, ou en sauter une. Les trois mailles viennent de trois mailles voisines du rang précédent, sans espace entre elles.',
        'Serrer trop le dernier passage. Quatre boucles sont épaisses sur le crochet et la pointe peut goder. Gardez les boucles lâches pendant le travail, et ne serrez qu’une fois la maille refermée.',
      ],
      tip: 'La première fois, travaillez un dc3tog sur un rang de mailles unies, puis vérifiez que vous êtes parti de trois mailles et arrivé à une. C’est la diminution la plus facile à rater, et la voir seule rend la même maille bien plus lisible dans un patron, à distance.',
    },
  },
};
