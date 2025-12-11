
import { useNavigate } from "react-router-dom";
import "./popup.css";
import useUserStore from "../../store/useUserStore";

function LoginRequiredPopup() {
  const navigate = useNavigate();
  const setLoginRequiredPopup = useUserStore((state) => state.setLoginRequiredPopup);

  const goLogin = () => {
    setLoginRequiredPopup(false);
    navigate("/login");
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box">
        <h2>로그인이 필요합니다</h2>
        <p>이 기능을 이용하려면 로그인해주세요.</p>
        <button onClick={goLogin}>로그인하러 가기</button>
      </div>
    </div>
  );
}

export default LoginRequiredPopup;
