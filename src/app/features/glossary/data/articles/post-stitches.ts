import { TermArticles } from './types';

/** Deux mailles en relief : `fpdc` (devant) et `bpdc` (derrière). */
export const POST_STITCHES: TermArticles = {
  fpdc: {
    en: {
      how: [
        'Fpdc stands for “front post double crochet”. It is an ordinary double crochet, except that the hook does not go into the top of the stitch below: it goes around its post, the upright part of the stitch, from the front. The stitch stands out of the fabric, like a small rib.',
        'Yarn over. Look at the stitch of the row below that the pattern points to. Insert the hook from the front, to the right of the post, push it behind the post and bring it out on the left, so that the post sits across the hook.',
        'Yarn over and pull up a loop. It is long, because it comes from the post of the row below. Three loops are on the hook.',
        'Yarn over and pull through two loops, then yarn over and pull through the last two. The double crochet is finished, and it wraps the post from the front.',
        'The stitch you went around is not worked on its top, so the next stitch of the row goes in the next stitch along. In a ribbing pattern, the fpdc alternates with a bpdc, which goes around the post from the back, and the pair gives the fabric a stretchy, knit-like rib.',
      ],
      inPattern:
        'Take the row “Row 3: ch 2, *fpdc around next st, bpdc around next st; rep from * across, turn.” “Row 3” is the third row. “ch 2” is the turning chain, which does not count as a stitch. The asterisk opens a group. “fpdc around next st” is the front-post stitch, worked around the next stitch of the row below. “bpdc around next st” goes around the following one from the back. “rep from * across” repeats the pair to the end of the row, and “turn” flips the work. The columns of front and back posts line up from row to row and make vertical ribs.',
      usUk: 'Careful: the name changes. A British pattern writes “fptr”, for “front post treble”, because the British “treble crochet” is the American double crochet. A British “fpdc” would be a front-post stitch in single crochet. French patterns write “bride relief endroit”, in a pattern seen from the right side.',
      mistakes: [
        'Going into the top of the stitch instead of around its post. The fabric stays flat and no relief appears. The hook must pass behind the post, not through the two loops on top.',
        'Working the front post on the wrong side. On a row that is seen from the back, the fpdc becomes a rib turned the other way. Check which side the pattern says you are on.',
        'Skipping the stitch you went around, or working on top of it. Count the stitches after each pair: the number should not change from row to row, unless the pattern says so.',
      ],
      tip: 'On a row that alternates fpdc and bpdc, look at the stitch before you start: the post stands upright and is easy to see. Use a stitch marker in the first post of the row, and check that each rib sits above the previous one. A rib that drifts to one side shows that a post was missed.',
    },
    fr: {
      how: [
        'Fpdc vient de « front post double crochet » : bride relief endroit. C’est une bride ordinaire, sauf que le crochet n’entre pas dans le sommet de la maille du dessous : il passe autour de son montant, la partie verticale de la maille, par devant. La maille ressort de l’ouvrage, comme une petite côte.',
        'Faites un jeté. Repérez la maille du rang précédent que le patron désigne. Piquez le crochet par devant, à droite du montant, passez-le derrière et ressortez-le à gauche, de sorte que le montant se trouve en travers du crochet.',
        'Faites un jeté et ramenez une boucle. Elle est longue, car elle vient du montant du rang précédent. Trois boucles sont sur le crochet.',
        'Faites un jeté et passez à travers deux boucles, puis un jeté et passez à travers les deux dernières. La bride est terminée et elle enlace le montant par devant.',
        'La maille entourée n’est pas travaillée sur son sommet : la maille suivante du rang se fait donc dans la maille d’après. Dans un point de côtes, la fpdc alterne avec une bpdc, qui passe derrière le montant, et la paire donne à l’ouvrage une côte élastique, comme au tricot.',
      ],
      inPattern:
        'Lisons le rang « Row 3: ch 2, *fpdc around next st, bpdc around next st; rep from * across, turn. » « Row 3 » désigne le troisième rang. « ch 2 » est la chaînette de départ, qui ne compte pas comme une maille. L’astérisque ouvre un groupe. « fpdc around next st » est la bride relief endroit, travaillée autour de la maille suivante du rang précédent. « bpdc around next st » passe autour de la suivante, par derrière. « rep from * across » répète la paire jusqu’à la fin du rang, et « turn » retourne l’ouvrage. Les colonnes de montants avant et arrière s’alignent d’un rang à l’autre et forment des côtes verticales.',
      usUk: 'Attention, le nom change. Un patron britannique écrit « fptr », pour « front post treble », car la « treble crochet » britannique est la bride américaine. Un « fpdc » britannique serait une maille serrée en relief. Les patrons français écrivent « bride relief endroit », pour un rang vu de l’endroit.',
      mistakes: [
        'Entrer dans le sommet de la maille au lieu d’en faire le tour. L’ouvrage reste plat et aucun relief n’apparaît. Le crochet doit passer derrière le montant, pas dans les deux brins du dessus.',
        'Faire le relief endroit du mauvais côté. Sur un rang vu de l’envers, la fpdc devient une côte tournée dans l’autre sens. Vérifiez de quel côté le patron dit que vous êtes.',
        'Sauter la maille entourée, ou travailler dessus. Comptez les mailles après chaque paire : le nombre ne doit pas changer d’un rang à l’autre, sauf si le patron l’indique.',
      ],
      tip: 'Sur un rang qui alterne fpdc et bpdc, regardez la maille avant de commencer : le montant se dresse et se voit bien. Posez un marqueur dans le premier montant du rang, et vérifiez que chaque côte est bien au-dessus de la précédente. Une côte qui dérive d’un côté montre qu’un montant a été oublié.',
    },
  },
  bpdc: {
    en: {
      how: [
        'Bpdc stands for “back post double crochet”. It is a double crochet worked around the post of a stitch of the row below, but from the back of the work. Where the fpdc comes towards you, the bpdc goes away from you: it pushes the stitch to the back.',
        'Yarn over. Look at the stitch the pattern points to. Insert the hook from the back of the work, to the right of the post, push it to the front and out on the left, so that the post lies across the hook. You can pinch the fabric to hold it flat while you do it.',
        'Yarn over and pull up a loop. It is long, because it comes from the post. Three loops are on the hook.',
        'Yarn over and pull through two loops, then yarn over and pull through the last two. The double crochet is finished, wrapped around the post from behind.',
        'Used with fpdc, the bpdc makes the other half of a rib. On the next row, the front posts stand out on the side you see, the back posts sink behind them, and the fabric stretches in width like knitted ribbing.',
      ],
      inPattern:
        'Take the row “Row 4: ch 2, *bpdc around next st, fpdc around next st; rep from * across, turn.” “Row 4” is the fourth row. “ch 2” is the turning chain. The asterisk opens a group. “bpdc around next st” is the back-post stitch, worked around the next stitch from behind. “fpdc around next st” is the front-post stitch on the following one. “rep from * across” repeats the pair to the end of the row. Notice that the order is reversed from the row before: this is how the ribs line up, each bpdc landing on a stitch that was a fpdc in the previous row.',
      usUk: 'Careful: the name changes. A British pattern writes “bptr”, for “back post treble”, because the British “treble crochet” is the American double crochet. A British “bpdc” would be a back-post stitch in single crochet. French patterns write “bride relief envers”.',
      mistakes: [
        'Going in from the front, as for a fpdc. The stitch then comes forward and the rib disappears. For a bpdc, the hook always starts at the back.',
        'Working it into the top of the stitch. Again no relief appears. The hook goes around the post, not through the top loops.',
        'Keeping the same order on every row. The ribs only line up when the order reverses: if the pattern says to alternate, a bpdc goes where the fpdc was.',
      ],
      tip: 'The back post is hard to see, because it hides behind the fabric. Fold the work a little forward with your thumb and look for the post from behind. If you cannot find it, count the stitches from the edge and work from the row’s count instead.',
    },
    fr: {
      how: [
        'Bpdc vient de « back post double crochet » : bride relief envers. C’est une bride travaillée autour du montant d’une maille du rang précédent, mais depuis l’envers de l’ouvrage. Là où la fpdc vient vers vous, la bpdc s’éloigne : elle repousse la maille vers l’arrière.',
        'Faites un jeté. Repérez la maille que le patron désigne. Piquez le crochet par l’arrière de l’ouvrage, à droite du montant, ramenez-le devant et ressortez-le à gauche, de sorte que le montant se trouve en travers du crochet. Vous pouvez pincer l’ouvrage pour le tenir à plat.',
        'Faites un jeté et ramenez une boucle. Elle est longue, car elle vient du montant. Trois boucles sont sur le crochet.',
        'Faites un jeté et passez à travers deux boucles, puis un jeté et passez à travers les deux dernières. La bride est terminée, enlaçant le montant par derrière.',
        'Associée à la fpdc, la bpdc fait l’autre moitié d’une côte. Au rang suivant, les montants avant ressortent du côté que vous voyez, les montants arrière s’enfoncent derrière eux, et l’ouvrage s’étire en largeur comme une côte tricotée.',
      ],
      inPattern:
        'Lisons le rang « Row 4: ch 2, *bpdc around next st, fpdc around next st; rep from * across, turn. » « Row 4 » désigne le quatrième rang. « ch 2 » est la chaînette de départ. L’astérisque ouvre un groupe. « bpdc around next st » est la bride relief envers, travaillée autour de la maille suivante, par derrière. « fpdc around next st » est la bride relief endroit sur la suivante. « rep from * across » répète la paire jusqu’à la fin du rang. Remarquez que l’ordre est inversé par rapport au rang d’avant : c’est ce qui aligne les côtes, chaque bpdc tombant sur une maille qui était une fpdc au rang précédent.',
      usUk: 'Attention, le nom change. Un patron britannique écrit « bptr », pour « back post treble », car la « treble crochet » britannique est la bride américaine. Un « bpdc » britannique serait une maille serrée en relief envers. Les patrons français écrivent « bride relief envers ».',
      mistakes: [
        'Piquer par devant, comme pour une fpdc. La maille revient alors vers l’avant et la côte disparaît. Pour une bpdc, le crochet part toujours de derrière.',
        'La travailler dans le sommet de la maille. Là encore, aucun relief n’apparaît. Le crochet passe autour du montant, pas dans les brins du dessus.',
        'Garder le même ordre à chaque rang. Les côtes ne s’alignent que si l’ordre s’inverse : quand le patron dit d’alterner, une bpdc se place là où se trouvait la fpdc.',
      ],
      tip: 'Le montant arrière est difficile à voir, car il se cache derrière l’ouvrage. Rabattez un peu l’ouvrage vers l’avant avec le pouce et cherchez le montant par derrière. Si vous ne le trouvez pas, comptez les mailles depuis le bord et travaillez d’après le total du rang.',
    },
  },
};
