import axios from 'axios';

const BASE_URL = 'https://webcomp.bsu.ru';

export default {

    state() {
        return {
            isLoggedIn: localStorage.getItem('isLoggedIn') === 'true' || false,
            tocen: localStorage.getItem('tocen') || '',
            email: localStorage.getItem('email') || ''
        }
    },

    getters: {
        getIsLogin(state) {
            return state.isLoggedIn;
        },
        getTocen(state) {
            return state.tocen;
        },
        getEmail(state) {
            return state.email;
        }
    }, 

    mutations: {
        setIsLogin(state, value) {
            state.isLoggedIn = value;
        },
        SET_LOGGED(state, payload){
            if (payload.isLogin){
                state.isLoggedIn = true;
                state.tocen = payload.tocen;
                state.email = payload.email;
                localStorage.setItem('isLoggedIn', true);
                localStorage.setItem('tocen', payload.tocen);
                localStorage.setItem('email', payload.email);
            } else {
                state.isLoggedIn = false;
                state.tocen = '';
                state.email = '';
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('tocen');
                localStorage.removeItem('email');
            }
        } 
    },

    actions: {
        async login({ commit }, payload) {
            try {
                const response = await axios.post(
                    BASE_URL + '/sanctum/token',
                    {
                        email: payload.login,
                        password: payload.password,
                        device_name: 'web'
                    },
                    {
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json'
                        }
                    }
                );
                commit('SET_LOGGED', {
                    isLogin: true,
                    tocen: response.data,
                    email: payload.login
                });
                return response;
            } catch (error) {
                commit('SET_LOGGED', {
                    isLogin: false,
                    tocen: ''
                });
                throw error;
            }
        },
        logout({ commit }) {
            commit('SET_LOGGED', {
                isLogin: false,
                tocen: '',
                email: ''
            })
        }
    }
}
