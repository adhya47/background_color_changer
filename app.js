const root = document.getElementById("root");
const btns = document.querySelectorAll(".button");
btns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (e.target.classList.contains("pink")) {
      root.style.backgroundColor = "pink";
    }
    if (e.target.classList.contains("blue")) {
      root.style.backgroundColor = "blue";
    }
    if (e.target.classList.contains("red")) {
      root.style.backgroundColor = "red";
    }
    if (e.target.classList.contains("orange")) {
      root.style.backgroundColor = "orange";
    }
    if (e.target.classList.contains("green")) {
      root.style.backgroundColor = "green";
    }
    if (e.target.classList.contains("yellow")) {
      root.style.backgroundColor = "yellow";
    }
  });
});
