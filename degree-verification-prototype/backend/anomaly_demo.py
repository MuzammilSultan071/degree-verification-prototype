from typing import Tuple
import cv2
import numpy as np


def preprocess_image_for_score(image_bytes: bytes) -> Tuple[np.ndarray, float]:
    nparr = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

    if img is None:
        raise ValueError("Unable to decode image")

    resized = cv2.resize(img, (224, 224))
    gray = cv2.cvtColor(resized, cv2.COLOR_BGR2GRAY)

    mean_intensity = float(np.mean(gray))
    std_intensity = float(np.std(gray))

    score = 0.0
    if mean_intensity < 90 or mean_intensity > 210:
        score += 0.3
    if std_intensity < 25:
        score += 0.3

    edges = cv2.Canny(gray, 100, 200)
    edge_density = float(np.sum(edges > 0)) / edges.size
    if edge_density < 0.02:
        score += 0.2

    score = max(0.0, min(1.0, score))
    return resized, score


def get_anomaly_score(image_bytes: bytes) -> float:
    try:
        _, score = preprocess_image_for_score(image_bytes)
        return round(score, 3)
    except Exception:
        return 0.5 
