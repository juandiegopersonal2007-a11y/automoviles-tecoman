# Automóviles Tecomán Colima - Sitio Web

Sitio web profesional para venta de automóviles semi usados con sistema de administración integrado.

## Características

- **Diseño Responsive**: Compatible con móviles, tablets y escritorio
- **Modo Administrador**: Sistema de edición en vivo del contenido
- **Persistencia de Datos**: Los cambios se guardan en LocalStorage
- **Formulario de Contacto**: Sistema de ayuda con validación
- **Navegación Suave**: Scroll suave entre secciones
- **Animaciones**: Transiciones y efectos visuales modernos
- **Accesibilidad**: Etiquetas ARIA y navegación por teclado

## Instalación

1. **Descarga o clona el proyecto**
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   ```

2. **Estructura de archivos**
   ```
   automoviles-tecoman/
    index.html
    admin.html
    css/
       styles.css
       responsive.css
       admin.css
    js/
       config.js
       main.js
       admin.js
    README.md
   ```

3. **Abrir en el navegador**
   - Simplemente abre `index.html` en tu navegador preferido
   - No requiere servidor web (pero se recomienda para desarrollo)

## Uso

### Usuario Regular

1. **Navegar por el sitio**: 
   - Usa el menú de navegación para moverte entre secciones
   - En móvil, usa el menú hamburguesa

2. **Ver autos disponibles**:
   - Revisa las tarjetas de vehículos con información detallada
   - Cada tarjeta muestra precio, características y kilometraje

3. **Solicitar ayuda**:
   - Completa el formulario en la sección "Ayuda"
   - Se abrirá tu cliente de correo con los datos prellenados

### Modo Administrador

1. **Acceder al panel de administración**:
   - Haz clic en "Admin" en el menú
   - Ingresa las credenciales:
     - **ID**: `admin2024`
     - **Contraseña**: `AutoTecomán123`

2. **Editar contenido**:
   - Una vez logueado, verás bordes en los elementos editables
   - Haz clic en cualquier texto o imagen para editarla
   - Se abrirá un modal donde puedes modificar el contenido

3. **Guardar cambios**:
   - Usa el botón "Guardar Cambios" en la barra de herramientas
   - Los cambios se guardan en LocalStorage
   - Persisten incluso después de recargar la página

4. **Cerrar sesión**:
   - Usa el botón "Cerrar Sesión" en la barra de herramientas
   - La sesión expira automáticamente después de 1 hora

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con variables CSS y Flexbox/Grid
- **JavaScript (ES6+)**: Funcionalidad del sitio
- **Font Awesome 6.4.0**: Iconos
- **LocalStorage API**: Persistencia de datos
- **SessionStorage API**: Gestión de sesiones de admin

## Compatibilidad

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Opera 76+

## Personalización

### Cambiar Colores

Edita las variables CSS en `css/styles.css`:

```css
:root {
    --primary-color: #1a237e;
    --secondary-color: #ff9800;
    /* ... más colores */
}
```

### Cambiar Credenciales de Admin

Edita `js/config.js`:

```javascript
const ADMIN_CONFIG = {
    id: 'tu_nuevo_id',
    password: 'tu_nueva_contraseña',
    sessionDuration: 3600000
};
```

### Cambiar Email de Contacto

Edita `js/config.js`:

```javascript
const EMAIL_CONFIG = {
    recipient: 'tu_email@ejemplo.com',
    subject: 'Solicitud de ayuda'
};
```

## Buenas Prácticas Implementadas

### HTML
- Estructura semántica (header, nav, section, article, footer)
- Atributos ARIA para accesibilidad
- Meta tags apropiados
- Lazy loading de imágenes

### CSS
- Variables CSS para fácil mantenimiento
- Mobile-first design
- Organización modular (archivos separados)
- Comentarios descriptivos
- Nomenclatura BEM-like

### JavaScript
- Código modular y reutilizable
- Separación de responsabilidades
- Manejo de errores
- Validación de formularios
- Sanitización de datos
- Comentarios y documentación JSDoc
- Event delegation
- Debouncing para optimización

## Seguridad

- Sanitización de inputs del usuario
- Validación de URLs antes de cargar imágenes
- Prevención de XSS básica
- Sesiones con tiempo de expiración
- **Nota**: Las credenciales están en el código (solo para demo)

## Rendimiento

- Lazy loading de imágenes
- Uso de CDN para Font Awesome
- CSS y JS minificables
- Imágenes optimizadas desde Unsplash

## Resolución de Problemas

### Los cambios no se guardan
- Verifica que LocalStorage esté habilitado en tu navegador
- Revisa la consola del navegador para errores
- Asegúrate de hacer clic en "Guardar Cambios"

### El formulario no envía emails
- Verifica que tengas un cliente de correo configurado
- En algunos navegadores, mailto: puede estar bloqueado
- Considera usar un servicio de backend para producción

### El menú móvil no funciona
- Verifica que JavaScript esté habilitado
- Revisa la consola del navegador para errores
- Asegúrate de que todos los archivos JS estén cargados

## Próximas Mejoras

- [x] Backend real para el formulario
- [x] Base de datos para los autos
- [x] Sistema de autenticación robusto
- [x] Panel de administración completo
- [x] Galería de imágenes para cada auto
- [x] Sistema de búsqueda y filtros
- [x] Comparador de vehículos
- [x] Chat en vivo

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## Autor

Desarrollado para Automóviles Tecomán Colima

## Soporte

Para soporte técnico, contacta a: juandiegopersonal2007@gmail.com

---
 Extensiones Recomendadas
Para trabajar con este proyecto:

VS Code: Editor de código
Live Server: Para servidor local
Prettier: Para formateo de código
ESLint: Para linting de JavaScript
