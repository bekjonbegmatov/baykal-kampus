<template>
    <MainSlider></MainSlider>
    <MainNews></MainNews>
</template>

<script>

import MainSlider from '@components/sliders/MainSlider.vue';
import MainNews from '@components/news/mainNews.vue';

export default {
    name: 'HomePage',
    components: {
        MainSlider,
        MainNews
    }
}
</script>