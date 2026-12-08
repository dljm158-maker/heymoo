// 백엔드 연동 전까지 사용하는 더미 데이터
const DUMMY_STATS = [
  { label: "전체 승객", value: "000명" },
  { label: "생존자", value: "000명" },
  { label: "생존율", value: "00%" },
  { label: "평균 나이", value: "00세" },
];

const DUMMY_PASSENGERS = [
  { id: 1, name: "더미 승객 A", pclass: "1등석", sex: "여성", age: 29, survived: "생존" },
  { id: 2, name: "더미 승객 B", pclass: "3등석", sex: "남성", age: 35, survived: "사망" },
  { id: 3, name: "더미 승객 C", pclass: "2등석", sex: "여성", age: 41, survived: "생존" },
  { id: 4, name: "더미 승객 D", pclass: "3등석", sex: "남성", age: 22, survived: "사망" },
];

export default function Titanic() {
  return (
    <main className="home-page titanic-page">
      <section className="titanic-hero">
        <img src="/titanic-hero.jpg" alt="밤바다에서 침몰하는 타이타닉호 그림" />
        <div className="titanic-hero-text">
          <h1>Titanic</h1>
          <p>타이타닉 데이터로 살펴보는 승객 이야기 (더미 문구)</p>
        </div>
      </section>

      <p className="titanic-notice">
        아래 수치와 목록은 화면 구성을 위한 더미 데이터입니다.
      </p>

      <section className="titanic-stats" aria-label="요약 통계">
        {DUMMY_STATS.map((stat) => (
          <article className="titanic-stat" key={stat.label}>
            <h2>{stat.label}</h2>
            <p>{stat.value}</p>
          </article>
        ))}
      </section>

      <section className="titanic-section" aria-labelledby="titanic-about">
        <h2 id="titanic-about">소개</h2>
        <p>
          이 영역에는 타이타닉 콘텐츠 소개 문구가 들어갑니다. 현재는 더미
          문구이며, 실제 내용은 백엔드 연동 후 교체됩니다.
        </p>
      </section>

      <section className="titanic-section" aria-labelledby="titanic-passengers">
        <h2 id="titanic-passengers">승객 목록</h2>
        <div className="titanic-table-scroll">
          <table className="titanic-table">
            <thead>
              <tr>
                <th>번호</th>
                <th>이름</th>
                <th>객실 등급</th>
                <th>성별</th>
                <th>나이</th>
                <th>생존 여부</th>
              </tr>
            </thead>
            <tbody>
              {DUMMY_PASSENGERS.map((passenger) => (
                <tr key={passenger.id}>
                  <td>{passenger.id}</td>
                  <td>{passenger.name}</td>
                  <td>{passenger.pclass}</td>
                  <td>{passenger.sex}</td>
                  <td>{passenger.age}</td>
                  <td>{passenger.survived}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
