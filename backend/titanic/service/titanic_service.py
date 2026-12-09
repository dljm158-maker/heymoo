import csv
from pathlib import Path

TRAIN_CSV_PATH = Path(__file__).resolve().parent.parent / "data" / "train.csv"


class TitanicService():

    def __init__(self):
        pass

    def extract_train_data(self):
        # train.csv의 승객 한 명을 딕셔너리 하나로 만들어 리스트에 담는다.
        with open(TRAIN_CSV_PATH, encoding="utf-8", newline="") as file:
            train_data = list(csv.DictReader(file))
        print("train.csv 데이터 개수:", len(train_data))
        return train_data


if __name__ == "__main__":
    data = TitanicService().extract_train_data()
    