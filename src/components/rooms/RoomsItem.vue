<template>

    <div class="single__program">
        <div class="program_thumb">
            <img src="@assets/img/program/1.png" alt="">
        </div>
        <div class="program__content">
            <span></span>
            <h4>{{ room_data.title }}</h4>
            <p>{{ room_data.description.substring(0, 150) + '...' }}</p>
            <RouterLink :to="'/rooms/' + room_data.id" class="boxed-btn5">Подробнее</RouterLink>
        </div>
    </div>

</template>

<script>

export default {
    name: 'RoomsItem',
    components: {},
    props: {
        room_data: {
            type: Object,
            required: true
        }
    }
}

</script>