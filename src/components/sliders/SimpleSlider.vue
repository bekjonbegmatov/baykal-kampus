<template>

    <div class="simple_slider">
        <div class="slides" v-for="slide in slides" >
            <img :src="'@img/' + slide.image" :alt="slide.content">
        </div>
    </div>

</template>

<script>

export default {
    name: 'SimpleSlider',
    components: {},
    data() {
        return {
            slides: [
                { id: 1, image: 'banner.png', content: 'lorem ipsum dolor sit amet' },
                { id: 2, image: 'banner2.png', content: 'consectetur adipiscing elit' },
            ],
            currentIndex: 0
        };
    },
}

</script>