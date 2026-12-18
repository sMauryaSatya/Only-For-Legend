var ig = document.getElementById("igBtn"), msg = document.getElementById("msg");
ig.addEventListener("click", function (e) {
  var user = (window.CONFIG && window.CONFIG.instagram || "").replace(/^@/, "").trim();
  if (!user) {
    e.preventDefault();
    msg.textContent = "Instagram username abhi set nahi hai. config.js mein instagram daalna baaki hai.";
    return;
  }
  ig.href = "https://ig.me/m/" + encodeURIComponent(user);
  ig.target = "_blank";
  ig.rel = "noopener";
});
