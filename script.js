function getTagFromMood(input) {
  if (input.includes("happy")) return "happiness";
  if (input.includes("sad")) return "inspirational";
  if (input.includes("angry")) return "wisdom";
  if (input.includes("love")) return "love";
  if (input.includes("tired")) return "motivational";
  return "inspirational";
}
async function getQuote(tag) {
   try {
    let res = await fetch(`https://api.api-ninjas.com/v1/quotes?category=${category}`, {
      headers: {
        'X-Api-Key': "your api key"
      }
    });

    let data = await res.json();
    return `"${data[0].quote}" — ${data[0].author}`;
  } catch {
    return "Stay strong 💪";
  }
}
function showResult(emojiText, quoteText) {
  let emoji = document.getElementById("emoji");
  let quote = document.getElementById("quote");

  emoji.classList.remove("show");
  quote.classList.remove("show");

  setTimeout(() => {
    emoji.innerText = emojiText;
    quote.innerText = quoteText;

    emoji.classList.add("show");
    quote.classList.add("show");
  }, 200);
}
async function detectMood() {
  let input = document.getElementById("moodInput").value.toLowerCase();

  let emoji = "🤔";

  if (input.includes("happy")) emoji = "😄";
  else if (input.includes("sad")) emoji = "😢";
  else if (input.includes("angry")) emoji = "😡";
  else if (input.includes("love")) emoji = "❤️";
  else if (input.includes("tired")) emoji = "😴";

  let tag = getTagFromMood(input);

  let quote = await getQuote(tag);

  showResult(emoji, quote);
}
function startVoice() {
  let recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

  recognition.onresult = function(event) {
    let text = event.results[0][0].transcript;
    document.getElementById("moodInput").value = text;
    detectMood();
  };

  recognition.start();
}