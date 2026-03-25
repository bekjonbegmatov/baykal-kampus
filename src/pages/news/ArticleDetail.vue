<template>
    <section class="blog_area section-padding">
        <div class="container">

            <!-- Article found -->
            <div class="row" v-if="article">
                <div class="col-lg-8 mb-5 mb-lg-0">
                    <div class="blog_details_area">

                        <!-- Hero image -->
                        <div class="hero-img-wrap position-relative mb-4">
                            <img class="img-fluid w-100" :src="article.imgurl" :alt="article.title" style="max-height:440px;object-fit:cover;border-radius:6px;">
                            <div class="article-date-badge">
                                <span class="day">{{ dayPart }}</span>
                                <span class="month">{{ monthPart }}</span>
                            </div>
                        </div>

                        <!-- University + meta row -->
                        <div class="article-meta d-flex flex-wrap align-items-center mb-3">
                            <div class="univer-chip mr-3 mb-2">
                                <img :src="getUniverLogo(article.univercity)" :alt="article.badge" class="univer-chip-img">
                                <span>{{ article.badge }}</span>
                            </div>
                            <span class="meta-item mr-3 mb-2">
                                <i class="fa fa-calendar-o"></i> {{ article.date }}
                            </span>
                            <span class="meta-item mb-2">
                                <i class="fa fa-comments-o"></i> {{ article.coments }}
                            </span>
                        </div>

                        <!-- Title -->
                        <h2 class="article-title mb-4">{{ article.title }}</h2>

                        <!-- Body text -->
                        <div class="article-body">
                            <p>{{ article.fulltext }}</p>
                        </div>

                        <!-- Navigation -->
                        <div class="article-nav d-flex justify-content-between align-items-center mt-5 pt-3">
                            <router-link to="/news" class="primary circle">
                                <i class="fa fa-arrow-left"></i> Все новости
                            </router-link>
                            <div class="d-flex">
                                <router-link v-if="prevArticle" :to="`/news/${prevArticle.id}`" class="genric-btn default-border circle mr-2">
                                    <i class="fa fa-chevron-left"></i> Пред.
                                </router-link>
                                <router-link v-if="nextArticle" :to="`/news/${nextArticle.id}`" class="genric-btn default-border circle">
                                    След. <i class="fa fa-chevron-right"></i>
                                </router-link>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Sidebar -->
                <div class="col-lg-4">
                    <div class="blog_right_sidebar">

                        <!-- University info card -->
                        <aside class="single_sidebar_widget">
                            <h4 class="widget_title">Об университете</h4>
                            <div class="univer-card">
                                <img :src="getUniverLogo(article.univercity)" :alt="article.badge" class="univer-card-logo">
                                <h5 class="mt-2 mb-1">{{ article.badge }}</h5>
                                <p class="univer-card-desc">{{ getUnivFullName(article.univercity) }}</p>
                            </div>
                        </aside>

                        <!-- Related news -->
                        <aside class="single_sidebar_widget popular_post_widget" v-if="relatedNews.length">
                            <h3 class="widget_title">Ещё от {{ article.badge }}</h3>
                            <div class="media post_item" v-for="rel in relatedNews" :key="rel.id">
                                <img :src="rel.imgurl" :alt="rel.title" class="related-thumb">
                                <div class="media-body">
                                    <router-link :to="`/news/${rel.id}`">
                                        <h3 class="related-title">{{ rel.title }}</h3>
                                    </router-link>
                                    <p class="related-date">{{ rel.date }}</p>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>

            <!-- Not found -->
            <div v-else class="row">
                <div class="col-12 text-center py-5">
                    <h3>Новость не найдена</h3>
                    <router-link to="/news" class="genric-btn primary circle mt-3">Назад к новостям</router-link>
                </div>
            </div>

        </div>
    </section>
</template>

<script>
import newsData from '@/data/news.json';

