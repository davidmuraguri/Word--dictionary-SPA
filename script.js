const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");
const result = document.getElementById("result");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const word = input.value.trim();

  if (!word) {
    showError("Please enter a word.");
    return;
  }

  fetchWord(word);
});

async function fetchWord(word) {
  result.innerHTML = "Loading...";

  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);

    if (!response.ok) {
      throw new Error("Word not found");
    }

    const data = await response.json();
    displayWord(data[0]);

  } catch (error) {
    showError(error.message);
  }
}

function displayWord(data) {
  const word = data.word;
  const phonetic = data.phonetic || "N/A";

  const meanings = data.meanings[0];
  const definition = meanings.definitions[0].definition;
  const example = meanings.definitions[0].example || "No example available";
  const partOfSpeech = meanings.partOfSpeech;

  const audio = data.phonetics.find(p => p.audio)?.audio;

  result.innerHTML = `
    <div class="result-card">
      <p class="word">${word}</p>
      <p>${phonetic}</p>
      <p class="part-of-speech">${partOfSpeech}</p>
      <p><strong>Definition:</strong> ${definition}</p>
      <p><strong>Example:</strong> ${example}</p>
      ${
        audio 
        ? `<button class="audio-btn" onclick="playAudio('${audio}')">🔊 Play Audio</button>`
        : `<p>No audio available</p>`
      }
    </div>
  `;
}

function playAudio(src) {
  const audio = new Audio(src);
  audio.play();
}

function showError(message) {
  result.innerHTML = `<p class="error">${message}</p>`;
}