<template>
    <div>

        <!-- Hero -->
        <div class="about-hero" :style="{ backgroundImage: `url(${heroImg})` }">
            <div class="about-hero__overlay"></div>
            <div class="container about-hero__body">
                <div class="section-badge-light">О проекте</div>
                <h1 class="about-hero__title">Межвузовский кампус<br>мирового уровня «Байкал»</h1>
                <p class="about-hero__sub">Улан-Удэ · Республика Бурятия · Набережная реки Уда</p>
            </div>
        </div>

        <!-- Mission -->
        <section class="section-padding">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-lg-6 mb-5 mb-lg-0">
                        <img :src="img2" alt="Кампус Байкал" class="about-img rounded-lg">
                    </div>
                    <div class="col-lg-6">
                        <div class="section-badge">Миссия</div>
                        <h2 class="section-title">Точка притяжения<br>амбициозных студентов</h2>
                        <p class="section-text">
                            Кампус создаётся как <strong>образовательный и научный центр мирового уровня</strong>
                            в г. Улан-Удэ — в месте слияния рек Уда и Селенга, на набережной.
                            Он станет частью мастер-плана города и центром притяжения студентов
                            из России, Монголии, Китая и других стран.
                        </p>
                        <div class="mission-goals">
                            <div class="mission-goal" v-for="g in missionGoals" :key="g.text">
                                <div class="mission-goal__icon"><i :class="'fa ' + g.icon"></i></div>
                                <span>{{ g.text }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Stats band -->
        <section class="stats-band">
            <div class="container">
                <div class="row text-center">
                    <div class="col-6 col-md-3" v-for="s in stats" :key="s.label">
                        <div class="sband-item">
                            <div class="sband-value">{{ s.value }}</div>
                            <div class="sband-label">{{ s.label }}</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Infrastructure -->
        <section class="section-padding" style="background:#f8f9fb;">
            <div class="container">
                <div class="text-center mb-5">
                    <div class="section-badge">Инфраструктура</div>
                    <h2 class="section-title">Объекты кампуса</h2>
                    <p class="section-sub">Общая площадь объектов — <strong>84 295 м²</strong></p>
                </div>
                <div class="row">
                    <div class="col-lg-4 col-md-6 mb-4" v-for="obj in objects" :key="obj.title">
                        <div class="obj-card">
                            <div class="obj-card__icon"><i :class="'fa ' + obj.icon"></i></div>
                            <h4 class="obj-card__title">{{ obj.title }}</h4>
                            <div class="obj-card__area">{{ obj.area }}</div>
                            <ul class="obj-card__list">
                                <li v-for="f in obj.features" :key="f">{{ f }}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Universities -->
        <section class="section-padding">
            <div class="container">
                <div class="text-center mb-5">
                    <div class="section-badge">Партнёры</div>
                    <h2 class="section-title">Вузы-резиденты</h2>
                </div>
                <div class="row">
                    <div class="col-lg-12">
                        <div class="univ-table">
                            <div class="univ-row" v-for="(u, i) in universities" :key="u.abbr">
                                <div class="univ-num">{{ i + 1 }}</div>
                                <div class="univ-logo-wrap">
                                    <img v-if="u.logo" :src="u.logo" :alt="u.abbr" class="univ-tbl-logo">
                                    <div v-else class="univ-tbl-placeholder">{{ u.abbr[0] }}</div>
                                </div>
                                <div class="univ-info">
                                    <div class="univ-abbr-big">{{ u.abbr }}</div>
                                    <div class="univ-full">{{ u.full }}</div>
                                </div>
                                <div class="univ-tag" v-if="u.tag">{{ u.tag }}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Competence centers -->
        <section class="section-padding" style="background:#f8f9fb;">
            <div class="container">
                <div class="text-center mb-5">
                    <div class="section-badge">Компетенции</div>
                    <h2 class="section-title">Центры компетенций</h2>
                </div>
                <div class="centers-grid">
                    <div class="center-chip" v-for="c in centers" :key="c.name">
                        <i :class="'fa ' + c.icon"></i>
                        <span>{{ c.name }}</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- Timeline -->
        <section class="section-padding">
            <div class="container">
                <div class="text-center mb-5">
                    <div class="section-badge">История</div>
                    <h2 class="section-title">Ключевые события</h2>
                </div>
                <div class="timeline">
                    <div class="tl-item" v-for="(ev, i) in timeline" :key="i">
                        <div class="tl-dot"></div>
                        <div class="tl-card">
                            <div class="tl-date">{{ ev.date }}</div>
                            <div class="tl-text">{{ ev.text }}</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Contact -->
        <section class="contact-section section-padding">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-lg-6 mb-4 mb-lg-0">
                        <div class="section-badge" style="background:rgba(31,194,217,0.15);color:#1fc2d9;">Контакты
                        </div>
                        <h2 class="section-title" style="color:#fff;">Министерство образования<br>и науки Республики
                            Бурятия</h2>
                        <div class="contact-items">
                            <div class="contact-item">
                                <i class="fa fa-map-marker"></i>
                                <span>670001, Республика Бурятия, г. Улан-Удэ,<br>ул. Коммунистическая, д. 47, каб.
                                    414</span>
                            </div>
                            <div class="contact-item">
                                <i class="fa fa-phone"></i>
                                <a href="tel:+73012214915">8 (3012) 21-49-15</a>
                            </div>
                            <div class="contact-item">
                                <i class="fa fa-envelope"></i>
                                <a href="mailto:minobr@govrb.ru">minobr@govrb.ru</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-6">
                        <div class="contact-links">
                            <a href="https://campusbaikal.ru" target="_blank" rel="noopener" class="clink-btn">
                                <i class="fa fa-globe"></i>
                                <span>
                                    <small>Официальный сайт</small>
                                    campusbaikal.ru
                                </span>
                                <i class="fa fa-arrow-right ml-auto"></i>
                            </a>
                            <a href="https://vk.com/cbaikal" target="_blank" rel="noopener" class="clink-btn">
                                <i class="fa fa-vk"></i>
                                <span>
                                    <small>ВКонтакте</small>
                                    vk.com/cbaikal
                                </span>
                                <i class="fa fa-arrow-right ml-auto"></i>
                            </a>
                            <a href="https://t.me/cbaikal" target="_blank" rel="noopener" class="clink-btn">
                                <i class="fa fa-telegram"></i>
                                <span>
                                    <small>Telegram</small>
                                    @cbaikal
                                </span>
                                <i class="fa fa-arrow-right ml-auto"></i>
                            </a>
                            <a href="https://egov-buryatia.ru/mino/" target="_blank" rel="noopener" class="clink-btn">
                                <i class="fa fa-institution"></i>
                                <span>
                                    <small>Министерство</small>
                                    egov-buryatia.ru/mino
                                </span>
                                <i class="fa fa-arrow-right ml-auto"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    </div>
</template>

<script>
import bsuLogo from '@img/univer/bsu.png';
import bgshaLogo from '@img/univer/bgsha.webp';
import esstumLogo from '@img/univer/esstum.png';

const GALLERY = 'https://campusbaikal.ru/assets/images/gallery/';

export default {
    name: 'AboutPage',
    data() {
        return {
            heroImg: GALLERY + '1.jpg',
            img2: GALLERY + '3.png',

            missionGoals: [
                { icon: 'fa-flask', text: 'Прорывные научные открытия' },
                { icon: 'fa-lightbulb-o', text: 'Разработка технологичных решений' },
                { icon: 'fa-rocket', text: 'Запуск стартапов и инициатив' },
                { icon: 'fa-line-chart', text: 'Воплощение карьерных амбиций' },
            ],

            stats: [
                { value: '84 295 м²', label: 'Общая площадь' },
                { value: '5', label: 'Вузов-участников' },
                { value: '2 018', label: 'Мест в общежитии' },
                { value: '40', label: 'Кампусов к 2036 г.' },
            ],

            objects: [
                {
                    icon: 'fa-university',
                    title: 'Учебный корпус',
                    area: '35 428 м²',
                    features: [
                        'Современные лаборатории',
                        'Лекционные залы',
                        'Коворкинги',
                        'Общественно-деловые пространства',
                    ],
                },
                {
                    icon: 'fa-home',
                    title: 'Студенческое общежитие',
                    area: '45 749 м²',
                    features: [
                        '2 018 мест для студентов',
                        'Современные жилые блоки',
                        'Зоны отдыха и досуга',
                        'Круглосуточная охрана',
                    ],
                },
                {
                    icon: 'fa-users',
                    title: 'Общежитие для преподавателей',
                    area: '3 117 м²',
                    features: [
                        '60 мест',
                        'Удобная инфраструктура',
                        'Зелёные зоны',
                        'Спортивные площадки',
                    ],
                },
            ],

            universities: [
                { abbr: 'БГУ', full: 'Бурятский государственный университет им. Д. Банзарова', logo: bsuLogo, },
                { abbr: 'ВСГУТУ', full: 'Восточно-Сибирский государственный университет технологий и управления', logo: esstumLogo, tag: null },
                { abbr: 'БГСХА', full: 'Бурятская государственная сельскохозяйственная академия им. В. Р. Филиппова', logo: bgshaLogo, tag: null },
                { abbr: 'ВСГИК', full: 'Восточно-Сибирский государственный институт культуры', logo: null, tag: null },
                { abbr: 'БИИ СибГУТИ', full: 'Бурятский институт инфокоммуникаций СибГУТИ', logo: null, tag: null },
            ],

            centers: [
                { icon: 'fa-cogs', name: 'Технологический инжиниринг' },
                { icon: 'fa-heartbeat', name: 'Интегративная медицина' },
                { icon: 'fa-paint-brush', name: 'Креативные индустрии' },
                { icon: 'fa-globe', name: 'Востоковедение' },
                { icon: 'fa-handshake-o', name: 'Международное сотрудничество' },
            ],

            timeline: [
                { date: '25 сентября 2025', text: 'Получено положительное Заключение № 03-1-1-3-057197-2025 экспертизы проектно-сметной документации.' },
                { date: '26 сентября 2025', text: 'Получено положительное Заключение об эффективности инвестиционного проекта от Министерства экономического развития РФ.' },
                { date: '13 октября 2025', text: 'Получен протокол Рабочей группы Правительственной комиссии с положительным решением о включении объекта в РОКС.' },
            ],
        };
    },
    mounted() {
        document.title = 'О кампусе | Кампус Байкал';
    },
};
</script>

<style scoped>
/* Hero */
.about-hero {
    position: relative;
    height: 480px;
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
}

.about-hero__overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(120deg, rgba(13, 31, 60, 0.85) 0%, rgba(13, 31, 60, 0.5) 100%);
}

