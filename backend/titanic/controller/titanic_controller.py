from fastapi import APIRouter, HTTPException

from titanic.model.titanic_model import StepStatsPayload, TitanicSummary
from titanic.service.titanic_service import TitanicService

router = APIRouter()


@router.get("/titanic")
async def get_titanic() -> TitanicSummary:
    # 서비스가 train.csv·test.csv에서 계산한 4개 통계 딕셔너리를 받아 온다.
    try:
        summary = TitanicService().extract_train_data() 
        # 추출은 서비스가 했기 때문에 위와 같이 표시된다.
    except OSError:
        raise HTTPException(
            status_code=500,
            detail="타이타닉 데이터(train.csv, test.csv)를 읽지 못했습니다.",
        )
    return TitanicSummary(**summary)


# 아래 3개 주소는 수업 진도에 맞춰 만든 뼈대다. 돌려줄 내용은 아직 정하지 않았다.
@router.get("/titanic/train")
def get_train_passengers():
    return None


@router.get("/titanic/test")
def get_test_passengers():
    return None


@router.get("/titanic/survivors")
def get_survivors():
    return None


# 프런트엔드가 보낸 단계별 통계(STEP_STATS)를 페이로드로 받는다.
@router.post("/titanic")
async def receive_step_stats(payload: StepStatsPayload):
    print("받은 타이타닉 단계별 통계:", payload.step_stats)
    return {
        "received": len(payload.step_stats),
        "step_stats": payload.step_stats,
    }
