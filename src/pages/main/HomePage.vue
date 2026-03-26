<template>
    <div>
        <!-- Hero carousel -->
        <MainSlider />

        <!-- Stats bar -->
        <section class="stats-bar">
            <div class="container">
                <div class="row">
                    <div class="col-6 col-md-3" v-for="s in stats" :key="s.label">
                        <div class="stat-item">
                            <div class="stat-value">{{ s.value }}</div>
                            <div class="stat-label">{{ s.label }}</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- About section -->
        <section id="about-section" class="about-section section-padding">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-lg-6 mb-5 mb-lg-0">
                        <div class="section-badge">О проекте</div>
                        <h2 class="section-title">Кампус мирового уровня<br>в сердце Бурятии</h2>
                        <p class="section-text">
                            <strong>Межвузовский кампус «Байкал»</strong> строится на набережной реки Уда
                            в г. Улан-Удэ — в месте слияния рек Уда и Селенга. Кампус станет частью
                            мастер-плана города и точкой притяжения для студентов из России и зарубежья.
                        </p>
                        <p class="section-text">
                            Проект реализуется по поручению Президента России в рамках национального
                            проекта <strong>«Молодёжь и дети»</strong> и программы развития кампусов до 2036 года.
                        </p>
                        <div class="about-goals">
                            <div class="goal-item" v-for="g in goals" :key="g">
                                <i class="fa fa-check-circle"></i> {{ g }}
                            </div>
                        </div>
                        <router-link to="/rooms" class="boxed-btn3 d-inline-block mt-4">Залы кампуса</router-link>
                    </div>
                    <div class="col-lg-6">
                        <div class="about-infra-grid">
                            <div class="infra-card" v-for="inf in infra" :key="inf.title">
                                <div class="infra-card__icon">
                                    <i :class="'fa ' + inf.icon"></i>
                                </div>
                                <div class="infra-card__body">
                                    <div class="infra-card__title">{{ inf.title }}</div>
                                    <div class="infra-card__area">{{ inf.area }}</div>
                                    <div class="infra-card__desc">{{ inf.desc }}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Universities section -->
        <section id="univers-section" class="univers-section section-padding" style="background:#f8f9fb;">
            <div class="container">
                <div class="text-center mb-5">
                    <div class="section-badge">Партнёры</div>
                    <h2 class="section-title">Вузы-резиденты кампуса</h2>
                    <p class="section-sub">Пять ведущих университетов Республики Бурятия объединились в рамках единой
                        образовательной экосистемы</p>
                </div>
                <div class="row justify-content-center">
                    <div class="col-lg-4 col-md-6 mb-4" v-for="u in universities" :key="u.abbr">
                        <div class="univ-card">
                            <div class="univ-card__logo">
                                <img v-if="u.logo" :src="u.logo" :alt="u.abbr" class="univ-logo-img">
                                <span v-else class="univ-abbr-text">{{ u.abbr }}</span>
                            </div>
                            <div class="univ-card__body">
                                <div class="univ-abbr">{{ u.abbr }}</div>
                                <div class="univ-name">{{ u.name }}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- International section -->
        <section class="intl-section section-padding">
            <div class="container">
                <div class="row align-items-center">
                    <div class="col-lg-5 mb-4 mb-lg-0">
                        <div class="section-badge" style="background:rgba(31,194,217,0.15);color:#1fc2d9;">Международное
                            измерение</div>
                        <h2 class="section-title" style="color:#fff;">Образовательный мост<br>между Востоком и Западом
                        </h2>
                        <p class="section-text" style="color:rgba(255,255,255,0.75);">
                            Республика Бурятия — уникальное место для диалога культур.
                            Кампус станет центром притяжения студентов и учёных из России, Монголии, Китая и других
                            стран Азии.
                        </p>
                    </div>
                    <div class="col-lg-7">
                        <div class="intl-features">
                            <div class="intl-feat" v-for="f in intlFeatures" :key="f.title">
                                <div class="intl-feat__icon"><i :class="'fa ' + f.icon"></i></div>
                                <div>
                                    <div class="intl-feat__title">{{ f.title }}</div>
                                    <div class="intl-feat__desc">{{ f.desc }}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Latest news -->
        <MainNews />

        <!-- Gallery -->
        <div id="gallery-section">
            <GallerySection />
        </div>
    </div>
</template>

<script>
import MainSlider from '@components/sliders/MainSlider.vue';
import MainNews from '@components/news/mainNews.vue';
import GallerySection from '@components/main/GallerySection.vue';
import bsuLogo from '@img/univer/bsu.png';
import bgshaLogo from '@img/univer/bgsha.webp';
import esstumLogo from '@img/univer/esstum.png';
import vsgikLogo from '@img/univer/vsgik.png';
import sibgutiLogo from '@img/univer/sibguti.jpeg';



