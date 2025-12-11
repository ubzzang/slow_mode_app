import axios from "axios";
import { BASE_API_URL } from "../common/constants";
import authHeader from "./base.service";

const BASE_URL = BASE_API_URL + "/api/admin";

export const getAllHabits = () =>
  axios.get(BASE_URL, { headers: authHeader() });

export const createHabit = (habit) =>
  axios.post(BASE_URL, habit, { headers: authHeader() });

export const updateHabit = (id, habit) =>
  axios.put(`${BASE_URL}/${id}`, habit, { headers: authHeader() });

export const deleteHabit = (id) =>
  axios.delete(`${BASE_URL}/${id}`, { headers: authHeader() });
