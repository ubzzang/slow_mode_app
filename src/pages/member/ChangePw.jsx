import { useState } from "react";
import "./myPage.css";
import userService from "../../service/user.service";
import { useNavigate } from "react-router-dom";

function ChangePw() {
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword !== confirm) {
      alert("새 비밀번호가 일치하지 않습니다.");
      return;
    }

    await userService.changePassword({ password, newPassword });
    alert("비밀번호가 변경되었습니다.");
    navigate("/mypage");
  };

  return (
    <div className="container mypage">
      <div className="inner">
        <h2>비밀번호 변경</h2>
        <form onSubmit={handleSubmit} className="pw-form">
          <input
            type="password"
            placeholder="현재 비밀번호"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="새 비밀번호"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="새 비밀번호 확인"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />

          <button type="submit">변경하기</button>
        </form>
      </div>
    </div>
  );
}

export default ChangePw;
