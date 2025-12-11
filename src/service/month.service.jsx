import axios from "axios";
import { BASE_API_URL } from "../common/constants";
import authHeader from "./base.service";

const BASE_URL = BASE_API_URL + "/api/month";

export const getMonthlyAverage = (year, month) => {
  return axios.get(`${BASE_URL}/average`, {
    params: { year, month },
    headers: authHeader()
  });
};

export const getTop3Habits = (year, month) => {
  return axios.get(`${BASE_URL}/top3`, {
    params: { year, month },
    headers: authHeader()
  });
};

export const getMonthlyTasks = (year, month) => {
  return axios.get(`${BASE_URL}/monthly-task-details`,{
    params: { year, month },
    headers: authHeader()
  });
};
