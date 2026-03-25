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
                <div class="col-md-4" v-for="wnew in latestNews" :key="wnew.id">
                    <div class="single__news" @click="goToArticle(wnew.id)" style="cursor: pointer;">
                        <div class="thumb">
                            <RouterLink :to="'/news' + wnew.id">
                                <img :src="wnew.imgurl" :alt="wnew.title">
                            </RouterLink>


                            <span class="badge">{{ wnew.badge }}</span>
                            <div class="univer-logo">
                                <img :src="getLogo(wnew.univercity)" :alt="wnew.badge">
                            </div>
                        </div>
                        <div class="news_info">
                            <RouterLink :to="'/news' + wnew.id">
                                <h4>{{ wnew.title }}</h4>
                            </RouterLink>
                            <p class="">
                                <i class="flaticon-calendar-1"></i> {{ wnew.date }}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import newsData from '@/data/news.json';

export default {
    name: 'MainNews',
    components: {},
    computed: {
        latestNews() {
            // Get one latest news from each university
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
    data() {
        return {
            newsData: newsData
        }
    },
    methods: {
        goToArticle(id) {
            this.$router.push(`/news/${id}`);
        },
        getLogo(univercity) {
            const logos = {
                'bsu': '/src/assets/img/univer/bsu.png',
                'bgsha': '/src/assets/img/univer/bgsha.webp',
                'esstum': '/src/assets/img/univer/esstum.png'
            };
            return logos[univercity] || '';
        }
    }
}
</script>

<style scoped>
.univer-logo {
    position: absolute;
    bottom: 10px;
    right: 10px;
    background: #fff;
    padding: 4px;
    border-radius: 4px;
}
.univer-logo img {
    height: 32px;
    width: auto;
}
.news_info {
    padding: 15px;
}
.news_info h4 {
    font-size: 16px;
    margin-bottom: 10px;
    line-height: 1.4;
    display: -webkit-box;
    /* -webkit-line-clamp: 2; */
    -webkit-box-orient: vertical;
    overflow: hidden;
}
.news_info p {
    font-size: 13px;
    color: #666;
}
.news_info span {
    margin-right: 15px;
}
</style>
