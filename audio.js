const audioContext = new (window.AudioContext || window.webkitAudioContext)();

export function beep(freq,duration){

    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();

    osc.frequency.value = freq;
    osc.type = "square";

    osc.connect(gain);
    gain.connect(audioContext.destination);

    osc.start();

    gain.gain.setValueAtTime(0.1,audioContext.currentTime);

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + duration
    );

    osc.stop(audioContext.currentTime + duration);
}