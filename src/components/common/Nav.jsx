import { Navigate, NavLink, useNavigate } from "react-router-dom";
import useUserStore from "../../store/useUserStore";
import './Nav.css'
import logo from '../../assets/logo.svg'

function Nav(){
  const navigate = useNavigate(); 
  const currentUser = useUserStore((state) => state.user);
  const logout = () => {
    const clearCurrentUser = useUserStore.getState().clearCurrentUser;
    clearCurrentUser();
    setTimeout(() => {
      navigate("/login");
    },100);
  } 
  return(
    <>
      <header className="header">
        <div className="inner">
          <div className="hd-left">
          <h1 className="logo">
            <a href="/">
              <img src={logo} className="App-logo" alt="" />
            </a>
          </h1>
          <ul className="nav">
            <li>
              <NavLink to="/dailyLog">저속노화 발걸음</NavLink>
            </li>
            <li>
              <NavLink to="/monthStatistics">월간 통계</NavLink>
            </li>
            {currentUser?.role === "ADMIN" && (
                <li>
                  <NavLink to="/admin">관리자 페이지</NavLink>
                </li>
              )}
          </ul>
        </div>
        <div className="hd-right">
          {!currentUser && (
            <ul className="">
              <li>
                <NavLink to="/login" href="#" className="loginBtn">로그인</NavLink>
              </li>
              <li>
                <NavLink to="/register" href="#" className="joinBtn">가입하기</NavLink>
              </li>
            </ul>
          )}
          {currentUser && (
            <ul className="afterLogin">
              <li>
                <a href="/myPage" className="loginInfo">반가워요, <span>{currentUser.name}</span>님!</a>
              </li>
              <li>
                <a href="#" className='logoutBtn' onClick={logout} >로그아웃</a>
              </li>
            </ul>
          )}
        </div>
        </div>
      </header>
    </>
  )
}
export default Nav;