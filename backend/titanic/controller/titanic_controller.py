from fastapi import APIRouter, HTTPException

from titanic.model.titanic_model import StepStatsPayload, TitanicSummary
from titanic.service.titanic_service import TitanicService

router = APIRouter()


@router.get("/titanic")
async def get_titanic() -> TitanicSummary:
    # 서비스가 train.csv·test.csv에서 계산한 4개 통계 딕셔너리를 받아 온다.
    try:
        summary = TitanicService().extract_train_data()
    except OSError:
        raise HTTPException(
            status_code=500,
            detail="타이타닉 데이터(train.csv, test.csv)를 읽지 못했습니다.",
        )
    return TitanicSummary(**summary)


# 프런트엔드가 보낸 단계별 통계(STEP_STATS)를 페이로드로 받는다.
@router.post("/titanic")
async def receive_step_stats(payload: StepStatsPayload):
    print("받은 타이타닉 단계별 통계:", payload.step_stats)
    return {
        "received": len(payload.step_stats),
        "step_stats": payload.step_stats,
    }
