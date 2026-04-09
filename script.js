// ===== LOADER =====
window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});

// ===== DARK MODE TOGGLE =====
document.getElementById("toggleMode").onclick = () => {
  document.body.classList.toggle("light");
};

// ===== MATCH GENERATOR =====
function generateMatch() {
  const teams = ["XSpark", "Soul", "GodLike", "Blind"];

  let t1 = teams[Math.floor(Math.random() * teams.length)];
  let t2 = teams[Math.floor(Math.random() * teams.length)];

  while (t1 === t2) {
    t2 = teams[Math.floor(Math.random() * teams.length)];
  }

  let s1 = Math.floor(Math.random() * 20);
  let s2 = Math.floor(Math.random() * 20);

  document.getElementById("team1").innerText = t1;
  document.getElementById("team2").innerText = t2;
  document.getElementById("score1").innerText = s1;
  document.getElementById("score2").innerText = s2;

  let winnerText = "";

  if (s1 > s2) {
    winnerText = t1 + " Wins! 🏆";
  } else if (s2 > s1) {
    winnerText = t2 + " Wins! 🏆";
  } else {
    winnerText = "It's a Draw 🤝";
  }

  document.getElementById("winner").innerText = winnerText;

}