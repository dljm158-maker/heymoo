import re

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# FastAPI 실행
app = FastAPI()

# 프론트엔드 연결 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5173",
        "http://localhost:5173"
    ],
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
)

# 1. 국가별 수도 데이터
CAPITALS = {
    "한국": "서울",
    "대한민국": "서울",
    "미국": "워싱턴 D.C.",
    "일본": "도쿄",
    "중국": "베이징",
    "프랑스": "파리",
    "영국": "런던",
    "독일": "베를린",
    "러시아": "모스크바"
}

# 2. 태양계 행성 순서 데이터
PLANETS = {
    "수성": "첫 번째",
    "금성": "두 번째",
    "지구": "세 번째",
    "화성": "네 번째",
    "목성": "다섯 번째",
    "토성": "여섯 번째",
    "천왕성": "일곱 번째",
    "해왕성": "여덟 번째"
}

# 3. 수도 질문 정규식
CAPITAL_QUESTION = re.compile(
    r"(대한민국|한국|미국|일본|중국|프랑스|영국|독일|러시아)"
    r"(?:\s*의)?\s*수도"
    r"(?:\s*[는가])?\s*"
    r"(?:어디(?:야|예요|인가요|입니까|인지\s*알려\s*줘)?|"
    r"뭐(?:야|예요|죠)?|알려\s*줘)?\s*[?!.]*"
)

# 4. 행성 질문 정규식
PLANET_QUESTION = re.compile(
    r"^\s*(수성|금성|지구|화성|목성|토성|천왕성|해왕성)"
    r"\s*(?:은|는)?\s*"
    r"(?:태양계\s*의?\s*)?"
    r"몇\s*번째\s*행성"
    r"\s*(?:이야|예요|이에요|인가요|입니까)?"
    r"\s*[?!.]*\s*$"
)

# 5. 질문 데이터 모델
class Question(BaseModel):
    question: str


# 6. 질문 처리 API
@app.post("/chat")
def chat(data: Question):

    question = data.question.strip()

    print("받은 질문:", repr(question))

    # 수도 질문 처리
    match = CAPITAL_QUESTION.fullmatch(question)

    if match:
        country = match.group(1)
        print("수도 질문 성공:", country)

        return {
            "answer": f"{CAPITALS[country]}입니다."
        }

    # 행성 질문 처리
    match = PLANET_QUESTION.fullmatch(question)

    if match:
        planet = match.group(1)
        print("행성 질문 성공:", planet)

        return {
            "answer": f"{PLANETS[planet]}입니다."
        }

    # 일치하는 질문이 없는 경우
    print("질문 매칭 실패")

    return {
        "answer": "해당 정보가 없습니다."
    }