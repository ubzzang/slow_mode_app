import axios from "axios";
import { BASE_API_URL } from "../common/constants";
import authHeader from "./base.service";

const BASE_URL = BASE_API_URL + "/api/habit-logs";

export const checkHabitBatch = (ids) => {
  return axios.post(
    BASE_URL + "/check-batch",
    ids,  // 바디로 배열 전송
    { headers: authHeader() }
  );
};