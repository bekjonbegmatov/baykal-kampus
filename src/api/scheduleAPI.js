import axios from "axios";

const BASE_URL = 'https://webcomp.bsu.ru';

export const scheduleAPI = {
    // Получить список групп
    getGroups() {
        return axios.get(`${BASE_URL}/api/2026/finals/schedule/getgroups`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
            }
        });
    },

    // Получить список аудиторий
    getRooms() {
        return axios.get(`${BASE_URL}/api/2026/finals/schedule/getrooms`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
            }
        });
    },

    // Получить список преподавателей
    getTeachers() {
        return axios.get(`${BASE_URL}/api/2026/finals/schedule/getteachers`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
            }
        });
    },

    // Получить расписание на группу на диапазон
    getSchedule(group, startDate, endDate) {
        return axios.post(
            `${BASE_URL}/api/2026/finals/schedule/schedule`,
            { group, start_date: startDate, end_date: endDate },
            {
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json'
                }
            }
        );
    },

    // Получить полное расписание на все группы
    getAllSchedule() {
        return axios.get(`${BASE_URL}/api/2026/finals/schedule/allschedule`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
            }
        });
    },

    // Получить все оценки занятий
    getAllMarks() {
        return axios.get(`${BASE_URL}/api/2026/finals/schedule/allmarks`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json'
            }
        });
    },

    // Получить все оценки пользователя
    getUserMarks(token) {
        return axios.get(`${BASE_URL}/api/2026/finals/schedule/usermarks`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            }
        });
    },

    // Добавить оценку занятия
    setMark(scheduleItemId, mark, token) {
        return axios.post(
            `${BASE_URL}/api/2026/finals/schedule/setmark`,
            { schedule_item_id: scheduleItemId, mark },
            {
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                }
            }
        );
    },

    // Удалить оценку занятия
    deleteMark(markId, token) {
        return axios.get(`${BASE_URL}/api/2026/finals/schedule/deletemark/${markId}`, {
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            }
        });
    }
};
