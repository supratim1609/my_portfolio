#!/usr/bin/env python3
"""Synthesize a 60-second 48kHz stereo cinematic ambient soundtrack + subtle SFX."""

import math
import os
import struct
import wave

SAMPLE_RATE = 48000
DURATION = 60.0
NUM_SAMPLES = int(SAMPLE_RATE * DURATION)


def envelope(t: float) -> float:
    if t < 0.8:
        return 0.05 * (t / 0.8)
    if t < 5.0:
        return 0.05 + 0.17 * ((t - 0.8) / 4.2)
    if t < 12.0:
        return 0.22 + 0.18 * ((t - 5.0) / 7.0)
    if t < 20.0:
        return 0.40 + 0.25 * ((t - 12.0) / 8.0)
    if t < 38.0:
        return 0.65 + 0.20 * ((t - 20.0) / 18.0)
    if t < 48.0:
        return 0.85 + 0.15 * math.sin(math.pi * (t - 38.0) / 10.0)
    if t < 57.5:
        return 0.72 * (1.0 - 0.55 * ((t - 48.0) / 9.5))
    return max(0.0, 0.324 * (1.0 - (t - 57.5) / 2.5))


def chord_freqs(t: float):
    # Dmaj9 -> Bm7 -> Gmaj7 -> Asus4 progression
    if t < 12.0:
        return [73.42, 146.83, 220.00]
    if t < 20.0:
        return [73.42, 146.83, 220.00, 293.66, 369.99]
    if t < 26.0:
        return [73.42, 110.00, 185.00, 293.66, 329.63]
    if t < 32.0:
        return [61.74, 123.47, 185.00, 220.00, 293.66]
    if t < 38.0:
        return [49.00, 98.00, 185.00, 246.94, 293.66]
    if t < 44.0:
        return [55.00, 110.00, 164.81, 220.00, 329.63]
    if t < 48.0:
        return [73.42, 146.83, 220.00, 329.63, 369.99]
    return [73.42, 146.83, 220.00, 369.99]


def transition_cue(t: float, cues) -> tuple[float, float]:
    l_sfx = 0.0
    r_sfx = 0.0
    for ct, freq, kind in cues:
        dt = t - ct
        if 0.0 <= dt < 1.2:
            if kind == "chime":
                amp = math.exp(-dt * 3.8) * 0.14
                sig = math.sin(2 * math.pi * freq * dt) + 0.35 * math.sin(2 * math.pi * freq * 2.0 * dt)
                l_sfx += sig * amp * 0.9
                r_sfx += sig * amp * 1.1
            elif kind == "tick":
                if dt < 0.06:
                    amp = math.exp(-dt * 85.0) * 0.18
                    sig = math.sin(2 * math.pi * freq * dt)
                    l_sfx += sig * amp
                    r_sfx += sig * amp
            elif kind == "swell":
                amp = math.sin(math.pi * dt / 1.2) * math.exp(-dt * 1.2) * 0.11
                sig = math.sin(2 * math.pi * (freq + 40.0 * dt) * dt)
                l_sfx += sig * amp * 1.05
                r_sfx += sig * amp * 0.95
    return l_sfx, r_sfx


def main():
    out_dir = os.path.dirname(os.path.abspath(__file__))
    wav_path = os.path.join(out_dir, "soundtrack.wav")

    cues = [
        (0.6, 587.33, "chime"),
        (5.0, 440.00, "chime"),
        (12.0, 880.00, "tick"),
        (14.5, 987.77, "tick"),
        (17.0, 1174.66, "tick"),
        (20.0, 146.83, "swell"),
        (24.5, 1100.0, "tick"),
        (29.5, 1100.0, "tick"),
        (34.0, 1100.0, "tick"),
        (38.0, 146.83, "swell"),
        (48.0, 587.33, "chime"),
        (53.0, 880.00, "chime"),
    ]

    with wave.open(wav_path, "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)

        buf = bytearray()
        for i in range(NUM_SAMPLES):
            t = i / SAMPLE_RATE
            env = envelope(t)
            freqs = chord_freqs(t)

            l_pad = 0.0
            r_pad = 0.0
            for idx, f in enumerate(freqs):
                detune = 0.0028 * (idx + 1)
                phase_l = 2 * math.pi * (f * (1.0 - detune)) * t
                phase_r = 2 * math.pi * (f * (1.0 + detune)) * t
                w_l = math.sin(phase_l) + 0.18 * math.sin(2 * phase_l)
                w_r = math.sin(phase_r) + 0.18 * math.sin(2 * phase_r)
                weight = 1.0 / (1.0 + idx * 0.45)
                l_pad += w_l * weight
                r_pad += w_r * weight

            l_pad *= 0.24
            r_pad *= 0.24

            # Subtle rhythmic pulse between 12s and 48s
            pulse = 0.0
            if 12.0 <= t < 48.0:
                beat_pos = (t * 1.4) % 1.0
                pulse_env = math.exp(-beat_pos * 9.0) * 0.12
                pulse = math.sin(2 * math.pi * 73.42 * t) * pulse_env

            l_sfx, r_sfx = transition_cue(t, cues)

            l_val = max(-0.95, min(0.95, (l_pad + pulse) * env + l_sfx))
            r_val = max(-0.95, min(0.95, (r_pad + pulse) * env + r_sfx))

            buf.extend(struct.pack("<hh", int(l_val * 32767), int(r_val * 32767)))

        wf.writeframes(buf)

    print(f"Generated {wav_path} ({NUM_SAMPLES} samples)")


if __name__ == "__main__":
    main()
