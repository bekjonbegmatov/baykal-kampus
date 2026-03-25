<template>
    <div class="login-page">
        <div class="login-container">
            <LoginForm 
                v-model:login="login"
                v-model:password="password" 
                :form_error="form_error" 
                :is_loading="isLoading"
                @sendData="sendData()"
            />
        </div>
    </div>
</template>

<script>
import LoginForm from '@components/forms/login.vue';
import { nextTick } from 'vue';

export default {
    name: "LoginPage",
    components: { LoginForm },
    data(){
        return {
            login: '',
            password: '',
            form_error: '',
            isLoading: false
        }
    },
    methods: {
        validateEmail(email) {
            return String(email)
                .toLowerCase()
                .match(
                    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
                );
        },
        check_data() {
            if (!this.validateEmail(this.login)) {
                this.form_error = 'Пожалуйста, введите валидный email';
                return false;
            } else if (this.password.length < 8) {
                this.form_error = 'Пароль должен быть не менее 8 символов';
                return false;
            }
            this.form_error = '';
            return true;
        },
        async sendData() {
            if (this.isLoading) return;
            
            if (this.check_data()) {
                this.isLoading = true;
                this.form_error = '';
                
                try {
                    await this.$store.dispatch('login', {
                        login: this.login,
                        password: this.password
                    });

                    await nextTick();

                    if (this.$store.getters.getIsLogin) {
                        this.$router.push('/');
                    } else {
                        this.form_error = 'Ошибка авторизации. Попробуйте снова.';
                    }
                } catch (error) {
                    console.log(this.$store.getters.getIsLogin);
                    if (error.response && error.response.status === 422) {
                        this.form_error = 'Неверный логин или пароль';
                    } else if (error.response && error.response.status === 401) {
                        this.form_error = 'Неверные учетные данные';
                    } else {
                        this.form_error = 'Ошибка соединения. Попробуйте снова.';
                    }
                } finally {
                    this.isLoading = false;
                }
            }
        }
    },
    mounted() {
        console.log(this.$store.getters.getIsLogin);
    }
};
</script>

<style scoped>
.login-page {
    min-height: calc(100vh - 76px); /* Adjust based on header/footer height */
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%);
    padding: 2rem;
}

.login-container {
    width: 100%;
    max-width: 450px;
    animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>