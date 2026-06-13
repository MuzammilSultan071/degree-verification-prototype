import hashlib
import json
from typing import Dict, Any


def generate_certificate_hash(data: Dict[Any, Any]) -> str:
    payload = {
        "name": data.get("name", ""),
        "roll_number": data.get("roll_number", ""),
        "certificate_id": data.get("certificate_id", ""),
        "marks": data.get("marks", ""),
        "date": data.get("date", "")
    }

    cert_string = json.dumps(payload, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(cert_string.encode("utf-8")).hexdigest() 
