


const ADMIN_CONFIG = {
    id: 'admin2024',
    password: 'AutoTecomán123',
    sessionDuration: 3600000 // 1 hora en milisegundos
};


const STORAGE_CONFIG = {
    dataKey: 'automovilesTecomanData',
    sessionKey: 'isAdminLoggedIn',
    timeKey: 'adminLoginTime'
};


const EMAIL_CONFIG = {
    recipient: 'juandiegopersonal2007@gmail.com',
    subject: 'Nueva cita desde el sitio web'
};


const API_CONFIG = {
    // IMPORTANTE PARA NETLIFY:
    // Si subes este sitio a Netlify, el frontend (lo que ves) estará allí.
    // Pero el backend (server.js) NO funcionará en Netlify automáticamente.
    // Tienes 2 opciones:
    // 1. Subir el backend a un servicio como Render.com o Railway.app
    //    y poner aquí su URL (ej: 'https://mi-backend.onrender.com')
    // 2. Si solo quieres mostrar el sitio sin panel de admin funcional,
    //    deja esto vacío. El sitio mostrará autos de ejemplo y usará mailto.
    baseUrl: ''
};

function apiUrl(path) {
    if (!path.startsWith('/')) {
        path = '/' + path;
    }
    const base = API_CONFIG && API_CONFIG.baseUrl ? API_CONFIG.baseUrl : '';
    return base + path;
}


const ANIMATION_CONFIG = {
    scrollOffset: 100, // Píxeles antes de activar animaciones al hacer scroll
    fadeInDuration: 1000 // Duración de animaciones fade-in en ms
};


const MESSAGES = {
    loginSuccess: '¡Login exitoso! Redirigiendo...',
    loginError: 'ID o contraseña incorrectos. Por favor, intenta de nuevo.',
    saveSuccess: 'Cambios guardados correctamente. Los datos se mantendrán incluso después de recargar la página.',
    formSuccess: 'Tu solicitud de ayuda se ha enviado correctamente. Se abrirá tu cliente de correo para enviar el mensaje.',
    formError: 'Por favor, completa todos los campos correctamente.',
    sessionExpired: 'Tu sesión ha expirado. Por favor, inicia sesión nuevamente.'
};


const VALIDATION_RULES = {
    name: {
        minLength: 3,
        maxLength: 100,
        pattern: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
        errorMessages: {
            required: 'El nombre es requerido',
            minLength: 'El nombre debe tener al menos 3 caracteres',
            maxLength: 'El nombre no puede exceder 100 caracteres',
            pattern: 'El nombre solo puede contener letras y espacios'
        }
    },
    email: {
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        errorMessages: {
            required: 'El correo electrónico es requerido',
            pattern: 'Por favor, ingresa un correo electrónico válido'
        }
    },
    phone: {
        pattern: /^[\d\s\-\+\(\)]+$/,
        minLength: 10,
        errorMessages: {
            required: 'El número de teléfono es requerido',
            pattern: 'Por favor, ingresa un número de teléfono válido',
            minLength: 'El teléfono debe tener al menos 10 dígitos'
        }
    },
    appointmentDate: {
        errorMessages: {
            required: 'La fecha de la cita es requerida'
        }
    },
    appointmentTime: {
        errorMessages: {
            required: 'La hora de la cita es requerida'
        }
    },
    message: {
        minLength: 10,
        maxLength: 1000,
        errorMessages: {
            required: 'El mensaje es requerido',
            minLength: 'El mensaje debe tener al menos 10 caracteres',
            maxLength: 'El mensaje no puede exceder 1000 caracteres'
        }
    }
};


const Utils = {
    /**
     * Sanitiza una cadena de texto para prevenir XSS
     * @param {string} str - Cadena a sanitizar
     * @returns {string} Cadena sanitizada
     */
    sanitizeHTML(str) {
        const temp = document.createElement('div');
        temp.textContent = str;
        return temp.innerHTML;
    },

    /**
     * Formatea una fecha a un formato legible
     * @param {Date} date - Fecha a formatear
     * @returns {string} Fecha formateada
     */
    formatDate(date) {
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return date.toLocaleDateString('es-MX', options);
    },

    /**
     * Debounce para optimizar eventos
     * @param {Function} func - Función a ejecutar
     * @param {number} wait - Tiempo de espera en ms
     * @returns {Function} Función con debounce
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    /**
     * Genera un ID único
     * @returns {string} ID único
     */
    generateId() {
        return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    },

    /**
     * Verifica si el LocalStorage está disponible
     * @returns {boolean} True si está disponible
     */
    isLocalStorageAvailable() {
        try {
            const test = '__localStorage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            return false;
        }
    },

    /**
     * Scroll suave a un elemento
     * @param {string} selector - Selector del elemento
     */
    smoothScrollTo(selector) {
        const element = document.querySelector(selector);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
};

// Exportar para uso global (en caso de usar módulos en el futuro)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ADMIN_CONFIG,
        STORAGE_CONFIG,
        EMAIL_CONFIG,
        ANIMATION_CONFIG,
        MESSAGES,
        VALIDATION_RULES,
        Utils,
        API_CONFIG
    };
}
