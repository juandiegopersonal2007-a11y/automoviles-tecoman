


const AppState = {
    menuOpen: false,
    currentYear: new Date().getFullYear(),
    cars: [],
    filteredCars: [],
    compareList: []
};


const DOMElements = {
    menuToggle: document.getElementById('menuToggle'),
    menuOverlay: document.getElementById('menuOverlay'),
    closeMenu: document.getElementById('closeMenu'),
    helpForm: document.getElementById('helpForm'),
    currentYearSpan: document.getElementById('currentYear'),
    carsGrid: document.getElementById('carsGrid'),
    searchCars: document.getElementById('searchCars'),
    filterFuel: document.getElementById('filterFuel'),
    filterTransmission: document.getElementById('filterTransmission'),
    filterCategory: document.getElementById('filterCategory'),
    comparePanel: document.getElementById('comparePanel'),
    compareContent: document.getElementById('compareContent'),
    compareHint: document.getElementById('compareHint'),
    chatWidget: document.getElementById('chatWidget'),
    chatToggle: document.getElementById('chatToggle'),
    chatWindow: document.getElementById('chatWindow'),
    chatClose: document.getElementById('chatClose'),
    chatMessages: document.getElementById('chatMessages'),
    chatForm: document.getElementById('chatForm'),
    chatInput: document.getElementById('chatInput')
};

/**
 * Inicialización de la aplicación
 */
function initApp() {
    setCurrentYear();
    setupMobileMenu();
    setupSmoothScrolling();
    setupHelpForm();
    loadCars();
    setupCarsFilters();
    setupCompare();
    setupChat();
    loadSavedData();
}

/**
 * Establece el año actual en el footer
 */
function setCurrentYear() {
    if (DOMElements.currentYearSpan) {
        DOMElements.currentYearSpan.textContent = AppState.currentYear;
    }
}

/**
 * Configura el menú móvil
 */
function setupMobileMenu() {
    if (!DOMElements.menuToggle || !DOMElements.menuOverlay || !DOMElements.closeMenu) {
        return;
    }

    // Abrir menú
    DOMElements.menuToggle.addEventListener('click', openMenu);

    // Cerrar menú
    DOMElements.closeMenu.addEventListener('click', closeMenu);


    const menuLinks = DOMElements.menuOverlay.querySelectorAll('a');
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {

            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                closeMenu();
                // Scroll suave al elemento
                setTimeout(() => {
                    Utils.smoothScrollTo(href);
                }, 300);
            } else {
                closeMenu();
            }
        });
    });


    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && AppState.menuOpen) {
            closeMenu();
        }
    });
}

/**
 * Abre el menú móvil
 */
function openMenu() {
    DOMElements.menuOverlay.classList.add('active');
    AppState.menuOpen = true;
    document.body.style.overflow = 'hidden';
}

/**
 * Cierra el menú móvil
 */
function closeMenu() {
    DOMElements.menuOverlay.classList.remove('active');
    AppState.menuOpen = false;
    document.body.style.overflow = 'auto';
}

/**
 * Configura navegación suave para todos los enlaces ancla
 */
function setupSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');


            if (href === '#') {
                return;
            }

            e.preventDefault();
            Utils.smoothScrollTo(href);
        });
    });
}

/**
 * Configura el formulario de ayuda
 */
function setupHelpForm() {
    if (!DOMElements.helpForm) {
        return;
    }


    const inputs = DOMElements.helpForm.querySelectorAll('.form-control');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => clearFieldError(input));
    });


    DOMElements.helpForm.addEventListener('submit', handleFormSubmit);
}

