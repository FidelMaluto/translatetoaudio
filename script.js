const voiceSelect = document.getElementById('voiceSelect');
let voices = [];

function loadVoices() {
    voices = speechSynthesis.getVoices();
    voiceSelect.innerHTML = '';

    voices.forEach((voice, i) => {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = voice.name + ' (' + voice.lang + ')';
        voiceSelect.appendChild(option);
    });
}

speechSynthesis.onvoiceschanged = loadVoices;

function falar() {
    const text = document.getElementById('text').value;
    const rate = document.getElementById('rate').value;
    const pitch = document.getElementById('pitch').value;

    if (text.trim() === '') {
        alert('Digite algum texto!');
        return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voices[voiceSelect.value];
    utterance.rate = rate;
    utterance.pitch = pitch;

    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
}

function pausar() {
    speechSynthesis.pause();
}

function parar() {
    speechSynthesis.cancel();
}
