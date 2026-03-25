



// Joke Generator Homework Hints
// Use this file as a guide, not as a full answer.

// 1. Select the elements you need from the page
const resultText = document.getElementById("result");
const statusText = document.getElementById("status");
const button = document.getElementById("jokebutton");

// 2. Create an async function that gets data from the API
async function getData() {
  statusText.textContent = "Loading...";
  resultText.textContent = "";

  if (button) {
    button.disabled = true;
    button.textContent = "Loading...";
  }

  const response = await fetch("https://v2.jokeapi.dev/joke/Miscellaneous,Dark,Pun,Spooky?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single");
  const data = await response.json();

  console.log("Full API response:", data);

  resultText.textContent = data.joke;
  statusText.textContent = "Joke loaded.";

  if (button) {
    button.disabled = false;
    button.textContent = "Generate A Joke";
  }
}

if (button) {
  button.addEventListener("click", getData);
}