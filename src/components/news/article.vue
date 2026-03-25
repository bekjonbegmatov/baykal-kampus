<template>
    <div class="blog_item_img">
        <img class="card-img rounded-0" :src="article_data.imgurl" :alt="article_data.title">
        <a href="#" class="blog_item_date">
            <h3>{{ article_data.date }}</h3>
        </a>
        <!-- <img :src="get_univer_logo()" :alt="article_data.univercity"> -->
    </div>

    <div class="blog_details">
        <a class="d-inline-block" href="single-blog.html">
            <h2>{{ article_data.title }}</h2>
        </a>
        <p>{{ article_data.fulltext.substring(0, 150) + '...' }}</p>
        
        <ul class="blog-info-link">
            <li><a href="#"><i class="fa fa-comments"></i>{{ article_data.comments }}</a></li>
        </ul>
    </div>
</template>

<script>

export default {
    name: 'Article',
    components: {},
    data() {
        return {
            get_univer_logo(){
                switch(this.article_data.univercity){
                    case 'bsu':
                        return '@img/univer/bsu.png';
                    case 'bgsha':
                        return '@img/univer/bgsha.webp';
                    case 'esstum':
                        return '@img/univer/esstum.png';
                    default:
                        return '';
                }
            }
        }
    },
    props: {
        article_data: {
            type: Object,
            required: true
        }
    }
}
</script>