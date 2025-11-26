Héroes & Villanos: Multiverso App

Aplicación Móvil Híbrida desarrollada con Ionic 7 y Angular 17

Este proyecto es una aplicación móvil diseñada para explorar, filtrar y gestionar una colección de superhéroes y villanos de múltiples universos (Marvel, DC, Miraculous, Invincible). Fue desarrollada como proyecto final, cumpliendo con estándares de arquitectura modular, persistencia de datos y diseño UI/UX moderno sugeridos en el documento Parcial Final.



    Tabla de Contenidos
1. [Descripción y Alcance](#descripción-y-alcance)
2. [Features (Funcionalidades)](#features-funcionalidades)
3. [Arquitectura del Proyecto](#arquitectura-del-proyecto)
4. [Requisitos Previos](#requisitos-previos)
5. [Instalación y Ejecución](#instalación-y-ejecución)
6. [Generación del APK (Build)](#generación-del-apk-build)
7. [Pruebas (Testing)](#pruebas-testing)
8. [Decisiones Técnicas y Retos](#decisiones-técnicas-y-retos)


 1. Descripción y Alcance
El objetivo principal fue construir una aplicación que permitiera consultar información detallada de personajes ficticios con soporte offline y una experiencia de usuario fluida.

Se eligió mas de un universo de heroes y villanos, integrando personajes más allá de los clásicos Marvel/DC para demostrar la flexibilidad del modelo de datos. La app permite gestionar una lista de favoritos que se mantiene en el dispositivo incluso si la app se cierra.



2. Features (Funcionalidades)

  Experiencia de Usuario (UI/UX)
* Diseño "Comic Grid":Visualización en cuadrícula moderna estilo póster, optimizada para mostrar el arte de los personajes.
* Modo Oscuro (Dark Mode):Implementación manual mediante clases CSS (`body.dark`) y variables de Ionic, permitiendo un cambio de tema instantáneo con paleta de colores personalizada (Azul Héroe / Rojo Villano).
* Feedback Visual:Estados de carga, mensajes de "lista vacía" con ilustraciones (iconos) y animaciones en botones.

  Búsqueda y Filtrado Avanzado
* Buscador Inteligente:Filtra por nombre o alias (ej: buscar "Wayne" encuentra a Batman).
* Filtros Combinados:Se puede filtrar simultáneamente por Universo (Marvel, DC, Miraculous, Invincible) y Bando(Héroe, Villano).
* Ordenamiento:Capacidad de ordenar la lista alfabéticamente (A-Z, Z-A) o por Nivel de Poder.

  Persistencia y Datos
* Favoritos Offline:Uso de `Preferences` (Capacitor) para guardar la lista de favoritos en el almacenamiento nativo del dispositivo.
* Detalle Enriquecido:Visualización de estadísticas (Fuerza, Velocidad, Inteligencia) con barras de progreso y acceso a biografía externa.



 3. Arquitectura del Proyecto

El proyecto sigue una arquitectura modular basada en Standalone Components de Angular 17, eliminando la necesidad de `NgModules` y haciendo la app más ligera.

 Estructura de Carpetas (`src/app/`)
* `core/`: Contiene la lógica de negocio pura (Singletons).
    * `models/`: Interfaces TypeScript (`Character`, `PowerStats`) para asegurar el tipado estricto.
    * `services/`:
        * `CharactersService`: Maneja la obtención de datos (HTTP) y búsqueda por ID.
        * `StorageService`: Abstrae la lógica de `@capacitor/preferences` para guardar favoritos.
* `pages/`: Vistas de la aplicación (Lazy Loaded).
    * `tab1` (Home/Explorar): Catálogo principal.
    * `tab2` (Favoritos): Grid con diseño "VIP" (bordes dorados).
    * `tab3` (Ajustes): Configuración de tema.
    * `character-detail`: Vista de detalle con parámetros de ruta (`/character/:id`).
* `assets/data/`: Contiene el `characters.json` que actúa como Mock de API local.


 4. Requisitos Previos

Para ejecutar este proyecto necesitas tener instalado:

* Node.js: v18 o superior (Recomendado v20+).
* Ionic CLI:`npm install -g @ionic/cli`
* Android Studio:(Solo para generar el APK).



 5. Instalación y Ejecución

1.  Clonar el repositorio (o descargar):
    ```bash
    git clone <url-del-repo>
    cd heroes-villains
    ```

2.  Instalar dependencias:
    ```bash
    npm install
    ```

3.  Ejecutar en modo desarrollo (Navegador):
    Esto abrirá la app en `http://localhost:8100`.
    ```bash
    ionic serve
    ```


  6. Generación del APK (Build)

Para generar el instalable para Android:

1.  Compilar el proyecto web:
    Genera la carpeta `www` optimizada.
    ```bash
    ionic build
    ```

2.  Sincronizar con Capacitor:
    Copia los cambios web a la carpeta nativa `android`.
    ```bash
    npx cap sync
    ```

3.  Abrir en Android Studio:
    ```bash
    npx cap open android
    ```
    Dentro de Android Studio: Ir a `Build` -> `Build Bundle(s) / APK(s)` -> `Build APK(s)`.


  7. Pruebas (Testing)

El proyecto incluye pruebas unitarias configuradas con Jasmine y Karma. Se cubren los servicios críticos (`StorageService` y `CharactersService`).

Ejecutar pruebas:
```bash
npx ng test --browsers=ChromeHeadless --watch=false