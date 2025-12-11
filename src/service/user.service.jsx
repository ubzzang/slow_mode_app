import axios from "axios";
import { BASE_API_URL } from "../common/constants";
import authHeader from "./base.service";

const BASE_URL = BASE_API_URL + "/api/user";

// 아이디 중복 확인
const checkUsername = (username) => {
  return axios.get(`${BASE_URL}/check`, {
    params: { username }
  });
};

// 내 정보 조회
const getMe = () =>
  axios.get(BASE_URL + "/me", { headers: authHeader() });

// 비밀번호 변경
const changePassword = (data) =>
  axios.put(BASE_URL + "/password", data, { headers: authHeader() });

// 회원탈퇴
const deleteMe = () =>
  axios.delete(BASE_URL + "/delete", { headers: authHeader() });

const userService = {
  checkUsername,
  getMe,
  changePassword,
  deleteMe
};

export default userService;
