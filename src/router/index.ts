import * as VueRouter from 'vue-router'

import MainLayout from '../pages/Layauts/MainLayout.vue'
import HomePage from '../pages/main/HomePage.vue'
import NewsPage from '../pages/news/NewsPage.vue'
import ArticleDetail from '../pages/news/ArticleDetail.vue'
import LoginPage from '../pages/LoginPage.vue'
import RoomsPage from '../pages/RoomsPage.vue'

const routes = [
    {
        path : '/',
        name : 'home',
        component : MainLayout,
        children : [
            {
                path : '',
                name : 'MainPage',
                component : HomePage,
                meta: { title: 'Главная' }
            },
            {
                path : 'news',
                name : 'News',
                component : NewsPage,
                meta: { title: 'Лента новостей' }
            },
            {
                path : 'news/:id',
                name : 'ArticleDetail',
                component : ArticleDetail,
                meta: { title: 'Новость' }
            },
            {
                path : 'login',
                name : 'Login',
                component : LoginPage,
                meta: { title: 'Вход' }
            },
            {
                path : 'rooms',
                name : 'Rooms',
                component : RoomsPage,
                meta: { title: 'Залы кампуса' }
            }
        ]
    }
]

const router = VueRouter.createRouter({
    history : VueRouter.createWebHashHistory(),
    routes
})

// Dynamic page titles
router.beforeEach((to, _from, next) => {
    document.title = to.meta.title ? `${to.meta.title} | Кампус БГУ` : 'Кампус БГУ';
    next();
})

export default router;