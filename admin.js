


const AdminState = {
    isLoggedIn: false,
    isEditMode: false,
    currentEditElement: null,
    currentEditType: '',
    currentEditId: ''
};


const AdminDOM = {
    adminToolbar: document.getElementById('adminToolbar'),
    editModeToggle: document.getElementById('editModeToggle'),
    saveChanges: document.getElementById('saveChanges'),
    logoutAdmin: document.getElementById('logoutAdmin'),
    manageCars: document.getElementById('manageCars'),
    editModal: document.getElementById('editModal'),
    closeModal: document.getElementById('closeModal'),
    editContent: document.getElementById('editContent'),
    editImageUrl: document.getElementById('editImageUrl'),
    saveEdit: document.getElementById('saveEdit'),
    imageUrlGroup: document.getElementById('imageUrlGroup'),
    carsPanel: document.getElementById('adminCarsPanel'),
    closeCarsPanel: document.getElementById('closeAdminCars'),
    carsList: document.getElementById('adminCarsList'),
    carForm: document.getElementById('adminCarForm'),
    carIdInput: document.getElementById('adminCarId'),
    carTitleInput: document.getElementById('adminCarTitle'),
    carPriceInput: document.getElementById('adminCarPrice'),
    carPriceLabelInput: document.getElementById('adminCarPriceLabel'),
    carFuelInput: document.getElementById('adminCarFuel'),
    carCategoryInput: document.getElementById('adminCarCategory'),
    carTransmissionInput: document.getElementById('adminCarTransmission'),
    carMileageInput: document.getElementById('adminCarMileage'),
    carDescriptionInput: document.getElementById('adminCarDescription'),
    carImagesInput: document.getElementById('adminCarImages'),
    carImagesFileInput: document.getElementById('adminCarImagesFile'),
    carResetButton: document.getElementById('adminCarReset')
};


function initAdminMode() {
    checkAdminSession();

    setupAdminToolbar();

    setupEditModal();
    setupCarsAdminPanel();

    console.log('Modo administrador inicializado');
}

function checkAdminSession() {
    const isLoggedIn = sessionStorage.getItem(STORAGE_CONFIG.sessionKey);
    const loginTime = parseInt(sessionStorage.getItem(STORAGE_CONFIG.timeKey));
    const currentTime = new Date().getTime();
    if (isLoggedIn === 'true' && loginTime && currentTime - loginTime < ADMIN_CONFIG.sessionDuration) {
        activateAdminMode();
    } else if (isLoggedIn === 'true' && loginTime) {
        sessionStorage.removeItem(STORAGE_CONFIG.sessionKey);
        sessionStorage.removeItem(STORAGE_CONFIG.timeKey);
        alert(MESSAGES.sessionExpired);
    }
}

function setupAdminToolbar() {
    if (!AdminDOM.editModeToggle || !AdminDOM.saveChanges || !AdminDOM.logoutAdmin) {
        return;
    }

    AdminDOM.editModeToggle.addEventListener('click', toggleEditMode);

    AdminDOM.saveChanges.addEventListener('click', saveAllChanges);

    AdminDOM.logoutAdmin.addEventListener('click', logoutAdmin);
    if (AdminDOM.manageCars) {
        AdminDOM.manageCars.addEventListener('click', toggleCarsPanel);
    }
}

/**
 * Configura el modal de edición
 */
function setupEditModal() {
    if (!AdminDOM.editModal || !AdminDOM.closeModal || !AdminDOM.saveEdit) {
        return;
    }

    AdminDOM.closeModal.addEventListener('click', closeEditModal);

    AdminDOM.editModal.addEventListener('click', (e) => {
        if (e.target === AdminDOM.editModal) {
            closeEditModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && AdminDOM.editModal.classList.contains('active')) {
            closeEditModal();
        }
    });

    AdminDOM.saveEdit.addEventListener('click', saveCurrentEdit);
}

