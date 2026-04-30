import librosa
import numpy as np

def analyze_audio_file(file_path: str):
    """
    Scans the audio file and extracts technical features.
    """
    print(f"--- Analyzing audio features for {file_path} ---")
    
    # Load the audio file (we only load the first 30 seconds to be fast)
    y, sr = librosa.load(file_path, duration=30)

    # --- FIXED LINE BELOW ---
    # Newer librosa returns tempo as a numpy array, so we grab the first element [0]
    tempo, _ = librosa.beat.beat_track(y=y, sr=sr)
    bpm = float(tempo[0]) if isinstance(tempo, np.ndarray) else float(tempo)
    # ------------------------
    
    # Extract Loudness (RMS)
    rms = librosa.feature.rms(y=y)
    avg_loudness = np.mean(rms)

    # Extract Zero Crossing Rate (Vocal/Noise activity)
    zcr = librosa.feature.zero_crossing_rate(y)
    vocal_activity = np.mean(zcr)

    # Extract Spectral Centroid (Brightness)
    centroid = librosa.feature.spectral_centroid(y=y, sr=sr)
    avg_centroid = np.mean(centroid)

    return {
        "bpm": round(bpm, 1),
        "loudness": "High" if avg_loudness > 0.1 else "Moderate" if avg_loudness > 0.05 else "Low",
        "brightness": "Bright/High-end heavy" if avg_centroid > 2000 else "Warm/Bass heavy",
        "vocal_presence": "Likely Instrumental" if vocal_activity < 0.05 else "Contains vocal elements"
    }