let btns = document.querySelectorAll(".btn");
let chose = document.querySelectorAll(".player");
let startbtn = document.getElementById("start-btn");
let restartbtn = document.getElementById("restart-btn");
let result = document.querySelector("#result");
const span = document.querySelector("#result span");

let player1 = "";
let player2 = "";
let chosebtn = false;
let turn = true;
let start = false;

restartbtn.addEventListener("click", stratnewgame);
startbtn.addEventListener("click", stratnewgame);

const pattrens = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

btns.forEach((btn) => (btn.disabled = true));

if (start) {
  choseplayer();
}

function choseplayer() {
  chose.forEach((player) => {
    player.addEventListener(
      "click",
      () => {
        if (player1 == "") {
          player1 = player.textContent;
          console.log(player1);
        } else {
          player2 = player.textContent;
          console.log(player2);
        }
        chosebtn = true;
        enablebuttons();
      },
      { once: true }
    );
  });
}

function enablebuttons() {
  if (player1 && player2) {
    btns.forEach((btn) => (btn.disabled = false));
  }
}

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    console.log("box was clicked ");
    if (!chosebtn) {
      console.log("please select both players before playing !!");
      return;
    }

    if (!btn.innerHTML && player1 && player2) {
      if (turn) {
        btn.innerHTML = player1;
      } else {
        btn.innerHTML = player2;
        btn.style.color = "white";
      }
      turn = !turn;
      btn.disabled = true;

      checkwinner();
    }
  });
});

function checkwinner() {
  let count = 0;

  btns.forEach((btn) => {
    if (btn.innerText !== "") {
      count++;
    }
  });

  for (let pattern of pattrens) {
    // console.log(btns[pattern[0]].innerText , btns[pattern[1]] , btns[pattern[2]])
    const pos1 = btns[pattern[0]].innerText;
    const pos2 = btns[pattern[1]].innerText;
    const pos3 = btns[pattern[2]].innerText;

    // console.log(pos1 , pos2 , pos3)
    if (!pos1 == "" && !pos2 == "" && !pos3 == "") {
      if (pos1 == pos2 && pos2 == pos3) {
        console.log("winner", pos1);
        displaymessage(`congratulations ! player  ${pos1} is won the game `);
        return;
      }
    }
  }

  if (count == btns.length) {
    displaymessage("😐 It's a Tie! No one wins.");
  }
}

function displaymessage(winner) {
  result.style.display = "block";
  span.innerText = `${winner}`;

  disabledboxes();
}

const disabledboxes = () => {
  for (let box of btns) {
    box.disabled = "true";
  }
};

function stratnewgame() {
  chosebtn = false;
  turn = true;
  btns.forEach((btn) => (btn.disabled = true));
  btns.forEach((box) => (box.innerHTML = ""));
  player1 = "";
  player2 = "";
  choseplayer();
  result.style.display = "none";
}
