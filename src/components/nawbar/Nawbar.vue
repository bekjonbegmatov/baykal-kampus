<template>
    <header>
        <div class="header-area">
            <div class="header-top_area">
                <div class="container-fluid">
                    <div class="row">
                        <div class="col-lg-12">
                            <div class="header_top_wrap d-flex justify-content-between align-items-center">
                                <div class="text_wrap">
                                    <p>
                                        <i class="fa fa-phone mr-1"></i>
                                        <a href="tel:+73012214915" style="color:inherit;">8 (3012) 21-49-15</a>
                                        <span class="mx-2">·</span>
                                        <i class="fa fa-envelope mr-1"></i>
                                        <a href="mailto:minobr@govrb.ru" style="color:inherit;">minobr@govrb.ru</a>
                                    </p>
                                </div>
                                <div class="text_wrap">
                                    <p>
                                        <router-link to="/login" v-if="!$store.getters.getIsLogin">
                                            <i class="ti-user"></i> Войти
                                        </router-link>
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
                                            <img src="@img/baykal-logo.png" alt="Кампус Байкал" height="60">
                                        </router-link>
                                    </div>
                                </div>
                                <div class="header_right d-flex align-items-center">
                                    <div class="main-menu d-none d-lg-block">
                                        <nav>
                                            <ul id="navigation">
                                                <!-- Главная + якорное подменю -->
                                                <li>
                                                    <router-link to="/">Главная</router-link>
                                                    <ul class="submenu">
                                                        <li><a href="#" @click.prevent="goSection('about-section')"><i class="fa fa-info-circle mr-1"></i>О проекте</a></li>
                                                        <li><a href="#" @click.prevent="goSection('univers-section')"><i class="fa fa-university mr-1"></i>Вузы-резиденты</a></li>
                                                        <li><a href="#" @click.prevent="goSection('gallery-section')"><i class="fa fa-photo mr-1"></i>Галерея</a></li>
                                                    </ul>
                                                </li>
                                                <li>
                                                    <router-link to="/about">О кампусе</router-link>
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
            if(confirm('Вы уверены, что хотите выйти?')) {
                this.$store.dispatch('logout');
                this.$router.push('/');
            }
        },
        goSection(id) {
            const scroll = () => {
                const el = document.getElementById(id);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            };
            if (this.$route.path === '/') {
                scroll();
            } else {
                this.$router.push('/').then(() => setTimeout(scroll, 150));
            }
        },
    }
};
</script>

<style scoped>
.mr-1 { margin-right: 4px; }
.mx-2 { margin: 0 6px; }
</style>
