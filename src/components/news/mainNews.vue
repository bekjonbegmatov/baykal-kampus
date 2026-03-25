<template>
    <div class="recent_news_area section__padding">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-lg-8 col-md-10">
                    <div class="section_title text-center mb-70">
                        <h3 class="mb-45">Последние новости</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-md-6" v-for="wnew in news" :key="wnew.id">
                    <NewsCard :badge="wnew.badge" :title="wnew.title" :date="wnew.date" :coments="wnew.coments" :imgurl="wnew.imgurl"></NewsCard>
                </div>
            </div>
        </div>
    </div>
</template>

<script>

import NewsCard from '@components/news/newscard.vue';
import newsData from '@/data/news.json';

export default {
    name: 'MainNews',
    components: {
        NewsCard
    },
    data() {
        return {
            news: newsData
        }
    }
}
</script>