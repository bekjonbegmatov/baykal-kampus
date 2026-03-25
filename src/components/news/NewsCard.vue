<template>

    <div class="single__news">
        <div class="thumb">
            <a href="single-blog.html">
                <img :src="imgurl" alt="">
            </a>
            <span class="badge">{{ badge }}</span>
        </div>
        <div class="news_info">
            <a href="single-blog.html">
                <h4>{{ title }}</h4>
            </a>
            <p class="d-flex align-items-center"> <span><i class="flaticon-calendar-1"></i> {{ date }}</span> 
            
            <span> <i class="flaticon-comment"></i> {{ coments }}</span>
            </p>
        </div>
    </div>

</template>

<script>
    export default {
        name: 'NewsCard',
        components: {},
        props: {
            badge: {
                type: String,
                required: true
            },
            title: {
                type: String,
                required: true
            },
            date: {
                type: String,
                required: true
            },
            coments: {
                type: String,
                required: true
            },
            imgurl: {
                type: String,
                required: true
            }
        }
    }

</script>