function setupCarsAdminPanel() {
    if (!AdminDOM.carsPanel || !AdminDOM.carsList || !AdminDOM.carForm) {
        return;
    }
    if (AdminDOM.closeCarsPanel) {
        AdminDOM.closeCarsPanel.addEventListener('click', () => {
            AdminDOM.carsPanel.classList.remove('active');
        });
    }
    AdminDOM.carForm.addEventListener('submit', handleCarFormSubmit);
    if (AdminDOM.carResetButton) {
        AdminDOM.carResetButton.addEventListener('click', resetCarForm);
    }
    AdminDOM.carsList.addEventListener('click', handleCarsListClick);
}

function activateAdminMode() {
    AdminState.isLoggedIn = true;
    document.body.classList.add('admin-active');
    document.body.classList.add('admin-active');
}

function enableEditMode() {
    if (!AdminState.isLoggedIn) {
        return;
    }
    AdminState.isEditMode = true;

    if (AdminDOM.editModeToggle) {
        AdminDOM.editModeToggle.textContent = 'Modo Edición: ON';
        AdminDOM.editModeToggle.classList.add('active');
    }

    attachEditableHandlers();
}

function disableEditMode() {
    AdminState.isEditMode = false;

    if (AdminDOM.editModeToggle) {
        AdminDOM.editModeToggle.textContent = 'Modo Edición: OFF';
        AdminDOM.editModeToggle.classList.remove('active');
    }

    removeEditableHandlers()
}

function toggleCarsPanel() {
    if (!AdminDOM.carsPanel) {
        return;
    }
    const isActive = AdminDOM.carsPanel.classList.contains('active');
    if (isActive) {
        AdminDOM.carsPanel.classList.remove('active');
    } else {
        AdminDOM.carsPanel.classList.add('active');
        loadCarsForAdmin();
    }
}

function loadCarsForAdmin() {
    if (!AdminDOM.carsList) {
        return;
    }
    AdminDOM.carsList.textContent = 'Cargando autos...';
    fetch(apiUrl('/api/cars'))
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al cargar autos');
            }
            return response.json();
        })
        .then(cars => {
            renderCarsAdminList(Array.isArray(cars) ? cars : []);
        })
        .catch(() => {
            AdminDOM.carsList.textContent = 'No se pudieron cargar los autos.';
        });
}

function renderCarsAdminList(cars) {
    if (!AdminDOM.carsList) {
        return;
    }
    if (!cars.length) {
        AdminDOM.carsList.textContent = 'No hay autos registrados.';
        return;
    }
    const rows = cars
        .map(
            car =>
                `<tr data-car-id="${car.id}">
                    <td>${Utils.sanitizeHTML(car.title || '')}</td>
                    <td>${car.priceLabel || ''}</td>
                    <td>${Number.isFinite(car.mileage) ? car.mileage.toLocaleString('es-MX') + ' km' : ''}</td>
                    <td>${Utils.sanitizeHTML(car.fuel || '')}</td>
                    <td>${Utils.sanitizeHTML(car.transmission || '')}</td>
                    <td>
                        <button type="button" class="admin-car-btn" data-action="edit">Editar</button>
                        <button type="button" class="admin-car-btn admin-car-btn-danger" data-action="delete">Eliminar</button>
                    </td>
                </tr>`
        )
        .join('');
    AdminDOM.carsList.innerHTML = `<table class="admin-cars-table">
        <thead>
            <tr>
                <th>Modelo</th>
                <th>Precio</th>
                <th>Kilometraje</th>
                <th>Combustible</th>
                <th>Transmisión</th>
                <th>Acciones</th>
            </tr>
        </thead>
        <tbody>${rows}</tbody>
    </table>`;
}