export default {
    name: 'HomePage',
    components: { MainSlider, MainNews, GallerySection },
    data() {
        return {
            stats: [
                { value: '84 295 м²', label: 'Общая площадь объектов' },
                { value: '5', label: 'Вузов-участников' },
                { value: '2 018', label: 'Мест в общежитиях' },
                { value: '2036', label: 'Год завершения программы' },
            ],
            goals: [
                'Прорывные научные открытия',
                'Разработка технологичных решений',
                'Запуск стартапов',
                'Воплощение карьерных амбиций',
            ],
            infra: [
                {
                    icon: 'fa-university',
                    title: 'Учебный корпус',
                    area: '35 428 м²',
                    desc: 'Современные лаборатории, лекционные залы, коворкинги и общественно-деловые пространства.',
                },
                {
                    icon: 'fa-home',
                    title: 'Жилая зона',
                    area: '48 866 м²',
                    desc: 'Студенческое общежитие на 2 018 мест и общежитие для преподавателей на 60 мест.',
                },
                {
                    icon: 'fa fa-globe',
                    title: 'Спорт и досуг',
                    area: 'Открытые площадки',
                    desc: 'Футбольное поле, беговые дорожки, фитнес-зал, зелёные зоны и коворкинги.',
                },
            ],
            universities: [
                { abbr: 'БГУ', name: 'им. Д. Банзарова', logo: bsuLogo },
                { abbr: 'ВСГУТУ', name: '', logo: esstumLogo },
                { abbr: 'БГСХА', name: 'им. В. Р. Филиппова', logo: bgshaLogo },
                { abbr: 'ВСГИК', name: 'институт культуры', logo: vsgikLogo },
                { abbr: 'СибГУТИ', name: 'Бурятский институт инфокоммуникаций', logo: sibgutiLogo },
            ],
            intlFeatures: [
                {
                    icon: 'fa-graduation-cap',
                    title: 'Совместные программы',
                    desc: 'Партнёрство с ведущими университетами Азии — Монголии, Китая и других стран.',
                },
                {
                    icon: 'fa-language',
                    title: 'Иностранные языки',
                    desc: 'Условия для изучения восточных языков и программы языкового обмена.',
                },
                {
                    icon: 'fa-exchange',
                    title: 'Образовательный обмен',
                    desc: 'Программы студенческого обмена и совместные исследовательские проекты.',
                },
                {
                    icon: 'fa-globe',
                    title: 'Востоковедение',
                    desc: 'Центр компетенций по востоковедению и международному сотрудничеству.',
                },
            ],
        };
    },
};
</script>

<style scoped>
/* Stats bar */
.stats-bar {
    background: #224262;
    padding: 0;
}

.stat-item {
    text-align: center;
    padding: 28px 12px;
    border-right: 1px solid rgba(255, 255, 255, 0.1);
    color: #fff;
}

.stat-item:last-child {
    border-right: none;
}

.stat-value {
    font-size: 28px;
    font-weight: 800;
    color: #1fc2d9;
    line-height: 1;
    margin-bottom: 6px;
}

.stat-label {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.6);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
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
    line-height: 1.25;
    margin-bottom: 16px;
}

.section-sub {
    font-size: 15px;
    color: #777;
    max-width: 560px;
    margin: 0 auto;
}

.section-text {
    font-size: 15px;
    color: #555;
    line-height: 1.75;
    margin-bottom: 14px;
}

/* About goals */
.about-goals {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 16px;
}

.goal-item {
    font-size: 14px;
    color: #333;
    display: flex;
    align-items: center;
    gap: 8px;
}

.goal-item .fa {
    color: #1fc2d9;
    font-size: 15px;
}

/* Infrastructure grid */
.about-infra-grid {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.infra-card {
    display: flex;
    gap: 16px;
    align-items: flex-start;
    padding: 18px 20px;
    background: #fff;
    border: 1px solid #eee;
    border-radius: 10px;
    /* box-shadow: 0 2px 10px rgba(0,0,0,0.04); */
    /* transition: box-shadow 0.2s, transform 0.2s; */
}

.infra-card:hover {
    /* box-shadow: 0 6px 20px rgba(34,66,98,0.12); */
    transform: translateY(-2px);
}

.infra-card__icon {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    background: #e8f7fb;
    color: #224262;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    flex-shrink: 0;
}

.infra-card__title {
    font-size: 15px;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 2px;
}

.infra-card__area {
    font-size: 12px;
    font-weight: 700;
    color: #1fc2d9;
    margin-bottom: 4px;
}

.infra-card__desc {
    font-size: 12px;
    color: #888;
    line-height: 1.5;
}

/* Universities */
.univ-card {
    background: #fff;
    border: 1px solid #eee;
    border-radius: 12px;
    padding: 24px 20px;
    display: flex;
    align-items: center;
    gap: 16px;
    transition: box-shadow 0.2s, border-color 0.2s, transform 0.2s;
    height: 100%;
}

.univ-card:hover {
    border-color: #224262;
    box-shadow: 0 6px 20px rgba(34, 66, 98, 0.1);
    transform: translateY(-2px);
}

.univ-card__logo {
    width: 56px;
    height: 56px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f0f4f8;
    border-radius: 10px;
    overflow: hidden;
}

.univ-logo-img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    padding: 6px;
}

.univ-abbr-text {
    font-size: 12px;
    font-weight: 800;
    color: #224262;
    text-align: center;
}

.univ-abbr {
    font-size: 16px;
    font-weight: 800;
    color: #224262;
}

.univ-name {
    font-size: 12px;
    color: #888;
    margin-top: 2px;
    line-height: 1.4;
}

/* International section */
.intl-section {
    background: linear-gradient(135deg, #0d1f3c 0%, #224262 100%);
}

.intl-features {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
}

.intl-feat {
    display: flex;
    gap: 14px;
    padding: 18px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    transition: background 0.2s;
}

.intl-feat:hover {
    background: rgba(255, 255, 255, 0.1);
}

.intl-feat__icon {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    background: rgba(31, 194, 217, 0.2);
    color: #1fc2d9;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
}

.intl-feat__title {
    font-size: 14px;
    font-weight: 700;
    color: #fff;
    margin-bottom: 4px;
}

.intl-feat__desc {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.6);
    line-height: 1.5;
}

@media (max-width: 767px) {
    .section-title {
        font-size: 24px;
    }

    .intl-features {
        grid-template-columns: 1fr;
    }

    .stat-value {
        font-size: 22px;
    }
}
</style>
