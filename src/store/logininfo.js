import axios from 'axios';

const BASE_URL = 'https://webcomp.bsu.ru';

export default {

    state() {
        return {
            isLoggedIn: localStorage.getItem('isLoggedIn') === 'true' || false,
            tocen: localStorage.getItem('tocen') || ''
        }
    },

    getters: {
        getIsLogin(state) {
            return state.isLoggedIn;
        },
        getTocen(state) {
            return state.tocen;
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
                localStorage.setItem('isLoggedIn', true);
                localStorage.setItem('tocen', payload.tocen);
            } else {
                state.isLoggedIn = false;
                state.tocen = '';
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('tocen');
            }
        } 
    },

    actions: {
        login({ commit }, payload) {
            return new Promise((resolve, reject) => {
                axios
                    .post(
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
                    ).then((resonse) => {
                        console.log(resonse);
                        commit('SET_LOGGED', {
                            isLogin: true,
                            tocen: resonse.data
                        })
                    }).catch((error) => {
                        commit('SET_LOGGED', {
                            isLogin: false,
                            tocen: ''
                        })
                        reject(error);
                    })
            })
        },
        logout({ commit }) {
            commit('SET_LOGGED', {
                isLogin: false,
                tocen: ''
            })
        }
    }
}
