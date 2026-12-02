const textInput = document.getElementById("textInput");
const characterCount = document.getElementById("characterCount");
const wordCount = document.getElementById("wordCount");
const sentenceCount = document.getElementById("sentenceCount");
const clearBtn = document.getElementById("clearBtn");

function updateCounts() {
    const text = textInput.value;

    // Count characters, including spaces
    characterCount.textContent = text.length;

    // Count words
    const trimmedText = text.trim();
    const words = trimmedText === "" ? [] : trimmedText.split(/\s+/);
    wordCount.textContent = words.length;

    // Count sentences
    const sentences = trimmedText === ""
        ? []
        : trimmedText.split(/[.!?]+/).filter(sentence => sentence.trim() !== "");

    sentenceCount.textContent = sentences.length;
}

// Update counts whenever the user types
textInput.addEventListener("input", updateCounts);

// Clear the text and reset all counts
clearBtn.addEventListener("click", function() {
    textInput.value = "";
    updateCounts();
});
