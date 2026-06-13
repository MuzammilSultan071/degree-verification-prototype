import hashlib
import json
from typing import Dict, Any


def hash_certificate_data(ocr_data: Dict[Any, Any]) -> str:
    payload = {
        "name": ocr_data.get("name", ""),
        "roll_number": ocr_data.get("roll_number", ""),
        "certificate_id": ocr_data.get("certificate_id", ""),
        "marks": ocr_data.get("marks", ""),
        "date": ocr_data.get("date", "")
    }

    cert_string = json.dumps(payload, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(cert_string.encode("utf-8")).hexdigest()


def verify_hash_match(ocr_data: Dict[Any, Any], stored_hash: str) -> bool:
    return hash_certificate_data(ocr_data) == stored_hash 
