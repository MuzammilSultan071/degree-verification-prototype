from fastapi import FastAPI, UploadFile, File
from fastapi.responses import JSONResponse

from ocr_service import extract_text_from_image
from anomaly_demo import get_anomaly_score
from hash_certificate import hash_certificate_data

app = FastAPI(title="Degree Verification Prototype")


@app.get("/")
async def root():
    return {
        "message": "Degree Verification Prototype API",
        "endpoints": ["/ocr/extract", "/anomaly/score", "/verify/demo"]
    }


@app.post("/ocr/extract")
async def extract_ocr(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        ocr_data = extract_text_from_image(contents)
        return JSONResponse(status_code=200, content=ocr_data)
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})


@app.post("/anomaly/score")
async def score_anomaly(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        score = get_anomaly_score(contents)
        return JSONResponse(status_code=200, content={"anomaly_score": score})
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})


@app.post("/verify/demo")
async def verify_demo(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        ocr_data = extract_text_from_image(contents)
        anomaly_score = get_anomaly_score(contents)
        cert_hash = hash_certificate_data(ocr_data)

        return JSONResponse(
            status_code=200,
            content={
                "ocr_data": ocr_data,
                "anomaly_score": anomaly_score,
                "certificate_hash": cert_hash,
                "is_likely_real": anomaly_score < 0.5
            }
        )
    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)}) 
