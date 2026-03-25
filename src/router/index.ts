import * as VueRouter from 'vue-router'

import MainLayout from '../pages/Layauts/MainLayout.vue'
import HomePage from '../pages/main/HomePage.vue'
import NewsPage from '../pages/news/NewsPage.vue'
import LoginPage from '../pages/LoginPage.vue'
import RoomsPage from '../pages/RoomsPage.vue'

export default VueRouter.createRouter({
    history : VueRouter.createWebHashHistory(),
    routes : [
        {
            path : '/',
            name : 'home',
            component : MainLayout,
            children : [
                {
                    path : '',
                    name : 'MainPage',
                    component : HomePage
                },
                {
                    path : 'news',
                    name : 'News',
                    component : NewsPage
                },
                {
                    path : 'login',
                    name : 'Login',
                    component : LoginPage
                },
                {
                    path : 'rooms',
                    name : 'Rooms',
                    component : RoomsPage
                }
            ]
        }
    ]
})