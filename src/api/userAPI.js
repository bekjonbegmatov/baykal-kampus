import axios from "axios";

const BASE_URL = 'https://webcomp.bsu.ru';

export const userAPI = {
    getUserData(token) {
        return axios.get(
            `${BASE_URL}/api/userData`,
            {
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }
            }
        );
    }
}