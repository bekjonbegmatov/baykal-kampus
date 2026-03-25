<template>
    <Nawbar></Nawbar>
    <RouterView></RouterView>
    <Footer></Footer>

</template>

<script>

import Nawbar from '@components/nawbar/Nawbar.vue';
import Footer from '@components/footer/Footer.vue';

export default {
    name: "MainLayout",
    components: {
        Nawbar,
        Footer
    }
};

</script>