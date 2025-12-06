import axios from "axios";
import { BASE_API_URL } from "../common/constants";
import authHeader from "./base.service";

const BASE_URL = BASE_API_URL + "/api/daily-scores";

const getMonthlyProgress = (year, month) => {
  return axios.get(`${BASE_URL}/month`, {
    params: { year, month },
    headers: authHeader(),
  });
};

const recalcDay = (date) => {
  return axios.post(
    `${BASE_URL}/recalculate`,
    {},
    {
      params: { date },
      headers: authHeader(),
    }
  );
};

const getTodayScore = () => {
  return axios.get(`${BASE_URL}/today`, {
    headers: authHeader(),
  });
};

const dailyScoreService = {
  getMonthlyProgress,
  recalcDay,
  getTodayScore
};



export default dailyScoreService;