function getDefaultCars() {
    return [
        {
            id: 'car1',
            title: 'Toyota Corolla 2020',
            price: 320000,
            priceLabel: '$320,000 MXN',
            description:
                'Automático, 45,000 km, excelente estado, aire acondicionado, cámara de reversa, Bluetooth.',
            fuel: 'Híbrido',
            transmission: 'Automático',
            mileage: 45000,
            category: 'Sedán',
            images: [
                'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80',
                'https://images.unsplash.com/photo-1570129476760-b0a4b1a74460?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80'
            ]
        },
        {
            id: 'car2',
            title: 'Nissan Sentra 2019',
            price: 280000,
            priceLabel: '$280,000 MXN',
            description:
                'Estándar, 60,000 km, único dueño, sistema de audio premium, bolsas de aire, alerta de colisión.',
            fuel: 'Gasolina',
            transmission: 'Estándar',
            mileage: 60000,
            category: 'Sedán',
            images: [
                'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80',
                'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1545235617-9465c4b8baad?auto=format&fit=crop&w=1200&q=80'
            ]
        },
        {
            id: 'car3',
            title: 'Honda CR-V 2021',
            price: 450000,
            priceLabel: '$450,000 MXN',
            description:
                'Automático, 30,000 km, asientos de piel, control de crucero, sensores de estacionamiento, pantalla táctil.',
            fuel: 'Gasolina',
            transmission: 'Automático',
            mileage: 30000,
            category: 'SUV',
            images: [
                'https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1125&q=80',
                'https://images.unsplash.com/photo-1549921296-3c1982ee9b6a?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1200&q=80'
            ]
        }
    ];
}

function loadCars() {
    if (!DOMElements.carsGrid) {
        return;
    }
    fetch(apiUrl('/api/cars'))
        .then(response => {
            if (!response.ok) {
                throw new Error();
            }
            return response.json();
        })
        .then(data => {
            if (!Array.isArray(data) || data.length === 0) {
                throw new Error();
            }
            AppState.cars = data;
            AppState.filteredCars = data.slice();
            renderCars();
        })
        .catch(() => {
            const defaults = getDefaultCars();
            AppState.cars = defaults;
            AppState.filteredCars = defaults.slice();
            renderCars();
        });
}

function renderCars() {
    if (!DOMElements.carsGrid) {
        return;
    }
    DOMElements.carsGrid.innerHTML = '';
    AppState.filteredCars.forEach(car => {
        const card = document.createElement('article');
        card.className = 'car-card';
        card.dataset.carId = car.id;
        const mainImage = Array.isArray(car.images) && car.images.length > 0 ? car.images[0] : '';
        const images = Array.isArray(car.images) ? car.images : [];
        card.innerHTML = [
            '<div class="car-image">',
            mainImage
                ? `<img src="${mainImage}" alt="${Utils.sanitizeHTML(
                    car.title
                )}" class="editable-img" loading="lazy" data-id="${car.id}-image">`
                : '',
            images.length > 1
                ? '<div class="car-thumbnails">' +
                images
                    .map(
                        (url, index) =>
                            `<button type="button" class="thumb-btn" data-car-id="${car.id}" data-image-index="${index}"><img src="${url}" alt="Imagen ${index +
                            1} de ${Utils.sanitizeHTML(car.title)}" loading="lazy"></button>`
                    )
                    .join('') +
                '</div>'
                : '',
            '</div>',
            '<div class="car-info">',
            `<h3 class="editable" data-type="text" data-id="${car.id}-title">${Utils.sanitizeHTML(
                car.title
            )}</h3>`,
            `<div class="car-price editable" data-type="text" data-id="${car.id}-price">${car.priceLabel ||
            ''}</div>`,
            `<p class="editable" data-type="text" data-id="${car.id}-description">${Utils.sanitizeHTML(
                car.description || ''
            )}</p>`,
            '<div class="car-features">',
            car.fuel
                ? `<span data-fuel="${Utils.sanitizeHTML(
                    car.fuel
                )}"><i class="fas fa-gas-pump" aria-hidden="true"></i> ${Utils.sanitizeHTML(car.fuel)}</span>`
                : '',
            car.transmission
                ? `<span data-transmission="${Utils.sanitizeHTML(
                    car.transmission
                )}"><i class="fas fa-cogs" aria-hidden="true"></i> ${Utils.sanitizeHTML(
                    car.transmission
                )}</span>`
                : '',
            Number.isFinite(car.mileage)
                ? `<span><i class="fas fa-road" aria-hidden="true"></i> ${car.mileage.toLocaleString(
                    'es-MX'
                )} km</span>`
                : '',
            '</div>',
            '<div class="car-actions">',
            `<label><input type="checkbox" class="compare-checkbox" data-car-id="${car.id}"> Comparar</label>`,
            '</div>',
            '</div>'
        ].join('');
        DOMElements.carsGrid.appendChild(card);
    });
    updateCompareCheckboxes();
}

