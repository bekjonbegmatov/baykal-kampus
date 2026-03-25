<template>
    <div class="blog_item_img">
        <img class="card-img rounded-0" :src="article_data.imgurl" :alt="article_data.title">
        <a href="#" class="blog_item_date">
            <h3>{{ dayPart }}</h3>
            <p>{{ monthPart }}</p>
        </a>
        <div class="univer-badge">
            <img :src="getUniverLogo(article_data.univercity)" :alt="article_data.badge">
            <span>{{ article_data.badge }}</span>
        </div>
    </div>

    <div class="blog_details">
        <router-link class="d-inline-block" :to="`/news/${article_data.id}`">
            <h2>{{ article_data.title }}</h2>
        </router-link>
        <p>{{ article_data.preview }}</p>

        <ul class="blog-info-link">
            <li><a href="#"><i class="fa fa-user"></i> {{ article_data.badge }}</a></li>
            <li><a href="#"><i class="fa fa-comments"></i> {{ article_data.coments }}</a></li>
        </ul>
    </div>
</template>

<script>
export default {
    name: 'Article',
    props: {
        article_data: {
            type: Object,
            required: true
        }
    },
    computed: {
        dayPart() {
            return new Date(this.article_data.date).getDate();
        },
        monthPart() {
            return new Date(this.article_data.date).toLocaleString('ru', { month: 'short' });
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
        }
    }
}
</script>

<style scoped>
.univer-badge {
    position: absolute;
    top: 10px;
    left: 10px;
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(255, 255, 255, 0.93);
    padding: 4px 10px 4px 6px;
    border-radius: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}
.univer-badge img {
    height: 22px;
    width: auto;
    object-fit: contain;
}
.univer-badge span {
    font-size: 12px;
    font-weight: 700;
    color: #333;
    white-space: nowrap;
}
</style>
