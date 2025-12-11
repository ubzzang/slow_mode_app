import { useEffect, useState } from "react";
import User from "../../models/User";
import useUserStore from "../../store/useUserStore";
import { loginService } from "../../service/auth.service";
import { Link, Navigate, useNavigate } from "react-router-dom";
import './memberForm.css'

function Login() {
  const navigate = useNavigate()
  const [user, setUser] = useState(new User('', '', ''));
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const currentUser = useUserStore((state) => state.user);

  useEffect(() => {
    if (currentUser?.id)
      navigate('/dailyLog')
  }, []);

  const setCurrentUser = useUserStore((state) => state.setCurrentUser)

  const handleChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setUser((prevState) => {
      return {
        ...prevState,
        [name]: value,
      }
    })
  }

  const handleLogin = (e) => {
    e.preventDefault();
    setSubmitted(true)

    if (!user.username || !user.password) {
      return;
    }
    setLoading(true)
    loginService(user)
      .then((response) => {
        setCurrentUser(response.data)
        navigate('/dailyLog')
      })
      .catch((error) => {
        console.log(error)
        setErrorMessage("아이디 또는 패스워드가 틀립니다.")
        setLoading(false)
      })
  }

  return (
    <div className="memberContainer container">
      <div className="inner">
        <div className="memberFormBox">
          <h2>로그인</h2>
          <form action="" onSubmit={handleLogin} noValidate className={`memberForm ${submitted ? "was-validated" : ""}`.trim()}>
            <div>
              <label>아이디</label>
              <input type="text" name="username" className="form-control"
                placeholder="아이디 입력" value={user.username}
                onChange={handleChange} required />
                {submitted && !user.name && (
                  <div className="error-msg">이름을 입력해주세요</div>
                )}
            </div>
            <div>
              <label htmlFor="password">비밀번호</label>
              <input type="password" name="password" className="form-control"
                placeholder="패스워드 입력" value={user.password}
                onChange={handleChange} required />
              {submitted && !user.username && (
                  <div className="error-msg">아이디를 입력해주세요</div>
                )}
            </div>
            {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

            <button className="submitBtn" disabled={loading}>로그인</button>
          </form>
          <div className="noAccount">
            <p>아직 계정이 없으시다면?</p>
            <Link to="/register" className="btn btn-link">계정만들기</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Login;