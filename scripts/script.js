document.querySelectorAll("li").forEach((li) => {
  li.addEventListener("click", () => {
    li.classList.toggle("done");
  });
});

const img = document.querySelector("img");

img.addEventListener("click", () => {
  img.getAttribute("src") === "./images/firefox-icon.png"
    ? img.setAttribute("src", "./images/firefox-icon2.png")
    : img.setAttribute("src", "./images/firefox-icon.png");
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Mozilla is cool, ${myName}`;
  }
}

if (!localStorage.getItem("name")) {
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Mozilla is cool, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
});
