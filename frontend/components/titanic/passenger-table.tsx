import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// train.csv의 열 순서 그대로. key는 백엔드 Passenger 속성 이름과 같다(Sex → gender).
export const PASSENGER_COLUMNS = [
  { key: "passenger_id", label: "승객 번호" },
  { key: "survived", label: "생존 여부" },
  { key: "pclass", label: "객실 등급" },
  { key: "name", label: "이름" },
  { key: "gender", label: "성별" },
  { key: "age", label: "나이" },
  { key: "sib_sp", label: "형제·배우자 수" },
  { key: "parch", label: "부모·자녀 수" },
  { key: "ticket", label: "티켓 번호" },
  { key: "fare", label: "운임" },
  { key: "cabin", label: "객실 번호" },
  { key: "embarked", label: "탑승 항구" },
] as const;

type PassengerColumn = (typeof PASSENGER_COLUMNS)[number];

// 승객 목록 표. 지금은 머리만 있고, 승객 행은 백엔드 응답으로 채울 예정이다.
export function PassengerTable({ columns }: { columns: readonly PassengerColumn[] }) {
  return (
    <div className="mt-7 rounded-2xl border border-[#dcdcdc] dark:border-[#4a4e66]">
      <Table className="text-[14px]">
        {/* 본문이 비어 있으면 머리 줄 아래 선이 상자 바닥 위에 한 줄 더 보이므로 지운다. */}
        <TableHeader className="[&_tr]:border-b-0">
          <TableRow className="hover:bg-transparent">
            {columns.map((column) => (
              <TableHead className="h-12 px-4 font-bold" key={column.key}>
                {column.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody />
      </Table>
    </div>
  );
}
