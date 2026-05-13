import * as Tone from 'tone'

/**
 * Attach one-time user-gesture listeners to resume the Tone.js AudioContext.
 * This satisfies Chrome's autoplay policy which requires a user gesture
 * before audio contexts can be started.
 */
export function initAudioAutoResume() {
    const resume = async () => {
        try {
            // If Tone's context isn't running, start/resume it using Tone.start()
            if (Tone.context && Tone.context.state !== 'running') {
                await Tone.start();
                console.log('AudioContext resumed via user gesture');
            }
        } catch (err) {
            console.warn('Failed to resume AudioContext:', err);
        }
    };

    // Listen for common user gestures. Use { once: true } so they remove themselves.
    const events: (keyof WindowEventMap)[] = ['pointerdown', 'keydown', 'touchstart', 'mousedown'];
    for (const ev of events) {
        // `once: true` ensures the handler is removed after first invocation
        window.addEventListener(ev, resume as EventListener, { once: true, passive: true });
    }
}

export default initAudioAutoResume;
