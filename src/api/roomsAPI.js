import axios from "axios";

const BASE_URL = 'https://webcomp.bsu.ru';

export const roomsAPI = {
    // Получить все залы Кампуса
    getRooms() {
        return axios.get(`${BASE_URL}/api/2026/finals/campus/getrooms`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
            }
        });
    },

    // Зал Кампуса по ID
    getRoom(id) {
        return axios.get(`${BASE_URL}/api/2026/finals/campus/getroom/${id}`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
            }
        });
    },

    // Забронировать зал кампуса
    bookRoom(roomId, token, reserveTime) {
        return axios.post(
            `${BASE_URL}/api/2026/finals/campus/bookroom`,
            { room_id: roomId, reserve_time: reserveTime },
            {
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }
            }
        );
    },

    // Снять бронь на зал
    cancelReserve(reserveId, token) {
        return axios.get(`${BASE_URL}/api/2026/finals/campus/cancelreserve/${reserveId}`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            }
        });
    },

    // Получить все брони для пользователя
    getUserReservations(token) {
        return axios.get(`${BASE_URL}/api/2026/finals/campus/userreservations`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            }
        });
    }
};