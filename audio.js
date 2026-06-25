/**
 * The Shadow Detective - Procedural Sound Engine
 * Powered by Web Audio API
 */

class SoundEngine {
    constructor() {
        this.ctx = null;
        this.ambientOsc1 = null;
        this.ambientOsc2 = null;
        this.ambientFilter = null;
        this.ambientGain = null;
        
        this.windNoise = null;
        this.windFilter = null;
        this.windGain = null;
        
        this.padOscs = [];
        this.padGain = null;
        this.padFilter = null;
        
        this.isMuted = false;
        this.isInitialized = false;
        this.currentMode = 'none'; // 'mansion', 'resolution', 'none'
        
        this.chordSequence = [
            [130.81, 164.81, 196.00, 261.63], // C3, E3, G3, C4 (C Major - Peaceful)
            [174.61, 220.00, 261.63, 349.23], // F3, A3, C4, F4 (F Major - Heartfelt)
            [146.83, 174.61, 220.00, 293.66], // D3, F3, A3, D4 (D minor - Reflective)
            [196.00, 246.94, 293.66, 392.00]  // G3, B3, D4, G4 (G Major - Hopeful)
        ];
        
        this.chordTimer = null;
        this.sweepWindTimer = null;
        this.sweepPadTimer = null;
        this.chimeTimer = null;
        this.activeChimes = []; // Keep track of active chime nodes to clear them on reset
        
        this.currentChordIndex = 0;
    }

    init() {
        if (this.isInitialized) return;
        
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) {
            console.warn("Web Audio API is not supported in this browser.");
            return;
        }
        