function handleCarFormSubmit(event) {
    event.preventDefault();
    if (
        !AdminDOM.carTitleInput ||
        !AdminDOM.carPriceInput ||
        !AdminDOM.carFuelInput ||
        !AdminDOM.carCategoryInput ||
        !AdminDOM.carTransmissionInput ||
        !AdminDOM.carMileageInput ||
        !AdminDOM.carDescriptionInput ||
        !AdminDOM.carImagesInput
    ) {
        return;
    }
    const title = AdminDOM.carTitleInput.value.trim();
    const price = parseInt(AdminDOM.carPriceInput.value, 10) || 0;
    const priceLabelValue = AdminDOM.carPriceLabelInput ? AdminDOM.carPriceLabelInput.value.trim() : '';
    const fuel = AdminDOM.carFuelInput.value;
    const category = AdminDOM.carCategoryInput.value;
    const transmission = AdminDOM.carTransmissionInput.value;
    const mileage = parseInt(AdminDOM.carMileageInput.value, 10) || 0;
    const description = AdminDOM.carDescriptionInput.value.trim();

    // Process URLs
    const imagesRaw = AdminDOM.carImagesInput.value.split(',');
    let images = imagesRaw.map(url => url.trim()).filter(url => url.length > 0);

    // Process Files
    const processFiles = async () => {
        if (AdminDOM.carImagesFileInput && AdminDOM.carImagesFileInput.files.length > 0) {
            try {
                const fileImages = await readFilesAsBase64(AdminDOM.carImagesFileInput.files);
                images = [...images, ...fileImages];
            } catch (error) {
                console.error("Error reading files", error);
                alert('Error al leer las imágenes subidas.');
                return false;
            }
        }
        return true;
    };

    processFiles().then(success => {
        if (!success) return;

        if (!title) {
            alert('El modelo es obligatorio.');
            return;
        }
        const payload = {
            title,
            price,
            priceLabel: priceLabelValue || (price > 0 ? '$' + price.toLocaleString('es-MX') + ' MXN' : ''),
            fuel,
            category,
            transmission,
            mileage,
            description,
            images
        };
        const existingId = AdminDOM.carIdInput ? AdminDOM.carIdInput.value : '';
        const method = existingId ? 'PUT' : 'POST';
        const url = existingId ? apiUrl('/api/cars/' + encodeURIComponent(existingId)) : apiUrl('/api/cars');

        fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Error al guardar el auto');
                }
                return response.json();
            })
            .then(() => {
                if (typeof loadCars === 'function') {
                    loadCars();
                }
                resetCarForm();
                loadCarsForAdmin();
                alert('Auto guardado correctamente.');
            })
            .catch(() => {
                alert('No se pudo guardar el auto. Verifica que la sesión de administrador siga activa.');
            });
    });
}

function resetCarForm() {
    if (!AdminDOM.carForm) {
        return;
    }
    AdminDOM.carForm.reset();
    if (AdminDOM.carIdInput) {
        AdminDOM.carIdInput.value = '';
    }
    if (AdminDOM.carImagesFileInput) {
        AdminDOM.carImagesFileInput.value = '';
    }
    const saveButton = document.getElementById('adminCarSave');
    if (saveButton) {
        saveButton.textContent = 'Guardar auto';
    }
}

function handleCarsListClick(event) {
    const button = event.target.closest('button[data-action]');
    if (!button || !AdminDOM.carsList) {
        return;
    }
    const row = button.closest('tr[data-car-id]');
    if (!row) {
        return;
    }
    const carId = row.getAttribute('data-car-id');
    if (!carId) {
        return;
    }
    const action = button.getAttribute('data-action');
    if (action === 'edit') {
        editCarFromRow(row, carId);
    } else if (action === 'delete') {
        deleteCar(carId);
    }
}

function editCarFromRow(row, carId) {
    if (
        !AdminDOM.carIdInput ||
        !AdminDOM.carTitleInput ||
        !AdminDOM.carPriceInput ||
        !AdminDOM.carPriceLabelInput ||
        !AdminDOM.carFuelInput ||
        !AdminDOM.carCategoryInput ||
        !AdminDOM.carTransmissionInput ||
        !AdminDOM.carMileageInput ||
        !AdminDOM.carDescriptionInput ||
        !AdminDOM.carImagesInput
    ) {
        return;
    }
    fetch(apiUrl('/api/cars'))
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al cargar autos');
            }
            return response.json();
        })
        .then(cars => {
            const car = Array.isArray(cars) ? cars.find(item => item.id === carId) : null;
            if (!car) {
                return;
            }
            AdminDOM.carIdInput.value = car.id || '';
            AdminDOM.carTitleInput.value = car.title || '';
            AdminDOM.carPriceInput.value = car.price || '';
            AdminDOM.carPriceLabelInput.value = car.priceLabel || '';
            AdminDOM.carFuelInput.value = car.fuel || '';
            AdminDOM.carCategoryInput.value = car.category || '';
            AdminDOM.carTransmissionInput.value = car.transmission || '';
            AdminDOM.carMileageInput.value = car.mileage || '';
            AdminDOM.carDescriptionInput.value = car.description || '';
            AdminDOM.carImagesInput.value = Array.isArray(car.images) ? car.images.join(', ') : '';
            const saveButton = document.getElementById('adminCarSave');
            if (saveButton) {
                saveButton.textContent = 'Actualizar auto';
            }
        })
        .catch(() => {
            alert('No se pudo cargar la información del auto.');
        });
}

