import { Link } from "react-router-dom";

function UnAuthorized(){
  return (
   <div className="container uiBox notFound">
      <div>
        <img src="/img/main/lock.png" alt="" />
        <h2>로그인이 필요한 서비스입니다</h2>
        <p>로그인 후 이용해주세요.</p>
        <a href="/login">로그인</a>
      </div>
    </div>
  )
}
export default UnAuthorized;