        this.ctx = new AudioContextClass();
        this.isInitialized = true;
        console.log("Audio Context initialized successfully.");
    }

    // Helper to resume audio context if suspended (browser autoplay policy)
    async ensureContext() {
        this.init();
        if (this.ctx && this.ctx.state === 'suspended') {
            await this.ctx.resume();
        }
    }

    // Play high pass noise click (dossier open or menu click)
    async playClick() {
        await this.ensureContext();
        if (this.isMuted || !this.ctx) return;

        const now = this.ctx.currentTime;
        
        // Audio Buffer for noise
        const bufferSize = this.ctx.sampleRate * 0.05; // 50ms click
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noiseNode = this.ctx.createBufferSource();
        noiseNode.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(1500, now);

        const gainNode = this.ctx.createGain();
        gainNode.gain.setValueAtTime(0.08, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

        noiseNode.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        noiseNode.start(now);
    }

    // Play footstep double tap (short low-pass noise clicks)
    async playFootstep() {
        await this.ensureContext();
        if (this.isMuted || !this.ctx) return;

        const makeSingleStep = (time, volume) => {
            const bufferSize = this.ctx.sampleRate * 0.12; // 120ms step
            const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }

            const noise = this.ctx.createBufferSource();
            noise.buffer = buffer;

            const filter = this.ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(180, time);
            filter.Q.setValueAtTime(4, time);

            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(volume, time);
            gain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);

            noise.connect(filter);
            filter.connect(gain);
            gain.connect(this.ctx.destination);

            noise.start(time);
        };

        const now = this.ctx.currentTime;
        // Step 1: Left foot
        makeSingleStep(now, 0.14);
        // Step 2: Right foot (slightly later, lower volume/frequency variation)
        makeSingleStep(now + 0.32, 0.10);
    }

    // Play Mansion Ambient (audible hum, sweeping wind, and echoing chimes)
    async startMansionAmbient() {
        await this.ensureContext();
        if (this.currentMode === 'mansion') return;
        this.stopAllAmbient();
        this.currentMode = 'mansion';
        
        if (this.isMuted || !this.ctx) return;

        const now = this.ctx.currentTime;

        // --- Low-Mid Hum (110Hz to be clearly audible on phone/laptop speakers) ---
        this.ambientGain = this.ctx.createGain();
        this.ambientGain.gain.setValueAtTime(0.0, now);
        this.ambientGain.gain.linearRampToValueAtTime(0.15, now + 2.0); // Fade in

        this.ambientFilter = this.ctx.createBiquadFilter();
        this.ambientFilter.type = 'lowpass';
        // Raised to 250Hz so the first harmonics are allowed through, making it audible
        this.ambientFilter.frequency.setValueAtTime(250, now);

        this.ambientOsc1 = this.ctx.createOscillator();
        this.ambientOsc1.type = 'triangle'; // Warmer wave, better harmonics
        this.ambientOsc1.frequency.setValueAtTime(110.00, now); // A2 (Audible)

        this.ambientOsc2 = this.ctx.createOscillator();
        this.ambientOsc2.type = 'sine';
        this.ambientOsc2.frequency.setValueAtTime(110.50, now); // Detune

        this.ambientOsc1.connect(this.ambientFilter);
        this.ambientOsc2.connect(this.ambientFilter);
        this.ambientFilter.connect(this.ambientGain);
        this.ambientGain.connect(this.ctx.destination);

        this.ambientOsc1.start(now);
        this.ambientOsc2.start(now);

        // --- Sweeping Wind Noise ---
        const bufferSize = this.ctx.sampleRate * 2.0; 
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            data[i] = (lastOut * 0.95 + white * 0.05);
            lastOut = data[i];
        }

        this.windNoise = this.ctx.createBufferSource();
        this.windNoise.buffer = buffer;
        this.windNoise.loop = true;

        this.windFilter = this.ctx.createBiquadFilter();
        this.windFilter.type = 'bandpass';
        this.windFilter.Q.setValueAtTime(2.0, now);

        this.windGain = this.ctx.createGain();
        this.windGain.gain.setValueAtTime(0.0, now);
        this.windGain.gain.linearRampToValueAtTime(0.04, now + 3.0); 

        this.windNoise.connect(this.windFilter);
        this.windFilter.connect(this.windGain);
        this.windGain.connect(this.ctx.destination);
        this.windNoise.start(now);

        // Sweeping wind filter
        const sweepWind = () => {
            if (this.currentMode !== 'mansion' || !this.windFilter || this.isMuted) return;
            const time = this.ctx.currentTime;
            const targetFreq = 250 + Math.random() * 350; 
            const duration = 4.0 + Math.random() * 4.0;
            this.windFilter.frequency.exponentialRampToValueAtTime(targetFreq, time + duration);
            this.sweepWindTimer = setTimeout(sweepWind, duration * 1000);
        };
        sweepWind();

        // --- Periodic Echoey Mansion Chime (Active playing music) ---
        const playMansionChime = () => {
            if (this.currentMode !== 'mansion' || this.isMuted || !this.ctx) return;
            
            const time = this.ctx.currentTime;
            // Pentatonic minor chimes for dark, mysterious vibe (A4, C5, D5, E5, G5)
            const chimes = [440.00, 523.25, 587.33, 659.25, 783.99]; 
            const freq = chimes[Math.floor(Math.random() * chimes.length)];
            
            const osc = this.ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, time);
            
            const oscGain = this.ctx.createGain();
            oscGain.gain.setValueAtTime(0, time);
            oscGain.gain.linearRampToValueAtTime(0.02, time + 0.3); // Soft volume
            oscGain.gain.exponentialRampToValueAtTime(0.0001, time + 4.5); // Slow ring-out
            
            // Reverb/Delay effect node for chimes
            const delayNode = this.ctx.createDelay();
            delayNode.delayTime.value = 0.45; // 450ms echo
            
            const feedbackNode = this.ctx.createGain();
            feedbackNode.gain.value = 0.45; // Moderate echo feedback
            
            osc.connect(oscGain);
            oscGain.connect(this.ctx.destination);
            
            // Connect delay line
            oscGain.connect(delayNode);
            delayNode.connect(feedbackNode);
            feedbackNode.connect(delayNode); // feedback loop
            feedbackNode.connect(this.ctx.destination);
            
            osc.start(time);
            osc.stop(time + 5.0);
            
            // Track this chime node to stop it on reset
            const chimeObj = { osc, gain: oscGain };
            this.activeChimes.push(chimeObj);
            
            setTimeout(() => {
                const idx = this.activeChimes.indexOf(chimeObj);
                if (idx !== -1) {
                    this.activeChimes.splice(idx, 1);
                }
            }, 5000);
            
            // Schedule next chime in 5 to 9 seconds
            this.chimeTimer = setTimeout(playMansionChime, 5000 + Math.random() * 4000);
        };
        
        // Start chimes slightly delayed
        this.chimeTimer = setTimeout(playMansionChime, 1500);
    }

    // Play Uplifting Healing Chords for the Resolution Screen
    async startResolutionAmbient() {
        await this.ensureContext();
        if (this.currentMode === 'resolution') return;
        this.stopAllAmbient();
        this.currentMode = 'resolution';

        if (this.isMuted || !this.ctx) return;

        const now = this.ctx.currentTime;

        // Main Pad Gain & Filter
        this.padGain = this.ctx.createGain();
        this.padGain.gain.setValueAtTime(0.0, now);
        this.padGain.gain.linearRampToValueAtTime(0.25, now + 2.0); 

        this.padFilter = this.ctx.createBiquadFilter();
        this.padFilter.type = 'lowpass';
        this.padFilter.frequency.setValueAtTime(450, now);
        
        this.padFilter.connect(this.padGain);
        this.padGain.connect(this.ctx.destination);

        const sweepPadFilter = () => {
            if (this.currentMode !== 'resolution' || !this.padFilter || this.isMuted) return;
            const time = this.ctx.currentTime;
            const targetFreq = 400 + Math.random() * 300;
            const duration = 5.0 + Math.random() * 5.0;
            this.padFilter.frequency.linearRampToValueAtTime(targetFreq, time + duration);
            this.sweepPadTimer = setTimeout(sweepPadFilter, duration * 1000);
        };
        sweepPadFilter();

        this.currentChordIndex = 0;
        const playNextChord = () => {
            if (this.currentMode !== 'resolution' || !this.ctx || this.isMuted) return;
            
            const chord = this.chordSequence[this.currentChordIndex];
            const startTime = this.ctx.currentTime;
            const duration = 6.0; 
            
            this.padOscs = this.padOscs.filter(oscInfo => {
                if (oscInfo.endTime < startTime) {
                    try { oscInfo.osc.stop(); } catch(e){}
                    return false;
                }
                return true;
            });

            chord.forEach((freq, idx) => {
                const osc = this.ctx.createOscillator();
                osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
                osc.frequency.setValueAtTime(freq, startTime);
                
                if (osc.type === 'triangle') {
                    osc.detune.setValueAtTime(Math.random() * 8 - 4, startTime);
                }

                const oscGain = this.ctx.createGain();
                oscGain.gain.setValueAtTime(0.0, startTime);
                oscGain.gain.linearRampToValueAtTime(0.08, startTime + 2.0); 
                oscGain.gain.setValueAtTime(0.08, startTime + duration - 2.0);
                oscGain.gain.linearRampToValueAtTime(0.0, startTime + duration);

                osc.connect(oscGain);
                oscGain.connect(this.padFilter);
                osc.start(startTime);
                osc.stop(startTime + duration); // Explicitly stop the node to prevent memory leak
                
                this.padOscs.push({
                    osc: osc,
                    endTime: startTime + duration
                });
            });

            this.currentChordIndex = (this.currentChordIndex + 1) % this.chordSequence.length;
            this.chordTimer = setTimeout(playNextChord, (duration - 1.5) * 1000); 
        };

        playNextChord();
    }

    stopAllAmbient() {
        const stopNode = (node) => {
            if (node) {
                try { node.stop(); } catch (e) {}
            }
        };

        stopNode(this.ambientOsc1);
        stopNode(this.ambientOsc2);
        stopNode(this.windNoise);
        
        // Stop any active echoing chimes
        this.activeChimes.forEach(c => stopNode(c.osc));
        this.activeChimes = [];
        
        if (this.chordTimer) {
            clearTimeout(this.chordTimer);
            this.chordTimer = null;
        }
        if (this.sweepWindTimer) {
            clearTimeout(this.sweepWindTimer);
            this.sweepWindTimer = null;
        }
        if (this.sweepPadTimer) {
            clearTimeout(this.sweepPadTimer);
            this.sweepPadTimer = null;
        }
        if (this.chimeTimer) {
            clearTimeout(this.chimeTimer);
            this.chimeTimer = null;
        }

        this.padOscs.forEach(o => stopNode(o.osc));
        this.padOscs = [];

        this.ambientOsc1 = null;
        this.ambientOsc2 = null;
        this.windNoise = null;
        
        this.currentMode = 'none';
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        
        if (this.isMuted) {
            this.stopAllAmbient();
        } else {
            if (this.currentMode === 'mansion') {
                this.currentMode = 'none'; 
                this.startMansionAmbient();
            } else if (this.currentMode === 'resolution') {
                this.currentMode = 'none';
                this.startResolutionAmbient();
            }
        }
        return this.isMuted;
    }
}

// Export single instance
window.ShadowSound = new SoundEngine();
