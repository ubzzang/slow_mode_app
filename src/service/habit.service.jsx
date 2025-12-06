import axios from "axios";
import { BASE_API_URL } from "../common/constants";
import authHeader from "./base.service";

const BASE_URL = BASE_API_URL + "/api/habits";

/** 🔹 나쁜 습관 목록 가져오기 */
export const getBadHabits = () => {
  return axios.get(BASE_URL + "/bad", {
    headers: authHeader()
  });
};

export const reportBadHabitsBatch = (ids) => {
  return axios.post(
    BASE_URL + "/report-bad-batch",
    ids, 
    { headers: authHeader() }
  );
};