.about-hero__body {
    position: relative;
    z-index: 2;
    color: #fff;
}

.section-badge-light {
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #1fc2d9;
    background: rgba(31, 194, 217, 0.15);
    border: 1px solid rgba(31, 194, 217, 0.35);
    border-radius: 20px;
    padding: 4px 14px;
    margin-bottom: 16px;
}

.about-hero__title {
    font-size: 42px;
    font-weight: 800;
    line-height: 1.2;
    margin-bottom: 12px;
    color: #fff;
    text-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);
}

.about-hero__sub {
    font-size: 15px;
    color: rgba(255, 255, 255, 0.7);
}

/* Section shared */
.section-badge {
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #224262;
    background: rgba(34, 66, 98, 0.1);
    border-radius: 20px;
    padding: 4px 14px;
    margin-bottom: 14px;
}

.section-title {
    font-size: 32px;
    font-weight: 800;
    color: #1a1a1a;
    margin-bottom: 14px;
    line-height: 1.25;
}

.section-sub {
    font-size: 15px;
    color: #777;
    max-width: 520px;
    margin: 0 auto;
}

.section-text {
    font-size: 15px;
    color: #555;
    line-height: 1.75;
    margin-bottom: 14px;
}

/* About image */
.about-img {
    width: 100%;
    border-radius: 12px;
    box-shadow: 0 12px 40px rgba(34, 66, 98, 0.15);
}

