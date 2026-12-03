import chess from '../assets/activities/hero-chess.jpg';
import boardGames from '../assets/activities/board-games.jpg';
import charades from '../assets/activities/charades.jpg';
import pingPong from '../assets/activities/ping-pong.jpg';
import darts from '../assets/activities/darts.jpg';
import frisbee from '../assets/activities/frisbee.jpg';
import cornhole from '../assets/activities/cornhole.jpg';
import hiking from '../assets/activities/hiking.jpg';
import poker from '../assets/activities/poker.jpg';
import solitaire from '../assets/activities/solitaire.jpg';
import uno from '../assets/activities/uno.jpg';
import minecraft from '../assets/activities/minecraft.jpg';
import marioKart from '../assets/activities/mario-kart.jpg';
import sports from '../assets/activities/sports.jpg';
import running from '../assets/activities/running.jpg';
import yoga from '../assets/activities/yoga.jpg';
import creative from '../assets/activities/creative.jpg';
import pictionary from '../assets/activities/pictionary.jpg';
import jigsawPuzzle from '../assets/activities/jigsaw-puzzle.jpg';
import sudoku from '../assets/activities/sudoku.jpg';
import escapeRoomKit from '../assets/activities/escape-room-kit.jpg';
import ticketToRide from '../assets/activities/ticket-to-ride.jpg';

export const activityPhotos = new Map([
  ['Chess', { src: chess, alt: 'Wooden chess pieces arranged on a chessboard' }],
  ['Catan', { src: boardGames, alt: 'Settlements, roads, and dice on a Catan board' }],
  // https://peopleofplay.com/blog/charades-parade
  ["Charades", { src: charades, alt: "People acting out clues during a game of charades" }],
  // https://fowlingwarehouse.com/minneapolis/events/ping-pong-tournament-thursdays/
  ["Ping Pong", { src: pingPong, alt: "A player holding a paddle and an orange ball at a ping-pong table" }],
  // https://my-best.com/1453
  ["Darts", { src: darts, alt: "A round dartboard with six darts" }],
  // https://forum-vit.blogspot.com/2013/07/blog-post_31.html
  ["Frisbee", { src: frisbee, alt: "A blue flying disc used for Frisbee" }],
  // https://vaikudziaugsmas.lt/product/kukuruzu-futbolas-cornhole-nuoma/
  ["Cornhole", { src: cornhole, alt: "Cornhole boards and beanbags set up for play" }],
  // https://www.callingforthewild.com/hiking-etiquette-or-how-to-have-good-manners-on-the-trails/
  ["Hiking", { src: hiking, alt: "Two hikers near a lake" }],
  // https://fratz-poker.com/access/
  ["Poker", { src: poker, alt: "Poker chips and cards on a game table" }],
  // https://www.jupiterscientific.org/sciinfo/AnIllustrativeGame.html
  ["Solitaire", { src: solitaire, alt: "A Klondike solitaire game with seven columns of cards" }],
  // https://aurednik.de/de/uno-p82859/
  ["Uno", { src: uno, alt: "A hand of colorful Uno cards next to a draw pile" }],
  // https://learn.microsoft.com/en-us/minecraft/creator/documents/featurestaxonomy?view=minecraft-bedrock-stable
  ["Minecraft", { src: minecraft, alt: "A savanna biome with block terrain and trees in Minecraft" }],
  // https://www.nintendo.com/us/store/products/mario-kart-8-deluxe-switch/
  ["Mario Kart", { src: marioKart, alt: "Official Mario Kart 8 Deluxe artwork with Mario racing on Rainbow Road" }],
  // https://www.pexels.com/photo/outdoor-basketball-game-among-young-adults-37429880/
  ["Basketball", { src: sports, alt: "People playing basketball on an outdoor court" }],
  // https://www.centralpark.com/things-to-do/sports/running/
  ["Running", { src: running, alt: "A runner following a Central Park path lined with spring blossoms" }],
  // https://nutritionsource.hsph.harvard.edu/yoga/
  ["Yoga", { src: yoga, alt: "A group practicing yoga on mats in a studio" }],
  // https://publish.illinois.edu/commonsknowledge/2022/10/28/drawing-people-practicing-the-human-figure-with-open-resources/
  ["Sketching", { src: creative, alt: "A person sketching a human figure on a sheet of paper" }],
  // https://icebreakerideas.com/pictionary-game/
  ["Pictionary", { src: pictionary, alt: "Illustration of players guessing a drawing on an easel" }],
  // https://commons.wikimedia.org/wiki/File:Jigsaw_puzzle_01_by_Scouten.jpg
  ["Jigsaw Puzzle", { src: jigsawPuzzle, alt: "A person fitting pieces together on a wooden table", source: "https://commons.wikimedia.org/wiki/File:Jigsaw_puzzle_01_by_Scouten.jpg", credit: { name: "Björn Larsson", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" } }],
  // https://zena.aktualne.cz/sudoku/r~4e5ea122c73311eda3c0ac1f6b220ee8
  ["Sudoku", { src: sudoku, alt: "A pencil resting on a printed Sudoku grid" }],
  // https://mysterylocks.com/products/the-alchemists-box-printable-escape-room
  ["Escape Room Kit", { src: escapeRoomKit, alt: "Printed clues and puzzles from a tabletop escape room kit" }],
  // https://goodbuygear.com/products/days-of-wonder-ticket-to-ride
  ["Ticket to Ride", { src: ticketToRide, alt: "A Ticket to Ride game board set up with cards and train pieces" }],
]);
