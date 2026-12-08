from fastapi import APIRouter

from titanic.model.titanic_model import StepStatsPayload, TitanicSummary

router = APIRouter()


@router.get("/titanic")
async def get_titanic() -> TitanicSummary:
    return TitanicSummary(
        training_count=0,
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
