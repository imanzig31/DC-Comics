# DC Comics Universe App

Una aplicación web interactiva que muestra información de superhéroes, villanos y equipos del universo DC Comics, integrada con la SuperHero API real.

## 🚀 Características

- **Datos Reales**: Integración con [SuperHero API](https://superheroapi.com/) para obtener información actualizada
- **Navegación por Categorías**: Héroes, Villanos y Equipos
- **Búsqueda Inteligente**: Busca personajes por nombre o nombre real
- **Interfaz Moderna**: Diseño responsive con gradientes y animaciones
- **Manejo de Errores**: Fallback a datos locales en caso de problemas con la API
- **Imágenes Reales**: Fotos oficiales de los personajes desde la API

## 🛠️ Tecnologías

- **React 18** con Hooks
- **Vite** para desarrollo rápido
- **SuperHero API** para datos reales
- **CSS-in-JS** para estilos
- **Responsive Design**

## 📦 Instalación

```bash
# Clonar el repositorio
git clone [url-del-repo]

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## 🔑 API Integration

La aplicación utiliza la SuperHero API con la clave: `0ec41aa76b62ba5f419467a3ec72858b`

### Endpoints utilizados:
- `/api/{access-token}/{id}` - Información completa del personaje
- `/api/{access-token}/search/{name}` - Búsqueda por nombre
- `/api/{access-token}/{id}/powerstats` - Estadísticas de poder
- `/api/{access-token}/{id}/biography` - Biografía
- `/api/{access-token}/{id}/appearance` - Apariencia
- `/api/{access-token}/{id}/image` - Imagen del personaje

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Header.jsx          # Navegación principal
│   ├── Footer.jsx          # Pie de página
│   ├── SearchBar.jsx       # Barra de búsqueda
│   ├── HeroCard.jsx        # Tarjeta de personaje
│   └── Card.jsx            # Componente base de tarjeta
├── services/
│   └── superheroAPI.js     # Servicio de integración con API
├── assets/
│   └── images/             # Imágenes organizadas por categoría
│       ├── heroes/
│       ├── villains/
│       └── teams/
├── App.jsx                 # Componente principal
└── main.jsx               # Punto de entrada
```

## 🎯 Funcionalidades

### Navegación
- **Héroes**: Batman, Superman, Wonder Woman, Aquaman, Flash, Cyborg
- **Villanos**: Joker, Lex Luthor, Catwoman
- **Equipos**: Justice League, Teen Titans, Suicide Squad

### Búsqueda
- Búsqueda en tiempo real usando la API
- Filtrado automático por publisher DC Comics
- Fallback a datos locales si la API falla

### Datos Mostrados
- **Estadísticas de Poder**: Inteligencia, Fuerza, Velocidad, Durabilidad, Poder, Combate
- **Biografía**: Nombre real, alineación, primera aparición
- **Apariencia**: Género, raza, altura, peso
- **Trabajo**: Ocupación, base de operaciones
- **Conexiones**: Afiliaciones grupales, familiares
- **Imagen**: Foto oficial del personaje

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Construcción para producción
npm run build

# Preview de la build
npm run preview

# Linting
npm run lint
```

## 🌐 API Fallback

En caso de que la SuperHero API no esté disponible, la aplicación automáticamente:
1. Muestra un mensaje de advertencia
2. Utiliza datos locales predefinidos
3. Mantiene toda la funcionalidad de búsqueda y navegación

## 🎨 Diseño

- **Tema**: Azul DC Comics con gradientes
- **Responsive**: Adaptable a móviles, tablets y desktop
- **Animaciones**: Transiciones suaves y efectos hover
- **Tipografía**: Inter font para mejor legibilidad

## 📱 Responsive Design

- **Desktop**: Grid de 3-4 columnas
- **Tablet**: Grid de 2 columnas
- **Mobile**: Grid de 1 columna

## 🚀 Próximas Mejoras

- [ ] Modo oscuro/claro
- [ ] Favoritos del usuario
- [ ] Comparación de personajes
- [ ] Más categorías (Marvel, etc.)
- [ ] Filtros avanzados
- [ ] Paginación

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
