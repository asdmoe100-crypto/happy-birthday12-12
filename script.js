var MESSAGE = "كل سنة وأنتي طيبة يا مريومة ويارب تكون سنة حلوة عليكي بكل تفاصيلها و مليانة فرحة ونجاح وراحة بال وتحققي فيها كل اللي بتتمنيه أتمنى تفضلي دايما مبسوطة و سعيدة وتكون أيامك الجاية أجمل بكتير من اللي فاتت عيد ميلاد سعيد و تشوفي البراند الهودي انجح برند ف مصر 😂😂❤️";
var COLORS = ["#ff5fa2", "#ffd24d", "#4dd0e1", "#9a7bff", "#7be07b", "#ff8a4d", "#ffffff"];
var body = document.body;

// الخلفية: نجوم + فقاعات ضوء + قلوب
(function () {
  var sky = document.getElementById("sky");
  for (var i = 0; i < 45; i++) {
    var s = document.createElement("i");
    s.className = "star";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDelay = Math.random() * 2.5 + "s";
    sky.appendChild(s);
  }
  for (var k = 0; k < 12; k++) {
    var b = document.createElement("i");
    var size = 30 + Math.random() * 70;
    b.className = "bokeh";
    b.style.width = b.style.height = size + "px";
    b.style.left = Math.random() * 100 + "%";
    b.style.animationDuration = 10 + Math.random() * 10 + "s";
    b.style.animationDelay = Math.random() * 10 + "s";
    sky.appendChild(b);
  }
  for (var j = 0; j < 14; j++) {
    var h = document.createElement("span");
    h.className = "heart";
    h.textContent = ["💖", "✨", "🎈", "💕"][j % 4];
    h.style.left = Math.random() * 100 + "%";
    h.style.animationDuration = 7 + Math.random() * 7 + "s";
    h.style.animationDelay = Math.random() * 7 + "s";
    sky.appendChild(h);
  }
})();

// البالونات + كونفتي بيقع في الخلفية
function balloons() {
  document.querySelectorAll(".balloon,.fall").forEach(function (e) { e.remove(); });
  for (var i = 0; i < 22; i++) {
    var b = document.createElement("div");
    b.className = "balloon";
    b.style.left = Math.random() * 94 + "%";
    b.style.setProperty("--w", 42 + Math.random() * 30 + "px");
    b.style.setProperty("--c", COLORS[i % COLORS.length]);
    b.style.setProperty("--d", 6 + Math.random() * 6 + "s");
    b.style.setProperty("--delay", Math.random() * 3 + "s");
    document.body.appendChild(b);
  }
  for (var j = 0; j < 30; j++) {
    var f = document.createElement("div");
    f.className = "fall";
    f.style.left = Math.random() * 100 + "%";
    f.style.setProperty("--c", COLORS[j % COLORS.length]);
    f.style.setProperty("--d", 4 + Math.random() * 4 + "s");
    f.style.setProperty("--delay", Math.random() * 4 + "s");
    document.body.appendChild(f);
  }
}

// الفرقعة
function pop() {
  var f = document.createElement("div");
  f.className = "flash";
  document.body.appendChild(f);
  setTimeout(function () { f.remove(); }, 700);
  for (var i = 0; i < 90; i++) {
    var c = document.createElement("div");
    var a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 320;
    c.className = "confetti";
    c.style.setProperty("--c", COLORS[i % COLORS.length]);
    c.style.setProperty("--dx", Math.cos(a) * d + "px");
    c.style.setProperty("--dy", Math.sin(a) * d + 80 + "px");
    c.style.setProperty("--r", Math.random() * 900 - 450 + "deg");
    c.addEventListener("animationend", function () { this.remove(); });
    document.body.appendChild(c);
  }
}

document.querySelectorAll(".btn[data-step]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var n = btn.getAttribute("data-step");
    body.classList.add("s" + n);
    btn.classList.add("done");
    if (n === "4") {
      body.classList.add("party");
      balloons();
      pop();
      setTimeout(pop, 700);
      setTimeout(function () {
        document.getElementById("msg").textContent = MESSAGE;
        document.getElementById("modal").classList.add("open");
      }, 1800);
    }
  });
});
document.getElementById("close").addEventListener("click", function () {
  document.getElementById("modal").classList.remove("open");
});