function deleteCar(carId) {
    if (!carId) {
        return;
    }
    if (!confirm('¿Eliminar este auto permanentemente?')) {
        return;
    }
    fetch(apiUrl('/api/cars/' + encodeURIComponent(carId)), {
        method: 'DELETE'
    })
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al eliminar auto');
            }
        })
        .then(() => {
            if (typeof loadCars === 'function') {
                loadCars();
            }
            loadCarsForAdmin();
            alert('Auto eliminado correctamente.');
        })
        .catch(() => {
            alert('No se pudo eliminar el auto. Verifica que la sesión de administrador siga activa.');
        });
}

function toggleEditMode() {
    if (AdminState.isEditMode) {
        disableEditMode();
    } else {
        enableEditMode();
    }
}

/**
 * Adjunta manejadores de eventos a elementos editables
 */
function attachEditableHandlers() {
    // Elementos de texto editables
    const editableElements = document.querySelectorAll('.editable');
    editableElements.forEach(element => {
        element.addEventListener('click', handleTextElementClick);
    });

    // Imágenes editables
    const editableImages = document.querySelectorAll('.editable-img');
    editableImages.forEach(img => {
        img.addEventListener('click', handleImageClick);
    });
}

/**
 * Remueve manejadores de eventos de elementos editables
 */
function removeEditableHandlers() {
    const editableElements = document.querySelectorAll('.editable');
    editableElements.forEach(element => {
        element.removeEventListener('click', handleTextElementClick);
    });

    const editableImages = document.querySelectorAll('.editable-img');
    editableImages.forEach(img => {
        img.removeEventListener('click', handleImageClick);
    });
}

/**
 * Maneja clic en elemento de texto editable
 * @param {Event} e - Evento de clic
 */
function handleTextElementClick(e) {
    if (!AdminState.isEditMode) return;

    e.stopPropagation();

    AdminState.currentEditElement = e.currentTarget;
    AdminState.currentEditType = 'text';
    AdminState.currentEditId = AdminState.currentEditElement.getAttribute('data-id');

    // Llenar modal con contenido actual
    AdminDOM.editContent.value = AdminState.currentEditElement.textContent;
    AdminDOM.imageUrlGroup.style.display = 'none';

    // Mostrar modal
    openEditModal();
}

/**
 * Maneja clic en imagen editable
 * @param {Event} e - Evento de clic
 */
function handleImageClick(e) {
    if (!AdminState.isEditMode) return;

    e.stopPropagation();

    AdminState.currentEditElement = e.currentTarget;
    AdminState.currentEditType = 'image';
    AdminState.currentEditId = AdminState.currentEditElement.getAttribute('data-id');

    // Llenar modal con URL actual
    AdminDOM.editContent.value = '';
    AdminDOM.editImageUrl.value = AdminState.currentEditElement.src;
    AdminDOM.imageUrlGroup.style.display = 'block';

    // Mostrar modal
    openEditModal();
}

/**
 * Abre el modal de edición
 */
function openEditModal() {
    if (AdminDOM.editModal) {
        AdminDOM.editModal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Enfocar el campo apropiado
        setTimeout(() => {
            if (AdminState.currentEditType === 'text') {
                AdminDOM.editContent.focus();
            } else {
                AdminDOM.editImageUrl.focus();
            }
        }, 100);
    }
}

/**
 * Cierra el modal de edición
 */
