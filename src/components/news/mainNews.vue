<template>
    <div class="recent_news_area section__padding">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-lg-8 col-md-10">
                    <div class="section_title text-center mb-70">
                        <h3 class="mb-45">Последние новости</h3>
                        <p>Актуальные события из жизни университетов Бурятии</p>
                    </div>
                </div>
            </div>

            <div class="row">
                <div class="col-md-4" v-for="item in latestNews" :key="item.id">
                    <div class="news-card" @click="$router.push(`/news/${item.id}`)">

                        <!-- Fixed-height image -->
                        <div class="news-card__img">
                            <img :src="item.imgurl" :alt="item.title">
                            <!-- Date badge -->
                            <div class="news-card__date">
                                <span class="day">{{ dayOf(item.date) }}</span>
                                <span class="mon">{{ monOf(item.date) }}</span>
                            </div>
                            <!-- University logo -->
                            <div class="news-card__univ">
                                <img v-if="getLogo(item.univercity)" :src="getLogo(item.univercity)" :alt="item.badge">
                                <span>{{ item.badge }}</span>
                            </div>
                        </div>

                        <!-- Card body -->
                        <div class="news-card__body">
                            <h4 class="news-card__title">{{ item.title }}</h4>
                            <p class="news-card__preview">{{ item.preview }}</p>
                            <span class="news-card__link">Читать далее <i class="fa fa-arrow-right ml-1"></i></span>
                        </div>

                    </div>
                </div>
            </div>

            <!-- All news button -->
            <div class="text-center mt-5">
                <router-link to="/news" class="boxed-btn5" style="padding:12px 36px;font-size:14px;display:inline-block;">
                    <i class="fa fa-newspaper-o mr-2"></i>Все новости
                </router-link>
            </div>
        </div>
    </div>
</template>

<script>
import newsData from '@/data/news.json';

export default {
    name: 'MainNews',
    data() {
        return { newsData };
    },
    computed: {
        latestNews() {
            const universities = ['bsu', 'bgsha', 'esstum'];
            const news = [];
            for (const univ of universities) {
                const item = this.newsData
                    .filter(n => n.univercity === univ)
                    .sort((a, b) => new Date(b.date) - new Date(a.date))[0];
                if (item) news.push(item);
            }
            return news;
        }
    },
    methods: {
        getLogo(univ) {
            const logos = {
                bsu:    '/src/assets/img/univer/bsu.png',
                bgsha:  '/src/assets/img/univer/bgsha.webp',
                esstum: '/src/assets/img/univer/esstum.png',
            };
            return logos[univ] || '';
        },
        dayOf(d) { return new Date(d).getDate(); },
        monOf(d)  { return new Date(d).toLocaleString('ru', { month: 'short' }); },
    }
};
</script>

<style scoped>
/* Card */
.news-card {
    background: #fff;
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid #eef0f3;
    cursor: pointer;
    transition: box-shadow 0.25s, transform 0.25s;
    height: 100%;
    display: flex;
    flex-direction: column;
    margin-bottom: 24px;
}
.news-card:hover {
    box-shadow: 0 8px 28px rgba(34,66,98,0.13);
    transform: translateY(-4px);
}

/* Fixed-height image */
.news-card__img {
    position: relative;
    height: 210px;
    overflow: hidden;
    flex-shrink: 0;
    background: #d8e3ec;
}
.news-card__img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.4s;
}
.news-card:hover .news-card__img img { transform: scale(1.06); }

/* Date badge */
.news-card__date {
    position: absolute;
    bottom: 12px;
    left: 14px;
    background: #224262;
    color: #fff;
    border-radius: 6px;
    padding: 4px 10px;
    text-align: center;
    line-height: 1.2;
}
.news-card__date .day { display: block; font-size: 18px; font-weight: 800; }
.news-card__date .mon { display: block; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; opacity: 0.85; }

/* University badge */
.news-card__univ {
    position: absolute;
    top: 12px;
    left: 12px;
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(255,255,255,0.93);
    padding: 4px 10px 4px 6px;
    border-radius: 20px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.12);
}
.news-card__univ img { height: 20px; width: auto; object-fit: contain; }
.news-card__univ span { font-size: 11px; font-weight: 700; color: #224262; white-space: nowrap; }

/* Card body */
.news-card__body {
    padding: 18px 18px 16px;
    display: flex;
    flex-direction: column;
    flex: 1;
}
.news-card__title {
    font-size: 15px;
    font-weight: 700;
    color: #1a1a1a;
    line-height: 1.45;
    margin-bottom: 10px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
.news-card__preview {
    font-size: 13px;
    color: #777;
    line-height: 1.6;
    flex: 1;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    margin-bottom: 14px;
}
.news-card__link {
    font-size: 12px;
    font-weight: 700;
    color: #1fc2d9;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}
.news-card:hover .news-card__link { color: #224262; }

.ml-1 { margin-left: 4px; }
.mr-2 { margin-right: 6px; }
</style>