function setupCarsFilters() {
    if (!DOMElements.searchCars || !DOMElements.filterFuel || !DOMElements.filterTransmission || !DOMElements.filterCategory) {
        return;
    }
    const applyFilters = Utils.debounce(() => {
        const search = DOMElements.searchCars.value.trim().toLowerCase();
        const fuel = DOMElements.filterFuel.value;
        const transmission = DOMElements.filterTransmission.value;
        const category = DOMElements.filterCategory.value;
        AppState.filteredCars = AppState.cars.filter(car => {
            const matchesSearch =
                !search ||
                (car.title && car.title.toLowerCase().includes(search)) ||
                (car.description && car.description.toLowerCase().includes(search));
            const matchesFuel = !fuel || car.fuel === fuel;
            const matchesTransmission = !transmission || car.transmission === transmission;
            const matchesCategory = !category || car.category === category;
            return matchesSearch && matchesFuel && matchesTransmission && matchesCategory;
        });
        renderCars();
    }, 300);
    DOMElements.searchCars.addEventListener('input', applyFilters);
    DOMElements.filterFuel.addEventListener('change', applyFilters);
    DOMElements.filterTransmission.addEventListener('change', applyFilters);
    DOMElements.filterCategory.addEventListener('change', applyFilters);
}

function setupCompare() {
    if (!DOMElements.carsGrid || !DOMElements.comparePanel) {
        return;
    }
    DOMElements.carsGrid.addEventListener('change', event => {
        const target = event.target;
        if (target.classList.contains('compare-checkbox')) {
            const carId = target.getAttribute('data-car-id');
            if (!carId) {
                return;
            }
            if (target.checked) {
                if (!AppState.compareList.includes(carId)) {
                    if (AppState.compareList.length >= 3) {
                        target.checked = false;
                        return;
                    }
                    AppState.compareList.push(carId);
                }
            } else {
                AppState.compareList = AppState.compareList.filter(id => id !== carId);
            }
            renderComparePanel();
        }
    });
    DOMElements.carsGrid.addEventListener('click', event => {
        const button = event.target.closest('.thumb-btn');
        if (button) {
            const carId = button.getAttribute('data-car-id');
            const index = parseInt(button.getAttribute('data-image-index'), 10);
            const car = AppState.cars.find(c => c.id === carId);
            if (!car || !Array.isArray(car.images) || !car.images[index]) {
                return;
            }
            const card = DOMElements.carsGrid.querySelector(`.car-card[data-car-id="${carId}"]`);
            if (!card) {
                return;
            }
            const mainImg = card.querySelector('.car-image img');
            if (mainImg) {
                mainImg.src = car.images[index];
            }
        }
    });
    renderComparePanel();
}