/* Mission goals */
.mission-goals {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 20px;
}

.mission-goal {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 14px;
    color: #333;
}

.mission-goal__icon {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    background: #e8f7fb;
    color: #224262;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    flex-shrink: 0;
}

/* Stats band */
.stats-band {
    background: #224262;
    padding: 0;
}

.sband-item {
    padding: 30px 12px;
    border-right: 1px solid rgba(255, 255, 255, 0.1);
}

.sband-item:last-child {
    border-right: none;
}

.sband-value {
    font-size: 30px;
    font-weight: 800;
    color: #1fc2d9;
    line-height: 1;
    margin-bottom: 6px;
}

.sband-label {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.55);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

/* Object cards */
.obj-card {
    background: #fff;
    border: 1px solid #eee;
    border-radius: 12px;
    padding: 24px;
    height: 100%;
    transition: box-shadow 0.2s, transform 0.2s;
}

.obj-card:hover {
    box-shadow: 0 8px 24px rgba(34, 66, 98, 0.1);
    transform: translateY(-3px);
}

.obj-card__icon {
    width: 52px;
    height: 52px;
    border-radius: 12px;
    background: #e8f7fb;
    color: #224262;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    margin-bottom: 16px;
}

.obj-card__title {
    font-size: 17px;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 4px;
}

.obj-card__area {
    font-size: 13px;
    font-weight: 700;
    color: #1fc2d9;
    margin-bottom: 14px;
}

