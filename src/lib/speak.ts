// Озвучка английских слов и фраз через браузерный SpeechSynthesis.
// Используется в уроках A0 и в «Словаре A0».

export function speakWord(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return;
  }
  try {
    const synth = window.speechSynthesis;
    synth.cancel();
    // Одиночные заглавные буквы многие голоса читают как «capital A», поэтому отправляем их в нижнем регистре.
    const spokenText = /^[A-Za-z]$/.test(text) ? text.toLowerCase() : text;
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = "en-US";
    utterance.rate = 0.85;
    const voices = synth.getVoices();
    const english =
      voices.find((voice) => voice.lang === "en-US" && /Google|Samantha|Alex|Daniel/i.test(voice.name)) ??
      voices.find((voice) => voice.lang.startsWith("en-US")) ??
      voices.find((voice) => voice.lang.startsWith("en"));
    if (english) {
      utterance.voice = english;
    }
    synth.speak(utterance);
  } catch {
    // озвучка не критична — текст и транскрипция остаются на экране
  }
}