function renderComparePanel() {
    if (!DOMElements.comparePanel || !DOMElements.compareContent || !DOMElements.compareHint) {
        return;
    }
    if (AppState.compareList.length === 0) {
        DOMElements.comparePanel.classList.remove('active');
        DOMElements.compareContent.innerHTML = '';
        DOMElements.compareHint.textContent = 'Selecciona hasta 3 vehículos para comparar.';
        return;
    }
    const selectedCars = AppState.compareList
        .map(id => AppState.cars.find(car => car.id === id))
        .filter(Boolean);
    if (selectedCars.length === 0) {
        DOMElements.comparePanel.classList.remove('active');
        DOMElements.compareContent.innerHTML = '';
        DOMElements.compareHint.textContent = 'Selecciona hasta 3 vehículos para comparar.';
        return;
    }
    DOMElements.comparePanel.classList.add('active');
    DOMElements.compareHint.textContent = '';
    const rows = [
        {
            label: 'Modelo',
            values: selectedCars.map(car => car.title || '')
        },
        {
            label: 'Precio',
            values: selectedCars.map(car => car.priceLabel || '')
        },
        {
            label: 'Kilometraje',
            values: selectedCars.map(car =>
                Number.isFinite(car.mileage) ? `${car.mileage.toLocaleString('es-MX')} km` : ''
            )
        },
        {
            label: 'Combustible',
            values: selectedCars.map(car => car.fuel || '')
        },
        {
            label: 'Transmisión',
            values: selectedCars.map(car => car.transmission || '')
        }
    ];
    const tableHtml = [
        '<table class="compare-table">',
        '<thead><tr><th>Característica</th>',
        selectedCars.map(car => `<th>${Utils.sanitizeHTML(car.title || '')}</th>`).join(''),
        '</tr></thead>',
        '<tbody>',
        rows
            .map(
                row =>
                    `<tr><td>${row.label}</td>${row.values
                        .map(value => `<td>${Utils.sanitizeHTML(value)}</td>`)
                        .join('')}</tr>`
            )
            .join(''),
        '</tbody>',
        '</table>'
    ].join('');
    DOMElements.compareContent.innerHTML = tableHtml;
}

function updateCompareCheckboxes() {
    if (!DOMElements.carsGrid) {
        return;
    }
    const checkboxes = DOMElements.carsGrid.querySelectorAll('.compare-checkbox');
    checkboxes.forEach(checkbox => {
        const carId = checkbox.getAttribute('data-car-id');
        checkbox.checked = AppState.compareList.includes(carId);
    });
}

/**
 * Valida un campo individual
 * @param {HTMLElement} field - Campo a validar
 * @returns {boolean} True si es válido
 */
function validateField(field) {
    const fieldName = field.name;
    const value = field.value.trim();
    const rules = VALIDATION_RULES[fieldName];

    if (!rules) return true;


    if (!value) {
        showFieldError(field, rules.errorMessages.required);
        return false;
    }


    if (rules.minLength && value.length < rules.minLength) {
        showFieldError(field, rules.errorMessages.minLength);
        return false;
    }


    if (rules.maxLength && value.length > rules.maxLength) {
        showFieldError(field, rules.errorMessages.maxLength);
        return false;
    }


    if (rules.pattern && !rules.pattern.test(value)) {
        showFieldError(field, rules.errorMessages.pattern);
        return false;
    }

    clearFieldError(field);
    return true;
}

/**
 * Muestra error en un campo
 * @param {HTMLElement} field - Campo con error
 * @param {string} message - Mensaje de error
 */
function showFieldError(field, message) {
    const errorElement = document.getElementById(`${field.id}Error`);
    if (errorElement) {
        errorElement.textContent = message;
    }
    field.classList.add('error');
}

/**
 * Limpia error de un campo
 * @param {HTMLElement} field - Campo a limpiar
 */
function clearFieldError(field) {
    const errorElement = document.getElementById(`${field.id}Error`);
    if (errorElement) {
        errorElement.textContent = '';
    }
    field.classList.remove('error');
}

/**
 * Maneja el envío del formulario
 * @param {Event} e - Evento del formulario
 */
function handleFormSubmit(e) {
    e.preventDefault();

    const formData = {
        name: document.getElementById('name'),
        email: document.getElementById('email'),
        phone: document.getElementById('phone'),
        appointmentDate: document.getElementById('appointmentDate'),
        appointmentTime: document.getElementById('appointmentTime'),
        message: document.getElementById('message')
    };


    let isValid = true;
    for (const field of Object.values(formData)) {
        if (!validateField(field)) {
            isValid = false;
        }
    }

    if (!isValid) {
        alert(MESSAGES.formError);
        return;
    }

    const emailData = {
        name: formData.name.value.trim(),
        email: formData.email.value.trim(),
        phone: formData.phone.value.trim(),
        appointmentDate: formData.appointmentDate.value,
        appointmentTime: formData.appointmentTime.value,
        message: formData.message.value.trim()
    };
    sendHelpRequest(emailData)
        .then(() => {
            sendEmail(emailData);
            alert(MESSAGES.formSuccess);
            DOMElements.helpForm.reset();
        })
        .catch(() => {
            sendEmail(emailData);
            alert(MESSAGES.formSuccess);
            DOMElements.helpForm.reset();
        });
}

