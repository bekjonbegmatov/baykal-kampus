import * as VueRouter from 'vue-router'

import MainLayout from '../pages/Layauts/MainLayout.vue'
import HomePage from '../pages/main/HomePage.vue'
import NewsPage from '../pages/news/NewsPage.vue'
import ArticleDetail from '../pages/news/ArticleDetail.vue'
import LoginPage from '../pages/LoginPage.vue'
import RoomsPage from '../pages/RoomsPage.vue'
import RoomDetail from '../pages/RoomDetail.vue'
import MyBookings from '../pages/MyBookings.vue'
import SchedulePage from '../pages/schedule/SchedulePage.vue'
import GroupSchedulePage from '../pages/schedule/GroupSchedulePage.vue'
import ScheduleSearchPage from '../pages/schedule/ScheduleSearchPage.vue'
import AboutPage from '../pages/AboutPage.vue'
import RatingPage from '../pages/schedule/RatingPage.vue'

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
                path : 'about',
                name : 'About',
                component : AboutPage,
                meta: { title: 'О кампусе' }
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
            },
            {
                path : 'rooms/:id',
                name : 'RoomDetail',
                component : RoomDetail,
                meta: { title: 'Зал кампуса' }
            },
            {
                path : 'bookings',
                name : 'MyBookings',
                component : MyBookings,
                meta: { title: 'Мои бронирования' }
            },
            {
                path : 'schedule',
                name : 'Schedule',
                component : SchedulePage,
                meta: { title: 'Расписание занятий' }
            },
            {
                path : 'schedule/search',
                name : 'ScheduleSearch',
                component : ScheduleSearchPage,
                meta: { title: 'Поиск по расписанию' }
            },
            {
                path : 'schedule/rating',
                name : 'ScheduleRating',
                component : RatingPage,
                meta: { title: 'Рейтинг занятий' }
            },
            {
                path : 'schedule/:group',
                name : 'GroupSchedule',
                component : GroupSchedulePage,
                meta: { title: 'Расписание группы' }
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
    document.title = to.meta.title ? `${to.meta.title} | Кампус Байкал` : 'Кампус Байкал';
    next();
})

export default router;
