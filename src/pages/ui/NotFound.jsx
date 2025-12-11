import { Link } from "react-router-dom";
import './ui.css'

function NotFound(){
  return (
    <div className="container uiBox notFound">
      <div>
        <h1>404</h1>
        <h2>페이지를 찾을 수 없습니다.</h2>
        <p>페이지 주소가 잘못 입력되었거나, 주조사 변경 또는 삭제되어<br/>
        요청하신 페이지를 찾을 수 없습니다.</p>
        <a href="/">메인으로</a>
      </div>
    </div>
  )
}
export default NotFound;