function sendHelpRequest(data) {
    return fetch(apiUrl('/api/help'), {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    }).then(response => {
        if (!response.ok) {
            throw new Error('Error al guardar solicitud de ayuda');
        }
    });
}

/**
 * Envía email usando mailto
 * @param {Object} data - Datos del formulario
 */
function sendEmail(data) {
    const subject = encodeURIComponent(`${EMAIL_CONFIG.subject} - ${data.name}`);
    const body = encodeURIComponent(
        `Nombre: ${data.name}\n` +
        `Email: ${data.email}\n` +
        `Teléfono: ${data.phone}\n` +
        `Fecha de la cita: ${data.appointmentDate}\n` +
        `Hora de la cita: ${data.appointmentTime}\n\n` +
        `Mensaje:\n${data.message}`
    );

    const mailtoLink = `mailto:${EMAIL_CONFIG.recipient}?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
}

/**
 * Carga datos guardados del localStorage
 */
function loadSavedData() {
    if (!Utils.isLocalStorageAvailable()) {
        console.warn('LocalStorage no está disponible');
        return;
    }

    try {
        const savedData = localStorage.getItem(STORAGE_CONFIG.dataKey);

        if (!savedData) {

            return;
        }

        const data = JSON.parse(savedData);



        for (const [id, item] of Object.entries(data)) {
            if (item.type === 'text') {
                const element = document.querySelector(`[data-id="${id}"]`);
                if (element) {
                    element.textContent = item.content;
                }
            } else if (item.type === 'image') {
                const element = document.querySelector(`[data-id="${id}"]`);
                if (element) {
                    element.src = item.content;
                }
            }
        }


    } catch (error) {
        console.error('Error al cargar datos guardados:', error);
    }
}

function setupChat() {
    if (
        !DOMElements.chatWidget ||
        !DOMElements.chatToggle ||
        !DOMElements.chatWindow ||
        !DOMElements.chatClose ||
        !DOMElements.chatMessages ||
        !DOMElements.chatForm ||
        !DOMElements.chatInput
    ) {
        return;
    }
    DOMElements.chatToggle.addEventListener('click', () => {
        DOMElements.chatWindow.classList.add('open');
        DOMElements.chatInput.focus();
        if (!DOMElements.chatMessages.dataset.initialized) {
            addChatMessage('asesor', 'Hola, ¿en qué podemos ayudarte hoy?');
            DOMElements.chatMessages.dataset.initialized = 'true';
        }
    });
    DOMElements.chatClose.addEventListener('click', () => {
        DOMElements.chatWindow.classList.remove('open');
    });
    DOMElements.chatForm.addEventListener('submit', event => {
        event.preventDefault();
        const text = DOMElements.chatInput.value.trim();
        if (!text) {
            return;
        }
        addChatMessage('usuario', text);
        DOMElements.chatInput.value = '';
        setTimeout(() => {
            addChatMessage(
                'asesor',
                'Hemos recibido tu mensaje, un asesor se pondrá en contacto contigo.'
            );
        }, 800);
    });
}

function addChatMessage(from, text) {
    if (!DOMElements.chatMessages) {
        return;
    }
    const message = document.createElement('div');
    message.className = `chat-message chat-${from}`;
    message.textContent = text;
    DOMElements.chatMessages.appendChild(message);
    DOMElements.chatMessages.scrollTop = DOMElements.chatMessages.scrollHeight;
}

/**
 * Animaciones al hacer scroll (opcional)
 */
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar elementos que queremos animar
    const animatedElements = document.querySelectorAll('.car-card, .stat-item');
    animatedElements.forEach(el => observer.observe(el));
}


if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
