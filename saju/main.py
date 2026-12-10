# saju/main.py
from fastapi import FastAPI

# 서버의 출입문. Vercel은 이 'app'을 찾아서 실행한다.
app = FastAPI(title="Saju API")


# 서버가 살아 있는지 확인하는 주소 (https://saju.meetmooai.com/)
@app.get("/")
def root():
    return {"service": "saju", "status": "ok"}