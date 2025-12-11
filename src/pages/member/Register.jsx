import { useEffect, useState } from "react";
import User from "../../models/User";
import './memberForm.css'
import { useNavigate } from "react-router-dom";
import useUserStore from "../../store/useUserStore";
import userService from "../../service/user.service"
import { registerService } from "../../service/auth.service";

function Register() {
  const [user, setUser] = useState(new User('', '', '', 1))
  const [confirmPassword, setConfirmPassword] = useState(""); // 비밀번호 확인
  const [passwordMatch, setPasswordMatch] = useState(null);  // 일치 여부
  const [usernameChecked, setUsernameChecked] = useState(false); // 중복확인 상태

  const navigate = useNavigate()
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmit] = useState(false)
  const [errorMessage, setErrorMessage] = useState('');
  const [sameIdMessage, setSameIdMessage] = useState('');

  const currentUser = useUserStore((state) => state.user)

  useEffect(() => {
    if (currentUser?.id) {
      navigate('/dailyLog');
    }
  }, [])

  // 실시간 비밀번호 확인 비교
  useEffect(() => {
    if (!confirmPassword) {
      setPasswordMatch(null);
    } else {
      setPasswordMatch(user.password === confirmPassword);
    }
  }, [confirmPassword, user.password]);

  const handleCheckUsername = () => {
    if (!user.username.trim()) {
      setSameIdMessage("아이디를 입력하세요.");
      setUsernameChecked(false);
      return;
    }

    userService.checkUsername(user.username)
      .then(() => {
        setSameIdMessage("사용 가능한 아이디입니다.");
        setUsernameChecked(true);
      })
      .catch((error) => {
        if (error?.response?.status === 409) {
          setSameIdMessage("같은 아이디가 있습니다.");
        } else {
          setSameIdMessage("오류가 발생했습니다.");
        }
        setUsernameChecked(false);
      });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setSubmit(true);

    if (!user.username || !user.password || !user.name) return;

    if (!usernameChecked) {
      setSameIdMessage("중복확인을 해주세요.");
      return;
    }

    if (passwordMatch === false) return;

    setLoading(true);

    registerService(user)
      .then(() => {
        navigate("/login");
      })
      .catch((error) => {
        if (error?.response?.status == 409) {
          setSameIdMessage("같은 아이디가 있습니다.");
        } else {
          setErrorMessage("예상하지 못한 에러가 발생했습니다.");
        }
      });
  };

  const handleChange = (e) => {
  const { name, value } = e.target;

  setUser((prev) => ({ ...prev, [name]: value }));  
  if (name === "username") {
    setUsernameChecked(false);
  }
};


  return (
    <div className="container memberContainer">
      <div className="inner">
        <div className="memberFormBox">
          <h2>회원가입</h2>

          <div className="card ms-auto me-auto p-3 shadow-lg custom-card">
            <form
              onSubmit={handleRegister}
              noValidate
              className={`memberForm ${submitted ? "was-validated" : ""}`.trim()}
            >

              {/* 이름 */}
              <div>
                <label>이 름</label>
                <input
                  type="text"
                  name="name"
                  className="input_id"
                  placeholder="이름 입력"
                  value={user.name}
                  onChange={handleChange}
                />
                {submitted && !user.name && (
                  <div className="error-msg">이름을 입력해주세요</div>
                )}
              </div>

              {/* 아이디 */}
              <div>
                <label>아이디</label>
                <div className="flexBox">
                  <input
                    type="text"
                    name="username"
                    className="form-control"
                    placeholder="아이디 입력"
                    value={user.username}
                    onChange={handleChange}
                  />
                  <button type="button" onClick={handleCheckUsername}>
                    중복확인
                  </button>
                </div>

                {submitted && !user.username && (
                  <div className="error-msg">아이디를 입력해주세요</div>
                )}

                {sameIdMessage && (
                  <div className={usernameChecked ? "success-msg" : "error-msg"}>
                    {sameIdMessage}
                  </div>
                )}

              </div>

              {/* 비밀번호 */}
              <div>
                <label>패스워드</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="패스워드 입력"
                  value={user.password}
                  onChange={handleChange}
                />

                {submitted && !user.password && (
                  <div className="error-msg">패스워드를 입력해주세요</div>
                )}
              </div>

              {/* 비밀번호 확인 */}
              <div>
                <label>패스워드 확인</label>
                <input
                  type="password"
                  placeholder="비밀번호 확인"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

                {passwordMatch === true && (
                  <div className="success-msg">비밀번호가 일치합니다.</div>
                )}

                {passwordMatch === false && (
                  <div className="error-msg">비밀번호가 일치하지 않습니다.</div>
                )}
              </div>

              {errorMessage && (
                <div className="alert alert-danger">{errorMessage}</div>
              )}

              <button
                className="submitBtn"
              >
                가입하기
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
