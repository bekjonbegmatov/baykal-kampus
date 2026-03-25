<template>
   <section class="blog_area section-padding">
        <div class="container">
            <div class="row">
                <div class="col-lg-8 mb-5 mb-lg-0">
                    <div class="blog_left_sidebar">

                        <div v-if="filteredNews.length === 0" class="text-center py-5">
                            <p class="text-muted">Новостей не найдено</p>
                        </div>

                        <article class="blog_item" v-for="item in paginatedNews" :key="item.id">
                            <Article :article_data="item" />
                        </article>

                        <nav v-if="totalPages > 1" class="blog-pagination justify-content-center d-flex">
                            <ul class="pagination">
                                <li class="page-item" :class="{ disabled: currentPage === 1 }">
                                    <a href="#" class="page-link" @click.prevent="goToPage(currentPage - 1)" aria-label="Previous">
                                        <i class="ti-angle-left"></i>
                                    </a>
                                </li>
                                <li v-for="p in totalPages" :key="p" class="page-item" :class="{ active: p === currentPage }">
                                    <a href="#" class="page-link" @click.prevent="goToPage(p)">{{ p }}</a>
                                </li>
                                <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                                    <a href="#" class="page-link" @click.prevent="goToPage(currentPage + 1)" aria-label="Next">
                                        <i class="ti-angle-right"></i>
                                    </a>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>

                <div class="col-lg-4">
                    <div class="blog_right_sidebar">

                        <!-- Search -->
                        <aside class="single_sidebar_widget search_widget">
                            <form @submit.prevent="applySearch">
                                <div class="form-group">
                                    <div class="input-group mb-3">
                                        <input type="text" class="form-control" v-model="searchInput"
                                            placeholder="Поиск новостей"
                                            onfocus="this.placeholder = ''"
                                            onblur="this.placeholder = 'Поиск новостей'">
                                        <div class="input-group-append">
                                            <button class="btn" type="submit"><i class="ti-search"></i></button>
                                        </div>
                                    </div>
                                </div>
                                <button class="button rounded-0 primary-bg text-white w-100 btn_1 boxed-btn" type="submit">Найти</button>
                            </form>
                        </aside>

                        <!-- University filter -->
                        <aside class="single_sidebar_widget post_category_widget">
                            <h4 class="widget_title">Университет</h4>
                            <ul class="list cat-list">
                                <li>
                                    <a href="#" class="d-flex align-items-center" :class="{ 'active-filter': !selectedUniv }" @click.prevent="setUniv(null)">
                                        <p>Все университеты</p>
                                        <p>({{ allNews.length }})</p>
                                    </a>
                                </li>
                                <li v-for="univ in universities" :key="univ.key">
                                    <a href="#" class="d-flex align-items-center" :class="{ 'active-filter': selectedUniv === univ.key }" @click.prevent="setUniv(univ.key)">
                                        <img :src="univ.logo" :alt="univ.name" class="univ-filter-logo">
                                        <p>{{ univ.name }}</p>
                                        <p>({{ getUnivCount(univ.key) }})</p>
                                    </a>
                                </li>
                            </ul>
                        </aside>

                        <!-- Tag Clouds -->
                        <aside class="single_sidebar_widget tag_cloud_widget">
                            <h4 class="widget_title">Теги</h4>
                            <ul class="list">
                                <li><a href="#">IT</a></li>
                                <li><a href="#">наука</a></li>
                                <li><a href="#">технологии</a></li>
                                <li><a href="#">студенты</a></li>
                                <li><a href="#">образование</a></li>
                                <li><a href="#">исследования</a></li>
                                <li><a href="#">инновации</a></li>
                            </ul>
                        </aside>

                        <!-- Newsletter -->
                        <aside class="single_sidebar_widget newsletter_widget">
                            <h4 class="widget_title">Рассылка</h4>
                            <form action="#">
                                <div class="form-group">
                                    <input type="email" class="form-control"
                                        onfocus="this.placeholder = ''"
                                        onblur="this.placeholder = 'Введите email'"
                                        placeholder="Введите email" required>
                                </div>
                                <button class="button rounded-0 primary-bg text-white w-100 btn_1 boxed-btn" type="submit">Подписаться</button>
                            </form>
                        </aside>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
import newsData from '@/data/news.json';
import Article from '@components/news/article.vue';

const PER_PAGE = 5;

export default {
    name: 'NewsPage',
    components: { Article },
    data() {
        return {
            allNews: newsData,
            searchInput: '',
            universities: [
                { key: 'bsu',    name: 'БГУ',    logo: '/src/assets/img/univer/bsu.png' },
                { key: 'bgsha',  name: 'БГСХА',  logo: '/src/assets/img/univer/bgsha.webp' },
                { key: 'esstum', name: 'ВСГУТУ', logo: '/src/assets/img/univer/esstum.png' },
            ]
        }
    },
    computed: {
        currentPage() {
            return parseInt(this.$route.query.page) || 1;
        },
        selectedUniv() {
            return this.$route.query.univ || null;
        },
        searchQuery() {
            return this.$route.query.q || '';
        },
        filteredNews() {
            let news = this.allNews;
            if (this.selectedUniv) {
                news = news.filter(n => n.univercity === this.selectedUniv);
            }
            if (this.searchQuery) {
                const q = this.searchQuery.toLowerCase();
                news = news.filter(n =>
                    n.title.toLowerCase().includes(q) ||
                    n.fulltext.toLowerCase().includes(q) ||
                    n.preview.toLowerCase().includes(q)
                );
            }
            return news;
        },
        totalPages() {
            return Math.max(1, Math.ceil(this.filteredNews.length / PER_PAGE));
        },
        paginatedNews() {
            const start = (this.currentPage - 1) * PER_PAGE;
            return this.filteredNews.slice(start, start + PER_PAGE);
        }
    },
    watch: {
        searchQuery(val) {
            this.searchInput = val;
        }
    },
    created() {
        this.searchInput = this.searchQuery;
    },
    methods: {
        goToPage(page) {
            if (page < 1 || page > this.totalPages) return;
            this.$router.push({ query: { ...this.$route.query, page } });
        },
        setUniv(univ) {
            const query = { ...this.$route.query, page: 1 };
            if (univ) query.univ = univ;
            else delete query.univ;
            this.$router.push({ query });
        },
        applySearch() {
            const query = { ...this.$route.query, page: 1 };
            if (this.searchInput.trim()) query.q = this.searchInput.trim();
            else delete query.q;
            this.$router.push({ query });
        },
        getUnivCount(key) {
            return this.allNews.filter(n => n.univercity === key).length;
        }
    }
}
</script>

<style scoped>
.univ-filter-logo {
    height: 22px;
    width: auto;
    margin-right: 8px;
    object-fit: contain;
    flex-shrink: 0;
}
.cat-list li a.active-filter p {
    color: #f8b600;
    font-weight: 600;
}
.cat-list li a.active-filter {
    color: #f8b600;
}
</style>
