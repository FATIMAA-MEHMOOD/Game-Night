
let page = document.body.dataset.page;
let user = localStorage.getItem("gameUser");
document.getElementById("menu").style.display = user ? "block" : "none";
if (page !== "login" && !user) {
  window.location.href = "index.html";
}


let loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("username").value;
    localStorage.setItem("gameUser", name);

    window.location.href = "home.html";
  });
}


let welcome = document.getElementById("welcome");
if (welcome) {
  welcome.textContent = "Welcome, " + user + "! What shall we play?";
}


function logout() {
  localStorage.removeItem("gameUser");
  window.location.href = "index.html";
}

let luckyForm = document.getElementById("luckyForm");

if (luckyForm) {
  luckyForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let number = Number(document.getElementById("number").value);
    let pick = number % 10;

    let games = [
      "ludo", "carrom", "chess", "snakes", "charades",
      "cricket", "football", "pithu", "badminton", "hide"
    ];

    window.location.href = "game.html?game=" + games[pick];
  });
}


let gameName = document.getElementById("gameName");

if (gameName) {
  let game = new URLSearchParams(window.location.search).get("game");

  let titles = {
    ludo: ["Ludo"],
    carrom: ["Carrom"],
    chess: ["Chess"],
    snakes: ["Snakes and Ladders"],
    charades: ["Charades"],
    cricket: ["Cricket"],
    football: ["Football"],
    pithu: ["Pithu Garam"],
    badminton: ["Badminton"],
    hide: ["Hide and Seek"]
  };

  
  let rules = document.getElementsByClassName("rules");
  for (let i = 0; i < rules.length; i++) {
    rules[i].style.display = "none";
  }

  if (titles[game]) {
    gameName.textContent = titles[game][0];
    document.getElementById(game).style.display = "block";
  }

}

  let scoreForm = document.getElementById("scoreForm");
if(scoreForm){
scoreForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name1 = document.getElementById("name1").value;
let name2 = document.getElementById("name2").value;

let score1 = Number(document.getElementById("score1").value);
let score2 = Number(document.getElementById("score2").value);

let bestScore = -1;
let winner = "";
let tie = false;
let mistake = false;

if (name1 === "" || name2 === "" ||
    document.getElementById("score1").value === "" ||document.getElementById("score2").value === "" ||
    score1 < 0 || score2 < 0 ) {

  mistake = true;
}

else if (score1 > score2) {
    bestScore = score1;
    winner = name1;
}
else if (score2 > score1) {
    bestScore = score2;
    winner = name2;
}
else {
    bestScore = score1;
    tie = true;
}

let result = document.getElementById("result");

    if (mistake) {
      result.textContent = "Please fill every name and a valid score!";
      result.className = "error";
    } else if (tie) {
      result.textContent = "It is a tie at " + bestScore + " points!";
      result.className = "success";
    } else {
      result.textContent = winner + " wins with " + bestScore + " points!";
      result.className = "success";

  
    }
  });}

