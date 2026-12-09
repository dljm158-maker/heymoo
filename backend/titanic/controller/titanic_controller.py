from fastapi import APIRouter, HTTPException

from titanic.model.titanic_model import StepStatsPayload, TitanicSummary
from titanic.service.titanic_service import TitanicService

router = APIRouter()


@router.get("/titanic")
async def get_titanic() -> TitanicSummary:
    # 서비스가 train.csv에서 읽어 온 승객 목록을 받아 온다.
    try:
        train_data = TitanicService().extract_train_data()
    except OSError:
        raise HTTPException(
            status_code=500, detail="학습 데이터(train.csv)를 읽지 못했습니다."
        )
    return TitanicSummary(
        training_count=len(train_data),
        test_count=0,
        survivor_count=0,
        survival_rate=0,
    )


# 프런트엔드가 보낸 단계별 통계(STEP_STATS)를 페이로드로 받는다.
@router.post("/titanic")
async def receive_step_stats(payload: StepStatsPayload):
    print("받은 타이타닉 단계별 통계:", payload.step_stats)
    return {
        "received": len(payload.step_stats),
        "step_stats": payload.step_stats,
    }