export default {
    name: 'ArticleDetail',
    data() {
        return { newsList: newsData }
    },
    computed: {
        article() {
            return this.newsList.find(n => n.id === parseInt(this.$route.params.id)) || null;
        },
        dayPart() {
            return this.article ? new Date(this.article.date).getDate() : '';
        },
        monthPart() {
            return this.article ? new Date(this.article.date).toLocaleString('ru', { month: 'short' }) : '';
        },
        currentIndex() {
            return this.newsList.findIndex(n => n.id === this.article?.id);
        },
        prevArticle() {
            return this.currentIndex > 0 ? this.newsList[this.currentIndex - 1] : null;
        },
        nextArticle() {
            return this.currentIndex < this.newsList.length - 1 ? this.newsList[this.currentIndex + 1] : null;
        },
        relatedNews() {
            if (!this.article) return [];
            return this.newsList
                .filter(n => n.univercity === this.article.univercity && n.id !== this.article.id)
                .slice(0, 3);
        }
    },
    watch: {
        article: {
            immediate: true,
            handler(val) {
                document.title = val ? `${val.title} | Кампус Байкал` : 'Новость не найдена | Кампус Байкал';
            }
        }
    },
    methods: {
        getUniverLogo(univercity) {
            const logos = {
                'bsu':    '/src/assets/img/univer/bsu.png',
                'bgsha':  '/src/assets/img/univer/bgsha.webp',
                'esstum': '/src/assets/img/univer/esstum.png'
            };
            return logos[univercity] || '';
        },
        getUnivFullName(univercity) {
            const names = {
                'bsu':    'Бурятский государственный университет',
                'bgsha':  'Бурятская государственная сельскохозяйственная академия',
                'esstum': 'Восточно Cибирский Государственный Университет Технологии и Управления'
            };
            return names[univercity] || '';
        }
    }
}
</script>

<style scoped>
/* Date badge on hero image */
.article-date-badge {
    position: absolute;
    bottom: 16px;
    right: 16px;
    background: #f8b600;
    color: #fff;
    text-align: center;
    padding: 8px 16px;
    border-radius: 6px;
    line-height: 1.1;
}
.article-date-badge .day   { font-size: 28px; font-weight: 700; display: block; }
.article-date-badge .month { font-size: 13px; text-transform: uppercase; display: block; }

/* University chip in meta row */
.univer-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #f5f5f5;
    border-radius: 20px;
    padding: 4px 12px 4px 6px;
}
.univer-chip-img {
    height: 24px;
    width: auto;
    object-fit: contain;
}
.univer-chip span {
    font-size: 13px;
    font-weight: 700;
    color: #333;
}

.meta-item {
    font-size: 13px;
    color: #777;
}
.meta-item i { margin-right: 4px; }

/* Article title and body */
.article-title {
    font-size: 24px;
    line-height: 1.45;
    font-weight: 700;
    color: #1a1a1a;
}
.article-body p {
    font-size: 16px;
    line-height: 1.9;
    color: #444;
}

/* Navigation */
.article-nav {
    border-top: 1px solid #eee;
}
.mr-2 { margin-right: 8px; }

/* Sidebar: university card */
.univer-card {
    text-align: center;
    padding: 16px 0 8px;
}
.univer-card-logo {
    height: 60px;
    width: auto;
    object-fit: contain;
    display: block;
    margin: 0 auto 10px;
}
.univer-card h5 {
    font-size: 16px;
    font-weight: 700;
    color: #222;
}
.univer-card-desc {
    font-size: 13px;
    color: #777;
    line-height: 1.5;
}

/* Related news */
.related-thumb {
    width: 72px;
    height: 52px;
    object-fit: cover;
    border-radius: 4px;
    flex-shrink: 0;
}
.related-title {
    font-size: 13px;
    line-height: 1.4;
    margin-bottom: 4px;
}
.related-date {
    font-size: 12px;
    color: #888;
}
</style>