.obj-card__list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.obj-card__list li {
    font-size: 13px;
    color: #666;
    padding: 5px 0;
    border-bottom: 1px solid #f5f5f5;
    display: flex;
    align-items: center;
    gap: 8px;
}

.obj-card__list li::before {
    content: '—';
    color: #1fc2d9;
    font-weight: 700;
    flex-shrink: 0;
}

/* Universities table */
.univ-table {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.univ-row {
    display: flex;
    align-items: center;
    gap: 16px;
    background: #fff;
    border: 1px solid #eee;
    border-radius: 10px;
    padding: 14px 20px;
    transition: border-color 0.2s, box-shadow 0.2s;
}

.univ-row:hover {
    border-color: #224262;
    box-shadow: 0 4px 16px rgba(34, 66, 98, 0.08);
}

.univ-num {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: #224262;
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.univ-logo-wrap {
    width: 44px;
    height: 44px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f0f4f8;
    border-radius: 8px;
    overflow: hidden;
}

.univ-tbl-logo {
    width: 100%;
    height: 100%;
    object-fit: contain;
    padding: 4px;
}

.univ-tbl-placeholder {
    font-size: 16px;
    font-weight: 800;
    color: #224262;
}

.univ-info {
    flex: 1;
}

.univ-abbr-big {
    font-size: 15px;
    font-weight: 800;
    color: #224262;
}

.univ-full {
    font-size: 12px;
    color: #888;
    margin-top: 2px;
}

.univ-tag {
    font-size: 11px;
    font-weight: 700;
    color: #1fc2d9;
    background: rgba(31, 194, 217, 0.1);
    border: 1px solid rgba(31, 194, 217, 0.3);
    border-radius: 12px;
    padding: 3px 10px;
    white-space: nowrap;
}

/* Centers grid */
.centers-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: center;
}

.center-chip {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 14px 22px;
    border-radius: 10px;
    background: #fff;
    border: 1px solid #e0e8f0;
    font-size: 15px;
    font-weight: 600;
    color: #224262;
    transition: background 0.2s, border-color 0.2s, transform 0.2s;
}

.center-chip:hover {
    background: #224262;
    color: #fff;
    border-color: #224262;
    transform: translateY(-2px);
}

.center-chip i {
    font-size: 18px;
}

/* Timeline */
.timeline {
    position: relative;
    max-width: 720px;
    margin: 0 auto;
}

.timeline::before {
    content: '';
    position: absolute;
    left: 18px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: #e0e8f0;
}

.tl-item {
    display: flex;
    gap: 24px;
    margin-bottom: 28px;
    position: relative;
}

.tl-dot {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: #224262;
    flex-shrink: 0;
    border: 4px solid #fff;
    box-shadow: 0 0 0 2px #224262;
    z-index: 1;
}

.tl-card {
    background: #fff;
    border: 1px solid #eee;
    border-radius: 10px;
    padding: 16px 20px;
    flex: 1;
}

.tl-date {
    font-size: 12px;
    font-weight: 700;
    color: #1fc2d9;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 6px;
}

.tl-text {
    font-size: 14px;
    color: #555;
    line-height: 1.6;
}

/* Contact section */
.contact-section {
    background: linear-gradient(135deg, #0d1f3c 0%, #224262 100%);
}

.contact-items {
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin-top: 24px;
}

.contact-item {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.75);
    line-height: 1.5;
}

.contact-item i {
    color: #1fc2d9;
    margin-top: 2px;
    flex-shrink: 0;
    width: 14px;
}

.contact-item a {
    color: rgba(255, 255, 255, 0.75);
    text-decoration: none;
}

.contact-item a:hover {
    color: #1fc2d9;
}

.contact-links {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.clink-btn {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 18px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.07);
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: rgba(255, 255, 255, 0.85);
    text-decoration: none;
    font-size: 15px;
    font-weight: 600;
    transition: background 0.2s, border-color 0.2s;
}

.clink-btn:hover {
    background: rgba(31, 194, 217, 0.2);
    border-color: rgba(31, 194, 217, 0.4);
    color: #fff;
}

.clink-btn>.fa:first-child {
    font-size: 18px;
    color: #1fc2d9;
    width: 20px;
    text-align: center;
}

.clink-btn span {
    flex: 1;
    line-height: 1.3;
}

.clink-btn span small {
    display: block;
    font-size: 11px;
    color: rgba(255, 255, 255, 0.45);
    font-weight: 400;
}

.ml-auto {
    margin-left: auto;
}

@media (max-width: 767px) {
    .about-hero__title {
        font-size: 26px;
    }

    .section-title {
        font-size: 24px;
    }

    .timeline::before {
        left: 16px;
    }
}
</style>
