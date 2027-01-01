/* Shared beginner examples. These demonstrations never call game APIs or edit scores/saves. */
(() => {
  'use strict';
  // Each example is a small, independent practice activity with a retryable answer.
  const examples = {
    'chicken-jockey-dash': {
      name: 'Chicken Jockey Dash',
      steps: ['Tap Start playing.', 'Tap the game or the JUMP button just before an obstacle.', 'Keep jumping over obstacles to improve your score.'],
      scene: '🐔 → 🎃', question: 'A pumpkin is coming! What should your chicken do?',
      choices: ['⬆ Jump!', 'Keep running into it'], answer: 0,
      success: 'Nice jump! You cleared the pumpkin. Keep watching for the next obstacle.'
    },
    'find-the-pair': {
      name: 'Find the Pair!',
      steps: ['Choose Easy to begin.', 'Look at the two cards and find the ONE picture on both.', 'Tap the matching picture. Collect ten matches!'],
      scene: '🍎 🐱    |    🐱 ⭐', question: 'Which picture is on both cards?',
      choices: ['🍎 Apple', '🐱 Cat'], answer: 1,
      success: 'You found the cat on both cards! That earns a match.'
    },
    'jigsaw-garden': {
      name: 'Jigsaw Garden',
      steps: ['Choose a picture and 9 pieces to start.', 'Drag a piece to its matching spot, or tap it and then tap its spot.', 'Fill the picture. Peek and Hint can help!'],
      scene: '🌷 🧩 → 🖼️', question: 'You have a piece of blue sky. Where should it go?',
      choices: ['The blue sky at the top', 'The green grass at the bottom'], answer: 0,
      success: 'Snap! Match the colors, picture and edges until the whole puzzle is filled.'
    },
    'marble-run-lab': {
      name: 'Marble Run Lab',
      steps: ['Tap a ramp or other track piece, then place it on the board.', 'Move or rotate the pieces to lead toward the finish cup.', 'Tap Drop marble to test your track. Change it and try again!'],
      scene: '🔮 ↘ ╲ → 🏁', question: 'Your marble is at the top of a ramp. What tests your track?',
      choices: ['Clear board', '▶ Drop marble'], answer: 1,
      success: 'Here it rolls! Watch where it goes and adjust the ramps if it misses the finish.'
    },
    'domino-knockdown': {
      name: 'Domino Knockdown!',
      steps: ['Tap New twisty path, or choose Draw a path and drag a line.', 'Tap Push! or tap a domino on the board.', 'Tap Stand up to restore the dominoes and try again.'],
      scene: '▮ ▮ ▮ ▮ ▮', question: 'Your dominoes are lined up. What makes them tumble?',
      choices: ['▶ Push!', 'Stand up'], answer: 0,
      success: 'Clack, clack, clack! One falling domino knocks over the next.'
    },
    'giant-little-garden': {
      name: 'Giant Little Garden',
      steps: ['Pick a seed, such as Sunflower.', 'Tap an empty patch of soil to plant it.', 'Tap the patch again to water it, or use Water all. Keep growing!'],
      scene: '🌱 + 💧 → 🌻', question: 'Your seed has sprouted. What helps it grow bigger?',
      choices: ['New garden', '💧 Water it'], answer: 1,
      success: 'Your sunflower grew! Water it again until it becomes giant.'
    },
    'little-doctor-clinic': {
      name: 'Little Doctor Clinic',
      steps: ['Read what your animal patient says.', 'Choose the tool that matches the instruction.', 'Finish the checkup and care steps, then tap Next patient.'],
      scene: '🐰 + 🩹', question: 'You have checked Bunny’s scrape. Which pretend treatment covers it?',
      choices: ['🩹 Clean & bandage', '💧 Water & rest'], answer: 0,
      success: 'A bandage! Follow each patient’s instructions to help them feel better.'
    },
    'snowball-playground': {
      name: 'Snowball Playground',
      steps: ['Choose Snowman, Target practice, or Brick wall.', 'Hold the pack button to make a bigger snowball.', 'Tap a target, or drag from the snowball and release to throw.'],
      scene: '❄️ → 🎯', question: 'Your snowball is ready. How do you throw it at the target?',
      choices: ['Tap Fresh snow', 'Tap the target'], answer: 1,
      success: 'Splat! Aim at more targets and try different snowball sizes.'
    },
    'little-summit': {
      name: 'Little Summit',
      steps: ['Pick Easy and a route color.', 'Tap the glowing hold in your route’s color. In Hard mode, choose a hand or foot before moving.', 'Climb from bottom to top. Tap Show my next move for help.'],
      scene: '🧗 🟣 🟢 🟣', question: 'You chose the purple route. Which color hold should you look for?',
      choices: ['🟣 Purple', '🟢 Green'], answer: 0,
      success: 'Yes! Look for a reachable purple hold and work your way to the summit.'
    },
    'pumpkin-face-lab': {
      name: 'Pumpkin Face Lab',
      steps: ['Choose Jack-o’-lantern or Black carving.', 'Choose a shape and use Stamp to tap it onto the pumpkin; Draw makes your own cuts.', 'Use Move to select a shape and Left or Right to tilt it. Save your pumpkin!'],
      scene: '🎃 + ⭐ + 💗', question: 'You want a star-shaped eye. What should you do?',
      choices: ['Tap Blank', 'Choose a star cutter and stamp it'], answer: 1,
      success: 'A star eye! Add another eye, a nose and a funny mouth.'
    },
    'little-chef-kitchen': {
      name: 'Little Chef Kitchen',
      steps: ['Look at the customer’s order.', 'Choose the ingredients shown in the recipe.', 'Tap Prepare Food! to serve it, then Next Customer.'],
      scene: '🐻 → 🍔', question: 'A customer orders a burger. Which ingredient belongs in it?',
      choices: ['🍞 Burger bun', '🍦 Ice cream cone'], answer: 0,
      success: 'Good start, chef! Add the rest of the requested ingredients and prepare the order.'
    },
    'build-a-world': {
      name: 'Build-a-World!',
      steps: ['Pick a building block from the toolbox.', 'Tap or drag in your world to place blocks.', 'Build anything you imagine. Undo a mistake, or save a picture of your creation.'],
      scene: '🧱 + 🪟 → 🏡', question: 'You want to build a house wall. What should you do first?',
      choices: ['Tap Celebrate!', 'Choose a block and place it'], answer: 1,
      success: 'One block at a time! Add more blocks, windows and a roof.'
    },
    'little-print-lab': {
      name: 'Little Print Lab',
      steps: ['Choose a creation, color and pattern (and a second color if needed).', 'Tap Start printing and wait for the print to finish.', 'Match customer orders to earn coins for upgrades, or print your own designs.'],
      scene: '🖨️ + 🟣 → 🚀', question: 'You selected a rocket and purple filament. What makes the rocket?',
      choices: ['▶ Start printing', 'Clear'], answer: 0,
      success: 'Your printer is building the rocket layer by layer. Wait for 100%!'
    },
    'little-fishing-cove': {
      name: 'Little Fishing Cove',
      steps: ['Choose I fish, tap the water to aim, and tap Cast line.', 'When a fish bites, tap Hook fish! within 10 seconds.', 'Tap Reel in until you catch the fish. Visit your fish book or restaurant!'],
      scene: '🎣 → 🐟', question: 'A fish is biting your line! What should you tap before it swims away?',
      choices: ['🐟 Hook fish!', '📖 Fish book'], answer: 0,
      success: 'You hooked the fish! In the game, keep tapping Reel in until it is caught.'
    },
    'little-fashion-studio': {
      name: 'Little Fashion Studio',
      steps: ['Choose a style, fabric color, and print or make a pattern of your own.', 'Tap Cut & sew, then Snip! and Stitch! until your clothes are ready.', 'Add colorful patches, move them by dragging, and save your outfit to the wardrobe.'],
      scene: '👗 + 🌸 + 🧵', question: 'You want to save a pattern for later without losing it. What should you do?',
      choices: ['Tap Put away a pattern, then tap that pattern', 'Start a new outfit'], answer: 0,
      success: 'Your pattern is safe in Put-away patterns. Tap Restore whenever you want it back!'
    },
    'my-little-book-studio': {
      name: 'My Little Book Studio',
      steps: ['Tap New book or Make a book, then give it a title.', 'Write your own story or choose Story Magic for a chapter starter. Decorate it and add chapters.', 'Tap Save book to keep it in your browser’s bookshelf.'],
      scene: '✏️ → 📖 → 📚', question: 'You finished writing your book. How do you keep it on your bookshelf?',
      choices: ['💾 Save book', 'New book'], answer: 0,
      success: 'Your example book is ready for the shelf! In the game, saved books stay on this device.'
    },
    'chinese-checkers': {
      name: 'Chinese Checkers (跳棋)',
      steps: ['Tap one of your own colored marbles.', 'Move to a neighboring empty hole, or jump over a marble into an empty hole. The jumped marble stays on the board.', 'Keep jumping if you can, or end your turn. Get all ten marbles into the opposite triangle to win.'],
      scene: '🔴 🔵 ◯', question: 'Your red marble is next to a blue marble. The next hole is empty. Where can you jump?',
      choices: ['Onto the blue marble', 'Over blue into the empty hole'], answer: 1,
      success: '🔴 jumps over 🔵 into ◯. The blue marble stays where it was!'
    },
    'five-in-a-row': {
      name: 'Five in a Row (五子棋)',
      steps: ['Two people take turns: Black goes first, then White.', 'Tap an empty intersection to place one stone. Stones stay where you put them.', 'Connect five or more of your own stones in a straight line: across, up/down, or diagonally. Block the other player too!'],
      question: 'It’s Black’s turn. Four black stones are already in a row. Tap the empty intersection that makes five!',
      success: '🎉 Five black stones in a row! Black wins. A vertical or diagonal row works too.',
      board: true
    },
    'chinese-chess': {
      name: 'Chinese Chess (中国象棋)',
      steps: ['Red goes first. Tap one of your own pieces.', 'Tap a green dot to make a legal move. Different pieces move in different ways.', 'Protect your general (帅 / 将). If you are in check, you must get out of check.'],
      scene: '車 → · → ·', question: 'A chariot (车 / 車) moves like a rook. Which move is allowed on an empty path?',
      choices: ['Straight along a row or column', 'Diagonally across the board'], answer: 0,
      success: 'Exactly! The chariot moves in straight lines. Tap real pieces to see their green move dots.'
    },
    'snakes-and-ladders': {
      name: 'Snakes & Ladders',
      steps: ['Choose a difficulty and the number of players, then roll the dice.', 'Tap each highlighted square to move your pawn one step at a time.', 'Climb a ladder or slide down a snake when you land on its end. Land exactly on square 100 to win!'],
      scene: '♟️ 9   🪜 10 → 91', question: 'You land on square 10 at the bottom of the giant ladder. Where should your pawn go?',
      choices: ['Square 91 at the top', 'Stay on square 10'], answer: 0,
      success: 'Up you go! Tap the highlighted square 91 to climb the ladder. Snakes work the other way, sliding down to the tail.'
    },
    'chess-club': {
      name: 'Chess Club',
      steps: ['Choose Computer or Two players. White goes first.', 'Tap your own piece, then a highlighted legal square. Each kind of piece moves differently.', 'Protect your king and try to checkmate the other king. Hint can help you choose a move.'],
      scene: '♙ ↑ □', question: 'A white pawn can take a first move straight forward into an empty square. Which direction?',
      choices: ['Backward', 'Forward'], answer: 1,
      success: 'Right! A pawn moves forward and captures diagonally. Try tapping other pieces to see their moves.'
    },
    'name-that-note': {
      name: 'Name That Note!',
      steps: ['Look at the note and the clef on the staff.', 'Tap its letter name, from A to G.', 'Check the answer, then tap Next Note for practice.'],
      staff: true, question: 'In treble clef, a note on the bottom line is which letter?',
      choices: ['E', 'G'], answer: 0,
      success: 'E! The treble clef lines from bottom to top are E, G, B, D, F.'
    },
    'play-that-note': {
      name: 'Play That Note!',
      steps: ['Look at the note and clef on the staff.', 'Find the matching piano key, including the octave and any sharp or flat.', 'Tap that key (or use the real-piano input when enabled), then try the next note.'],
      staff: true, question: 'This treble-clef note is E4. Which key should you play?',
      choices: ['G4', 'E4'], answer: 1,
      success: 'E4! Find the E right after the group of two black keys in that octave.'
    },
    'do-i-have-absolute-pitch': {
      name: 'Do I Have Absolute Pitch?',
      steps: ['Tap Play Pitch and listen carefully.', 'Choose the piano key you think matches the pitch. Replay it if needed.', 'Use Show Answer to learn the pitch, then tap Next Note.'],
      scene: '🔊 ♪ → 🎹', question: 'Imagine the pitch you just heard was C. Which key should you pick?',
      choices: ['C', 'F♯'], answer: 0,
      success: 'C! In the real game, listen first and work out the pitch without a label.'
    },
    'santas-gift-express': {
      name: 'Santa’s Gift Express',
      steps: ['Read the Christmas letter and choose every gift that matches the wishes. Tap a selected gift again to remove it, then deliver the gifts.', 'Visit Santa’s Gift Factory, choose a toy, and tap Make a gift to watch the elves build, decorate and wrap it.', 'In Santa’s Sack Sorter, tap List and drag only the listed toys into the sack. Let the other gifts pass.'],
      scene: '📜 Wish: a toy rocket     🚀 🧸     🎅', question: 'The list asks for a toy rocket. Which gift belongs in Santa’s sack?',
      choices: ['🚀 Toy rocket', '🧸 Teddy bear'], answer: 0,
      success: 'That is the right gift! Pack every toy on the list before Santa leaves.'
    },
    'piano-note-finder': {
      name: 'Piano Note Finder',
      steps: ['Tap Listen and allow microphone access.', 'Play one key on a real piano at a time.', 'Read the detected letter, octave and frequency on screen.'],
      scene: '🎹 → 🎙️ → A4', question: 'You want to see what note a piano key makes. What should you play?',
      choices: ['A whole chord of many notes', 'One note at a time'], answer: 1,
      success: 'One clear note works best! For example, an A4 near concert pitch is around 440 Hz.'
    }
  };

  // Some game-logic consumers use a deliberately minimal DOM (no page UI).
  // Only mount the tutorial when its actual opener is present.
  const opener = document.querySelector?.('button.arcade-example-open[data-example]');
  const example = opener && examples[opener.dataset?.example];
  if (!example) return;
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  const button = (className, text) => {
    const el = make('button', className, text);
    el.type = 'button';
    return el;
  };
  const dialog = make('dialog', 'arcade-example-dialog');
  dialog.id = 'arcade-example-dialog';
  dialog.setAttribute('aria-labelledby', 'arcade-example-title');
  const head = make('div', 'ax-heading');
  const titles = make('div', '');
  titles.append(make('div', 'ax-kicker', '✨ A LITTLE PRACTICE'));
  const title = make('h2', '', 'How to play');
  title.id = 'arcade-example-title';
  titles.append(title, make('div', 'ax-game', example.name));
  const close = button('ax-close', '×');
  close.setAttribute('aria-label', 'Close example');
  head.append(titles, close);
  const steps = make('ol', 'ax-steps');
  example.steps.forEach(step => steps.append(make('li', '', step)));
  const practice = make('section', 'ax-practice');
  practice.setAttribute('aria-label', 'Practice example');
  practice.append(make('h3', '', 'Try a little example!'));
  const scene = make('div', 'ax-scene');
  if (example.staff) {
    // Original, simplified treble staff with a note on the lowest line (E4).
    scene.innerHTML = '<svg viewBox="0 0 208 80" width="208" height="80" role="img" aria-label="Treble staff with a note on the bottom line"><g stroke="#645777" stroke-width="1.4"><path d="M12 17H196 M12 27H196 M12 37H196 M12 47H196 M12 57H196"/></g><text x="21" y="58" font-size="53" fill="#554276">𝄞</text><ellipse cx="132" cy="57" rx="8" ry="5.3" transform="rotate(-18 132 57)" fill="#554276"/><path d="M139 55V26" stroke="#554276" stroke-width="2.6"/></svg>';
  } else if (example.scene) {
    scene.textContent = example.scene;
  }
  if (example.scene || example.staff) practice.append(scene);
  practice.append(make('p', 'ax-question', example.question));
  const choices = make('div', 'ax-choices');
  const feedback = make('p', 'ax-feedback');
  feedback.setAttribute('role', 'status');
  feedback.setAttribute('aria-live', 'polite');
  const reset = button('ax-retry', '↻ Try again');
  const done = button('ax-done', 'Got it! Back to game');
  const footer = make('div', 'ax-footer');
  footer.append(reset, done);
  practice.append(choices, feedback);
  dialog.append(head, steps, practice, footer);
  document.body.append(dialog);

  let solved = false;
  let answerButtons = [];
  function respond(correct) {
    if (solved) return;
    solved = correct;
    feedback.dataset.result = correct ? 'yes' : 'no';
    feedback.textContent = correct ? example.success : 'Almost! Try another spot or answer.';
  }
  function buildBoard() {
    // Four black and four white stones. Only (5, 2) completes a line of five.
    const occupied = new Map([
      ['1,2', 'black'], ['2,2', 'black'], ['3,2', 'black'], ['4,2', 'black'],
      ['0,2', 'white'], ['1,1', 'white'], ['3,1', 'white'], ['4,3', 'white']
    ]);
    const board = make('div', 'ax-board');
    board.setAttribute('role', 'group');
    board.setAttribute('aria-label', 'Practice board, seven columns and five rows');
    for (let y = 0; y < 5; y++) {
      for (let x = 0; x < 7; x++) {
        const stone = occupied.get(x + ',' + y);
        const cell = button('ax-cell', '');
        cell.setAttribute('aria-label', (stone ? stone + ' stone' : 'Empty intersection') + ', row ' + (y + 1) + ', column ' + (x + 1));
        if (stone) {
          cell.dataset.stone = stone;
          cell.disabled = true;
        } else cell.addEventListener('click', () => {
          if (solved) return;
          if (x !== 5 || y !== 2) {
            respond(false);
            feedback.textContent = 'That spot is empty, but it would not make five. Look at the end of the black row!';
            return;
          }
          cell.dataset.stone = 'black';
          cell.setAttribute('aria-label', 'Black stone, row 3, column 6: winning move');
          for (let k = 1; k <= 5; k++) board.children[2 * 7 + k].classList.add('ax-win');
          respond(true);
        });
        board.append(cell);
      }
    }
    choices.append(board);
  }
  function startExample() {
    solved = false;
    feedback.textContent = '';
    delete feedback.dataset.result;
    choices.replaceChildren();
    answerButtons = [];
    if (example.board) {
      buildBoard();
    } else {
      example.choices.forEach((label, index) => {
        const choice = button('ax-choice', label);
        choice.addEventListener('click', () => {
          if (solved) return;
          const correct = index === example.answer;
          answerButtons.forEach(other => delete other.dataset.result);
          choice.dataset.result = correct ? 'yes' : 'no';
          respond(correct);
        });
        choices.append(choice);
        answerButtons.push(choice);
      });
    }
  }
  opener.addEventListener('click', () => {
    startExample();
    if (!dialog.open) dialog.showModal();
  });
  close.addEventListener('click', () => dialog.close());
  done.addEventListener('click', () => dialog.close());
  reset.addEventListener('click', () => {
    startExample();
    choices.querySelector('button:not(:disabled)')?.focus();
  });
  // Avoid sending practice key/click input to global game shortcuts.
  for (const event of ['keydown', 'keyup', 'click', 'pointerdown', 'pointerup']) {
    dialog.addEventListener(event, e => e.stopPropagation());
  }
  dialog.addEventListener('close', () => opener.focus());
})();
