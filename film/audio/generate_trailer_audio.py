#!/usr/bin/env python3
"""Synthesize original F1-inspired trailer audio (landscape 60s & vertical 50s)."""

import math
import os
import struct
import wave

SAMPLE_RATE = 48000


def impact_hit(dt: float, freq: float = 52.0, decay: float = 4.2, amp: float = 0.55) -> float:
    if dt < 0.0 or dt > 1.2:
        return 0.0
    sweep = freq * (1.0 + 1.4 * math.exp(-dt * 18.0))
    return math.sin(2.0 * math.pi * sweep * dt) * math.exp(-dt * decay) * amp


def mech_click(dt: float, freq: float = 1400.0, amp: float = 0.22) -> float:
    if dt < 0.0 or dt > 0.035:
        return 0.0
    return math.sin(2.0 * math.pi * freq * dt) * math.exp(-dt * 140.0) * amp


def heartbeat(t: float) -> float:
    cycle = t % 0.92
    b1 = impact_hit(cycle, 46.0, 12.0, 0.35)
    b2 = impact_hit(cycle - 0.24, 42.0, 14.0, 0.24)
    return b1 + b2


def render_track(out_path: str, duration: float, scale: float) -> None:
    num_samples = int(SAMPLE_RATE * duration)
    # Scale cue timestamps proportionally for 50s vertical vs 60s landscape
    s = scale
    impact_times = [6.0 * s, 13.0 * s, 16.0 * s, 19.0 * s, 22.0 * s, 25.0 * s, 28.0 * s, 31.0 * s, 34.0 * s, 38.0 * s, 51.0 * s, 58.2 * s]
    click_times = [1.2 * s, 1.55 * s, 1.85 * s, 2.2 * s, 2.6 * s, 25.2 * s, 28.2 * s, 31.2 * s, 34.2 * s]

    with wave.open(out_path, "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        buf = bytearray()

        for i in range(num_samples):
            t = i / SAMPLE_RATE
            nt = t / s  # normalized to 60s timeline

            # Sub rumble & engine-like harmonic texture
            rumble = 0.0
            if nt < 51.0:
                rumble_env = min(1.0, nt / 4.0) * (0.35 if nt < 13.0 else 0.65)
                engine_f = 55.0 + (22.0 * max(0.0, (nt - 13.0) / 38.0))
                rumble = (
                    math.sin(2.0 * math.pi * engine_f * t) * 0.55
                    + math.sin(2.0 * math.pi * (engine_f * 2.01) * t) * 0.25
                    + math.sin(2.0 * math.pi * (engine_f * 3.02) * t) * 0.12
                ) * 0.26 * rumble_env

            # Heartbeat in opening & pre-drop
            hb = heartbeat(t) * 0.7 if (0.5 <= nt < 6.0) else 0.0

            # Driving percussive pulse (13s -> 51s)
            pulse = 0.0
            if 13.0 <= nt < 51.0:
                bpm_hz = 2.0 if nt < 25.0 else (3.8 if nt < 38.0 else 4.2)
                bpos = (t * bpm_hz) % 1.0
                p_amp = 0.22 if nt < 25.0 else (0.36 if nt < 38.0 else 0.44)
                pulse = math.sin(2.0 * math.pi * 65.0 * t) * math.exp(-bpos * 10.0) * p_amp

            # Rising tension chord (38s -> 51s peak)
            pad = 0.0
            if 13.0 <= nt < 51.0:
                pad_env = min(1.0, (nt - 13.0) / 25.0)
                pad = (
                    math.sin(2.0 * math.pi * 110.0 * t)
                    + 0.6 * math.sin(2.0 * math.pi * 164.81 * t)
                    + 0.4 * math.sin(2.0 * math.pi * 220.0 * t)
                ) * 0.12 * pad_env

            # Silence drop at 51.0s
            if 51.0 <= nt < 51.35:
                rumble *= 0.0
                pulse = 0.0
                pad = 0.0

            imp = sum(impact_hit(t - it) for it in impact_times)
            clk = sum(mech_click(t - ct) for ct in click_times)

            # Final fade out
            master = 1.0 if t < duration - 1.2 else max(0.0, (duration - t) / 1.2)
            l_val = max(-0.96, min(0.96, (rumble + hb + pulse + pad + imp + clk) * master))
            r_val = max(-0.96, min(0.96, (rumble + hb + pulse + pad * 1.05 + imp + clk * 0.9) * master))
            buf.extend(struct.pack("<hh", int(l_val * 32767), int(r_val * 32767)))

        wf.writeframes(buf)
    print(f"Generated {out_path} ({duration}s)")


def main():
    pub_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public")
    render_track(os.path.join(pub_dir, "trailer-landscape.wav"), 60.0, 1.0)
    render_track(os.path.join(pub_dir, "trailer-vertical.wav"), 50.0, 50.0 / 60.0)


if __name__ == "__main__":
    main()
