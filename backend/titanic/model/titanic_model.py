from pydantic import BaseModel, Field


class TitanicModel():

    pass


# 프런트엔드 Titanic.tsx의 STEP_STATS 한 칸과 같은 모양
class StepStat(BaseModel):
    step: str = Field(min_length=1, max_length=100)
    label: str = Field(min_length=1, max_length=100)
    value: str = Field(min_length=1, max_length=100)


class StepStatsPayload(BaseModel):
    step_stats: list[StepStat] = Field(min_length=1, max_length=20)


# 화면의 4개 통계 칸에 들어가는 값
class TitanicSummary(BaseModel):
    training_count: int
    test_count: int
    survivor_count: int
    survival_rate: float
