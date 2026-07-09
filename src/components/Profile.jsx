import './Profile.css'

function Profile() {
  return (
    <section className="profile">
      <div className="profile__avatar">홍</div>
      <div className="profile__info">
        <h2 className="profile__name">홍길동</h2>
        <ul className="profile__list">
          <li>
            <span className="profile__label">전화번호</span>
            <span className="profile__value">010-1234-5678</span>
          </li>
          <li>
            <span className="profile__label">이메일</span>
            <span className="profile__value">abcd@abcd.com</span>
          </li>
        </ul>
      </div>
    </section>
  )
}

export default Profile
