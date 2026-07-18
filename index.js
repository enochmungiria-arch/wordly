
 
const API = "https://api.dictionaryapi.dev/api/v2/entries/en/";
 
const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const result = document.getElementById("result");
const themeToggle = document.getElementById("themeToggle");
const savedList = document.getElementById("savedList");
 
let saved = JSON.parse(localStorage.getItem("savedWords")) || [];
 
function renderSaved() {
  savedList.innerHTML = "";
  saved.forEach((word) => {
    const li = document.createElement("li");
    li.textContent = word;
    li.addEventListener("click", () => lookup(word));
    savedList.appendChild(li);
  });
}
 
function saveWord(word) {
  if (!saved.includes(word)) {
    saved.push(word);
    localStorage.setItem("savedWords", JSON.stringify(saved));
    renderSaved();
  }
}
 
async function lookup(word) {
  result.innerHTML = "Loading...";
 
  try {
    const res = await fetch(API + word);
    if (!res.ok) {
      result.innerHTML = `<p class="error">Word not found.</p>`;
      return;
    }
 
    const data = await res.json();
    const entry = data[0];
 
    let html = `<h2>${entry.word}</h2>`;
    html += `<p>${entry.phonetic || ""}</p>`;
 
    const audio = entry.phonetics.find((p) => p.audio);
    if (audio) {
      html += `<button onclick="new Audio('${audio.audio}').play()">Play Sound</button>`;
    }
 
    entry.meanings.forEach((meaning) => {
      html += `<p><strong>${meaning.partOfSpeech}</strong></p><ul>`;
      meaning.definitions.slice(0, 3).forEach((def) => {
        html += `<li>${def.definition}</li>`;
      });
      html += `</ul>`;
    });
 
    html += `<button id="saveBtn">Save Word</button>`;
    result.innerHTML = html;
 
    document.getElementById("saveBtn").addEventListener("click", () => {
      saveWord(entry.word);
    });
  } catch (err) {
    result.innerHTML = `<p class="error">Something went wrong. Try again.</p>`;
  }
}
 
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const word = input.value.trim();
  if (word) lookup(word);
});
 
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
 
renderSaved();