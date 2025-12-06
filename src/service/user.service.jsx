import axios from "axios";
import { BASE_API_URL } from "../common/constants";

const BASE_URL = BASE_API_URL + "/api/user";

class UserService {
  // 아이디 중복확인
  checkUsername(username) {
    return axios.get(`${BASE_URL}/check`, {
      params: { username }
    });
  }
}

export default new UserService();
