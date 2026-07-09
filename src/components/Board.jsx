import './Board.css'

const POSTS = [
  { id: 5, title: '공지사항: 서비스 이용 안내', author: '관리자', date: '2026-07-08', views: 128 },
  { id: 4, title: 'React + Vite 프로젝트 시작하기', author: '홍길동', date: '2026-07-07', views: 64 },
  { id: 3, title: '디자인 가이드 적용 문의', author: '김철수', date: '2026-07-06', views: 32 },
  { id: 2, title: '게시판 UI 피드백 부탁드립니다', author: '이영희', date: '2026-07-05', views: 21 },
  { id: 1, title: '첫 게시글입니다', author: '홍길동', date: '2026-07-04', views: 12 },
]

function Board() {
  return (
    <section className="board">
      <div className="board__header">
        <h2 className="board__title">게시판</h2>
        <button type="button" className="board__write-btn">글쓰기</button>
      </div>

      <table className="board__table">
        <thead>
          <tr>
            <th className="col-id">번호</th>
            <th className="col-title">제목</th>
            <th className="col-author">작성자</th>
            <th className="col-date">날짜</th>
            <th className="col-views">조회</th>
          </tr>
        </thead>
        <tbody>
          {POSTS.map((post) => (
            <tr key={post.id}>
              <td className="col-id">{post.id}</td>
              <td className="col-title">{post.title}</td>
              <td className="col-author">{post.author}</td>
              <td className="col-date">{post.date}</td>
              <td className="col-views">{post.views}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default Board
