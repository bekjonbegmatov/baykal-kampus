<template>
    <div class="login-card">
        <form class="form-signin" @submit.prevent="$emit('sendData')">
            <div class="text-center mb-4">
                <a href="/" class="d-inline-block logo-link">
                    <img class="logo-img" src="@assets/img/baykal-logo.png" alt="BSU Logo"  />
                </a>
                <h1 class="h3 mb-1 font-weight-bold text-dark">Вход в систему</h1>
                <p class="text-muted">Пожалуйста, войдите в личный кабинет</p>
            </div>

            <div v-if="form_error" class="alert alert-danger d-flex align-items-center mb-4">
                <i class="fas fa-exclamation-circle me-2"></i>
                <span>{{ form_error }}</span>
            </div>

            <div class="form-group mb-3">
                <label for="inputEmail" class="form-label">Email адрес</label>
                <div class="input-group">
                    <span class="input-group-text"><i class="fas fa-envelope"></i></span>
                    <input 
                        type="email" 
                        id="inputEmail" 
                        class="form-control" 
                        placeholder="name@example.com" 
                        :value="login"
                        :disabled="is_loading"
                        @input="$event => { $emit('update:login', $event.target.value) }" 
                    />
                </div>
            </div>

            <div class="form-group mb-4">
                <label for="inputPassword" class="form-label">Пароль</label>
                <div class="input-group">
                    <span class="input-group-text"><i class="fas fa-lock"></i></span>
                    <input 
                        type="password" 
                        id="inputPassword" 
                        class="form-control" 
                        placeholder="Введите пароль" 
                        required
                        :value="password" 
                        :disabled="is_loading"
                        @input="$event => { $emit('update:password', $event.target.value) }" 
                    />
                </div>
            </div>

            <div class="d-flex justify-content-between align-items-center mb-4">
                <div class="form-check">
                    <input class="form-check-input" type="checkbox" value="remember-me" id="rememberMe">
                    <label class="form-check-label text-muted" for="rememberMe">
                        Запомнить меня
                    </label>
                </div>
            </div>

            <button 
                class="btn btn-lg btn-primary btn-block w-100 btn-login" 
                type="submit"
                :disabled="is_loading"
            >
                <span v-if="is_loading">
                    <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Вход...
                </span>
                <span v-else>Войти</span>
            </button>

            <p class="mt-5 mb-0 text-center text-muted copyright">© {{ new Date().getFullYear() }} Baykal Kampus</p>
        </form>
    </div>
</template>

<script>

export default {
    name: 'LoginForm',
    props: {
        login: String,
        password: String,
        form_error: String,
        is_loading: {
            type: Boolean,
            default: false
        }
    },
    emits: [
        'update:login',
        'update:password',
        'sendData'
    ],
}

</script>


<style scoped>
.login-card {
    background: white;
    padding: 2.5rem;
    border-radius: 20px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
}

.logo-img {
    transition: transform 0.3s ease;
}

.logo-link:hover .logo-img {
    transform: scale(1.05);
}

.form-label {
    font-size: 0.9rem;
    font-weight: 500;
    color: #4a5568;
    margin-bottom: 0.5rem;
}

.input-group-text {
    background-color: #f8f9fa;
    border-right: none;
    color: #6c757d;
    border-color: #e2e8f0;
}

.form-control {
    border-left: none;
    padding: 0.75rem 1rem;
    border-color: #e2e8f0;
    font-size: 1rem;
    box-shadow: none;
    transition: all 0.2s ease;
}

.form-control:focus {
    border-color: #2d4a5e;
    box-shadow: 0 0 0 3px rgba(45, 74, 94, 0.1);
}

.input-group:focus-within .input-group-text {
    border-color: #2d4a5e;
    color: #2d4a5e;
}

.btn-login {
    background: linear-gradient(135deg, #527ba3 0%, #27537f 100%);
    border: none;
    padding: 0.8rem;
    font-weight: 600;
    font-size: 1rem;
    border-radius: 10px;
    transition: all 0.3s ease;
}

.btn-login:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(26, 42, 58, 0.3);
}

.btn-login:disabled {
    background: #a0aec0;
    cursor: not-allowed;
}

.forgot-password-link,
.register-link {
    color: #2d4a5e;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: color 0.2s;
}

.forgot-password-link:hover,
.register-link:hover {
    color: #1a2a3a;
    text-decoration: underline;
}

.form-check-input:checked {
    background-color: #1a2a3a;
    border-color: #1a2a3a;
}

.alert {
    font-size: 0.9rem;
    border-radius: 10px;
}

.copyright {
    font-size: 0.8rem;
    opacity: 0.7;
}
</style>