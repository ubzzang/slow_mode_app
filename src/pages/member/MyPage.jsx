import { useEffect, useState } from "react";
import "./myPage.css";
import useUserStore from "../../store/useUserStore";
import userService from "../../service/user.service";
import { useNavigate } from "react-router-dom";
import authHeader from "../../service/base.service";

function MyPage() {
  const currentUser = useUserStore((state) => state.user);
  const clearCurrentUser = useUserStore((state) => state.clearCurrentUser);
  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    if (!currentUser) return;
    userService.getMe().then((res) => setUserInfo(res.data));
  }, [currentUser]);


  const handleDelete = () => {
    console.log(authHeader());
    
    if (!window.confirm("정말 탈퇴하시겠어요?")) return;

    userService.deleteMe().then(() => {
      
      clearCurrentUser();
      alert("탈퇴가 완료되었습니다.");
      navigate("/");
    });
  };

  const goChangePassword = () => {
    navigate("/changePw");
  };

  if (!userInfo) return <div className="container">Loading...</div>;

  return (
    <div className="container mypage">
      <div className="inner">
        <h2>내 정보</h2>

        <div className="info-box">
          <p><b>이름:</b> {userInfo.name}</p>
          <p><b>아이디:</b> {userInfo.username}</p>
          <p><b>가입일:</b> {userInfo.createTime?.substring(0, 10)}</p>
          <p className="level"><b>레벨:</b> Level {userInfo.level}</p>
        </div>

        <div className="btn-box">
          <button className="gray-btn" onClick={goChangePassword}>
            비밀번호 변경
          </button>

          <button className="red-btn" onClick={handleDelete}>
            탈퇴하기
          </button>
        </div>
      </div>
    </div>
  );
}

export default MyPage;
