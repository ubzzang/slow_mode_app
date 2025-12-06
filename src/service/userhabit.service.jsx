import axios from "axios";
import { BASE_API_URL } from "../common/constants";
import authHeader from "./base.service";

const BASE_URL = BASE_API_URL + "/api/user-habits";

export const getMyHabits = () => {
  console.log("🔍 authHeader:", authHeader());
  return axios.get(BASE_URL + "/me", {
    headers: authHeader()
  });
};

export const reshuffleHabits = () => {
  console.log("reshuffle header:", authHeader());
  return axios.post(BASE_URL + "/reshuffle", {}, { headers: authHeader() });
};