function closeEditModal() {
    if (AdminDOM.editModal) {
        AdminDOM.editModal.classList.remove('active');
        document.body.style.overflow = 'auto';

        // Limpiar estado
        AdminState.currentEditElement = null;
        AdminState.currentEditType = '';
        AdminState.currentEditId = '';
    }
}

/**
 * Guarda la edición actual
 */
function saveCurrentEdit() {
    if (!AdminState.currentEditElement) {
        console.error('No hay elemento para editar');
        return;
    }

    if (AdminState.currentEditType === 'text') {
        const newContent = AdminDOM.editContent.value.trim();
        if (newContent) {
            AdminState.currentEditElement.textContent = newContent;
            console.log(`Texto actualizado para ${AdminState.currentEditId}`);
        }
    } else if (AdminState.currentEditType === 'image') {
        const newUrl = AdminDOM.editImageUrl.value.trim();
        if (newUrl && isValidUrl(newUrl)) {
            AdminState.currentEditElement.src = newUrl;
            console.log(`Imagen actualizada para ${AdminState.currentEditId}`);
        } else {
            alert('Por favor, ingresa una URL válida');
            return;
        }
    }

    closeEditModal();
}

/**
 * Valida si una cadena es una URL válida
 * @param {string} url - URL a validar
 * @returns {boolean} True si es válida
 */
function isValidUrl(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

/**
 * Guarda todos los cambios en localStorage
 */
function saveAllChanges() {
    if (!Utils.isLocalStorageAvailable()) {
        alert('LocalStorage no está disponible. Los cambios no se pueden guardar.');
        return;
    }

    const editableData = {};

    // Recopilar datos de elementos de texto
    const editableElements = document.querySelectorAll('.editable');
    editableElements.forEach(element => {
        const id = element.getAttribute('data-id');
        const type = element.getAttribute('data-type');
        if (id) {
            editableData[id] = {
                type: type || 'text',
                content: element.textContent.trim()
            };
        }
    });

    // Recopilar datos de imágenes
    const editableImages = document.querySelectorAll('.editable-img');
    editableImages.forEach(img => {
        const id = img.getAttribute('data-id');
        if (id) {
            editableData[id] = {
                type: 'image',
                content: img.src
            };
        }
    });

    try {
        localStorage.setItem(STORAGE_CONFIG.dataKey, JSON.stringify(editableData));
        console.log('Cambios guardados:', editableData);
        alert(MESSAGES.saveSuccess);
    } catch (error) {
        console.error('Error al guardar cambios:', error);
        alert('Error al guardar los cambios. Por favor, intenta de nuevo.');
    }
}

/**
 * Cierra la sesión del administrador
 */
function logoutAdmin() {
    sessionStorage.removeItem(STORAGE_CONFIG.sessionKey);
    sessionStorage.removeItem(STORAGE_CONFIG.timeKey);
    AdminState.isLoggedIn = false;
    disableEditMode();
    document.body.classList.remove('admin-active');
    fetch(apiUrl('/api/admin/logout'), {
        method: 'POST'
    })
        .finally(() => {
            window.location.href = 'admin.html';
        });
}

/**
 * Previene la salida accidental si hay cambios sin guardar (opcional)
 */
function setupUnloadWarning() {
    let hasUnsavedChanges = false;

    // Detectar cambios
    document.addEventListener('input', () => {
        if (AdminState.isLoggedIn && AdminState.isEditMode) {
            hasUnsavedChanges = true;
        }
    });

    // Advertir al salir
    window.addEventListener('beforeunload', (e) => {
        if (hasUnsavedChanges && AdminState.isLoggedIn) {
            e.preventDefault();
            e.returnValue = '';
            return '';
        }
    });

    // Limpiar flag al guardar
    if (AdminDOM.saveChanges) {
        AdminDOM.saveChanges.addEventListener('click', () => {
            hasUnsavedChanges = false;
        });
    }
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAdminMode);
} else {
    initAdminMode();
}

/**
 * Convierte archivos a Base64
 */
function readFilesAsBase64(files) {
    const promises = [];
    for (let i = 0; i < files.length; i++) {
        promises.push(new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = (e) => reject(e);
            reader.readAsDataURL(files[i]);
        }));
    }
    return Promise.all(promises);
}

