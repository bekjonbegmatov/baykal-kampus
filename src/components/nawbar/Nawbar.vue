<template>
    <header>
        <div class="header-area ">
            <div class="header-top_area">
                <div class="container-fluid">
                    <div class="row">
                        <div class="col-lg-12">
                            <div class="header_top_wrap d-flex justify-content-between align-items-center">
                                <div class="text_wrap">
                                    <p><span>+880166 253 232</span> <span>info@domain.com</span></p>
                                </div>
                                <div class="text_wrap">
                                    <p>
                                        <router-link to="/login" v-if="!$store.getters.getIsLogin"><i class="ti-user"></i> Войти</router-link>
                                        <span v-else class="d-flex align-items-center" style="gap:12px;">
                                            <router-link to="/bookings"><i class="ti-calendar"></i> Мои бронирования</router-link>
                                            <a href="#" @click.prevent="logout" style="color:#fff;"><i class="ti-power-off"></i> Выйти</a>
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div id="sticky-header" class="main-header-area">
                <div class="container-fluid">
                    <div class="row">
                        <div class="col-lg-12">
                            <div class="header_wrap d-flex justify-content-between align-items-center">
                                <div class="header_left">
                                    <div class="logo">
                                        <router-link to="/">
                                            <img src="@img/baykal-logo.png" alt="" height="60">
                                        </router-link>
                                    </div>
                                </div>
                                <div class="header_right d-flex align-items-center">
                                    <div class="main-menu d-none d-lg-block">
                                        <nav>
                                            <ul id="navigation">
                                                <li>
                                                    <router-link to="/">Главная</router-link>
                                                </li>
                                                <li>
                                                    <router-link to="/rooms">Залы кампуса</router-link>
                                                </li>
                                                <li>
                                                    <router-link to="/schedule">Расписание</router-link>
                                                </li>
                                                <li>
                                                    <router-link to="/news">Новости</router-link>
                                                </li>
                                            </ul>
                                        </nav>
                                    </div>
                                    <div class="Appointment">
                                        <div class="book_btn d-none d-lg-block">
                                            <router-link to="/rooms">Забронировать</router-link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-12">
                            <div class="mobile_menu d-block d-lg-none"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
</template>

<script>
export default {
    name: "Nawbar",
    methods: {
        logout() {
            this.$store.dispatch('logout');
            this.$router.push('/');
        }
    }
};
</script>
