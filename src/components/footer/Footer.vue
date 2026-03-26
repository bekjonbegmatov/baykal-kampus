<template>
    <footer class="campus-footer">

        <!-- Main footer body -->
        <div class="footer-body">
            <div class="container">
                <div class="row">

                    <!-- Col 1: Brand + about -->
                    <div class="col-lg-4 col-md-6 mb-5 mb-lg-0">
                        <div class="footer-brand">
                            <img src="@img/baykal-logo.png" alt="Байкал" height="55" class="footer-logo">
                        </div>
                        <p class="footer-about">
                            Межвузовский кампус мирового уровня «Байкал» — современный образовательный
                            и научный центр в г. Улан-Удэ, объединяющий ведущие вузы Республики Бурятия.
                        </p>
                        <div class="footer-socials">
                            <a href="https://vk.com/cbaikal" target="_blank" rel="noopener" class="social-btn" title="ВКонтакте">
                                <i class="fa fa-vk"></i>
                            </a>
                            <a href="https://t.me/cbaikal" target="_blank" rel="noopener" class="social-btn" title="Telegram">
                                <i class="fa fa-telegram"></i>
                            </a>
                            <a href="https://campusbaikal.ru" target="_blank" rel="noopener" class="social-btn" title="Официальный сайт">
                                <i class="fa fa-globe"></i>
                            </a>
                        </div>
                    </div>

                    <!-- Col 2: Navigation -->
                    <div class="col-lg-2 col-md-6 col-6 mb-4 mb-lg-0">
                        <h4 class="footer-col-title">Навигация</h4>
                        <ul class="footer-links">
                            <li><router-link to="/">Главная</router-link></li>
                            <li><router-link to="/rooms">Залы кампуса</router-link></li>
                            <li><router-link to="/schedule">Расписание</router-link></li>
                            <li><router-link to="/schedule/rating">Рейтинг занятий</router-link></li>
                            <li><router-link to="/news">Новости</router-link></li>
                            <li><router-link to="/bookings">Мои бронирования</router-link></li>
                        </ul>
                    </div>

                    <!-- Col 3: Universities -->
                    <div class="col-lg-3 col-md-6 col-6 mb-4 mb-lg-0">
                        <h4 class="footer-col-title">Вузы-участники</h4>
                        <ul class="footer-links">
                            <li><a href="https://bsu.ru" target="_blank" rel="noopener noreferrer">БГУ им. Д. Банзарова</a></li>
                            <li><a href="https://esstum.ru" target="_blank" rel="noopener noreferrer">ВСГУТУ</a></li>
                            <li><a href="https://bgsxa.ru" target="_blank" rel="noopener noreferrer">БГСХА им. В.Р. Филиппова</a></li>
                            <li><a href="https://vsgik.ru" target="_blank" rel="noopener noreferrer">ВСГИК</a></li>
                            <li><a href="https://sibguti.ru" target="_blank" rel="noopener noreferrer">БИИ СибГУТИ</a></li>
                        </ul>
                    </div>

                    <!-- Col 4: Contacts -->
                    <div class="col-lg-3 col-md-6 mb-4 mb-lg-0">
                        <h4 class="footer-col-title">Контакты</h4>
                        <ul class="footer-contacts">
                            <li>
                                <i class="fa fa-map-marker"></i>
                                <span>670001, Республика Бурятия,<br>г. Улан-Удэ, ул. Коммунистическая, д. 47, каб. 414</span>
                            </li>
                            <li>
                                <i class="fa fa-phone"></i>
                                <a href="tel:+73012214915">8 (3012) 21-49-15</a>
                            </li>
                            <li>
                                <i class="fa fa-envelope"></i>
                                <a href="mailto:minobr@govrb.ru">minobr@govrb.ru</a>
                            </li>
                            <li>
                                <i class="fa fa-globe"></i>
                                <a href="https://campusbaikal.ru" target="_blank" rel="noopener">campusbaikal.ru</a>
                            </li>
                        </ul>
                    </div>

                </div>
            </div>
        </div>

        <!-- Bottom bar -->
        <div class="footer-bottom">
            <div class="container">
                <div class="footer-bottom__inner">
                    <span>© {{ year }} Кампус «Байкал» · Министерство образования и науки Республики Бурятия</span>
                    <span class="footer-bottom__right">
                        Реализуется в рамках нацпроекта
                        <strong>«Молодёжь и дети»</strong>
                    </span>
                </div>
            </div>
        </div>

    </footer>
</template>

<script>
export default {
    name: 'Footer',
    computed: {
        year() { return new Date().getFullYear(); }
    }
};
</script>

<style scoped>
.campus-footer {
    background: #0d1f3c;
    color: rgba(255,255,255,0.75);
    font-size: 14px;
}

.footer-body {
    padding: 60px 0 40px;
}

/* Brand */
.footer-brand { margin-bottom: 16px; }
.footer-logo { filter: brightness(0) invert(1); opacity: 0.9; }
.footer-about {
    font-size: 13px;
    line-height: 1.7;
    color: rgba(255,255,255,0.6);
    margin-bottom: 20px;
}

/* Socials */
.footer-socials { display: flex; gap: 8px; }
.social-btn {
    width: 36px; height: 36px;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.2);
    display: flex; align-items: center; justify-content: center;
    color: rgba(255,255,255,0.7);
    font-size: 15px;
    text-decoration: none;
    transition: background 0.2s, border-color 0.2s, color 0.2s;
}
.social-btn:hover { background: #1fc2d9; border-color: #1fc2d9; color: #fff; }

/* Column title */
.footer-col-title {
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #fff;
    margin-bottom: 18px;
    position: relative;
    padding-bottom: 10px;
}
.footer-col-title::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0;
    width: 28px; height: 2px;
    background: #1fc2d9;
    border-radius: 2px;
}

/* Nav links */
.footer-links {
    list-style: none;
    padding: 0; margin: 0;
    display: flex; flex-direction: column; gap: 8px;
}
.footer-links a {
    color: rgba(255,255,255,0.6);
    text-decoration: none;
    font-size: 13px;
    transition: color 0.15s, padding-left 0.15s;
    display: block;
}
.footer-links a:hover { color: #1fc2d9; padding-left: 4px; }

/* Contact list */
.footer-contacts {
    list-style: none;
    padding: 0; margin: 0;
    display: flex; flex-direction: column; gap: 12px;
}
.footer-contacts li {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    font-size: 13px;
    color: rgba(255,255,255,0.6);
    line-height: 1.5;
}
.footer-contacts li i {
    color: #1fc2d9;
    margin-top: 2px;
    flex-shrink: 0;
    width: 14px;
    text-align: center;
}
.footer-contacts a {
    color: rgba(255,255,255,0.6);
    text-decoration: none;
    transition: color 0.15s;
}
.footer-contacts a:hover { color: #1fc2d9; }

/* Bottom bar */
.footer-bottom {
    border-top: 1px solid rgba(255,255,255,0.08);
    padding: 16px 0;
}
.footer-bottom__inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    font-size: 12px;
    color: rgba(255,255,255,0.4);
}
.footer-bottom__right strong { color: rgba(255,255,255,0.6); }

@media (max-width: 767px) {
    .footer-bottom__inner { flex-direction: column; text-align: center; }
}
</style>
