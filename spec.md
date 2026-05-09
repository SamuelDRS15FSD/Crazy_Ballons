```text id="crazy-balloon-final-spec"
# CRAZY BALLOON

Objetivo:
Crear un juego casual y entretenido de navegador, responsivo para dispositivos móviles y computador, donde el jugador revienta globos haciendo clic o tocándolos antes de que escapen de la pantalla.
El juego debe ser simple, dinámico, visualmente atractivo y con dificultad progresiva basada en niveles y puntuación.

Alcance:

Incluye:
- pantalla de inicio
- generación aleatoria de globos
- movimiento ascendente de globos
- sistema de puntuación
- sistema de vidas
- sistema de niveles
- contador de tiempo
- botón de pausa
- sistema de combos
- globos especiales y power-ups
- efectos visuales y animaciones
- música de fondo y efectos de sonido
- pantalla de game over
- pantalla de victoria final
- botón de reinicio

No incluye:
- multijugador
- guardado de progreso
- rankings online
- base de datos
- compras integradas

Stack tecnológico:
- HTML5
- CSS3
- JavaScript ES6 (JavaScript puro)
- Canvas API
- HTML Audio API

Diseño visual de globos:

Globos normales:
- colores: azul brillante, verde lima, naranja cálido
- degradado radial
- sombra suave
- cuerda fina

Globo trampa:
- negro mate
- borde rojo oscuro
- pinchos pequeños

Globo bono de tiempo:
- forma de reloj
- color dorado

Globo ralentizador:
- azul hielo
- aura brillante

Globo aumento de tamaño:
- morado brillante
- efecto visual de expansión

Globo vida extra:
- forma de corazón
- rojo brillante
- cruz blanca en el centro

Globo agujero negro:
- esfera negra con centro morado brillante
- aura gravitacional

Globo bomba:
- rojo oscuro
- símbolo de explosión o fuego

Tipos de globos:

Globos normales:
- azul
- verde
- naranja
- valen 1 punto

Globo trampa:
- resta 1 vida al explotarlo
- si escapa no penaliza

Globo bono:
- agrega 5 segundos al temporizador

Globo ralentizador:
- ralentiza el tiempo durante 2 segundos

Globo aumento de tamaño:
- aumenta un 25% el tamaño de todos los globos durante 10 segundos

Globo vida extra:
- agrega 1 vida extra

Globo agujero negro:
- elimina automáticamente todos los globos trampa visibles
- no activa penalización

Globo bomba:
- explota todos los globos visibles
- elimina globos trampa sin penalización

Sistema de niveles:

El juego debe incluir 10 niveles progresivos.

Reglas generales:
- cada nivel debe completarse alcanzando el objetivo de puntos antes de que se agote el tiempo
- tiempo inicial nivel 1: 60 segundos
- cada nivel reduce 10 segundos hasta un mínimo de 20 segundos
- la velocidad aumenta progresivamente
- la frecuencia de aparición aumenta progresivamente
- los globos especiales aparecen de forma progresiva
- completar el objetivo avanza automáticamente al siguiente nivel
- completar el nivel 10 activa pantalla de victoria

Distribución de niveles:

Nivel 1:
- tiempo: 60 segundos
- velocidad baja
- spawn lento
- solo globos normales
- objetivo: 15 puntos

Nivel 2:
- tiempo: 50 segundos
- velocidad +10%
- spawn +10%
- objetivo: 20 puntos

Nivel 3:
- tiempo: 40 segundos
- velocidad +15%
- spawn +15%
- introducir globos trampa
- objetivo: 25 puntos

Nivel 4:
- tiempo: 30 segundos
- velocidad +20%
- spawn +20%
- introducir globos bono de tiempo
- objetivo: 30 puntos

Nivel 5:
- tiempo: 20 segundos
- velocidad +25%
- spawn +25%
- introducir globos ralentizadores
- objetivo: 40 puntos

Nivel 6:
- tiempo: 20 segundos
- velocidad +30%
- spawn +30%
- introducir globos pequeños
- objetivo: 45 puntos

Nivel 7:
- tiempo: 20 segundos
- velocidad +35%
- spawn +35%
- activar sistema de combos
- introducir globos de aumento de tamaño
- objetivo: 50 puntos

Nivel 8:
- tiempo: 20 segundos
- velocidad +40%
- spawn +40%
- introducir globo agujero negro
- objetivo: 60 puntos

Nivel 9:
- tiempo: 20 segundos
- velocidad +45%
- spawn +45%
- introducir globo vida extra
- introducir globo bomba
- objetivo: 75 puntos

Nivel 10:
- tiempo: 20 segundos
- velocidad +50%
- spawn +50%
- máxima dificultad
- todos los globos activos
- sistema de combos activo
- objetivo: 100 puntos

Requisitos funcionales:
- generar globos aleatoriamente dentro del área de juego
- mover globos desde abajo hacia arriba
- algunos globos pueden desviarse lateralmente mientras suben
- detectar clic o toque sobre globos
- eliminar globos al explotarlos
- reproducir animación y sonido al explotar
- sumar puntos por globos normales
- aplicar efectos según tipo de globo especial
- restar vidas cuando un globo normal escapa
- iniciar con 3 vidas
- mostrar puntaje, vidas, nivel y tiempo en tiempo real
- permitir pausar y reanudar partida
- permitir reiniciar partida sin recargar la página

Sistema de efectos especiales:
- los efectos especiales pueden coexistir
- si se activa el mismo efecto dos veces, reinicia duración y no acumula
- cada efecto debe tener temporizador independiente

Efectos visuales y animaciones:

- explosión de partículas al reventar globos con dispersión radial y desvanecimiento rápido
- animación squash & stretch antes de explotar
- texto flotante al obtener puntos o activar bonuses
- aura brillante y animación pulsante para globos especiales
- trail effect en globos rápidos y especiales
- efecto visual de combo al explotar varios globos seguidos
- transición visual entre niveles con fade in/out y texto grande
- alerta visual cuando queden menos de 5 segundos
- screen shake leve al activar bomba o eventos importantes
- fuegos artificiales y confeti al completar el nivel 10
- overlay visual de slow motion al activar ralentizador

Animaciones especiales:

Globo agujero negro:
- efecto de succión
- distorsión visual gravitacional
- absorción de globos trampa hacia el centro

Globo bomba:
- explosión expansiva de fuego
- onda de choque
- partículas de llama

Restricciones:
- usar JavaScript puro
- no usar backend
- no usar librerías externas
- mantener arquitectura modular
- separar lógica, renderizado y UI
- optimizar para móvil y escritorio
- mantener buen rendimiento
- mantener mínimo 60 FPS cuando sea posible

Criterios de verificación:
- globos aparecen correctamente
- globos se mueven fluidamente
- clic y toque funcionan correctamente
- explosiones funcionan correctamente
- sonidos funcionan correctamente
- puntuación aumenta correctamente
- vidas disminuyen correctamente
- globos trampa penalizan correctamente
- globos especiales activan correctamente sus efectos
- niveles avanzan correctamente
- temporizador funciona correctamente
- dificultad escala correctamente
- pausa funciona correctamente
- reinicio funciona correctamente
- game over funciona correctamente
- victoria final funciona correctamente
- juego funciona correctamente en móvil y escritorio

Entrega esperada:
- index.html
- styles.css
- game.js (lógica principal)
- balloon.js (comportamiento y tipos de globos)
- ui.js (HUD e interfaz)
- levels.js (configuración y progresión de niveles)
- powerups.js (lógica de efectos especiales)
- particles.js (sistema de partículas y explosiones)
- audio.js (música y efectos)
- utils.js (funciones auxiliares)

Explicación:
Explica la responsabilidad de cada archivo, cómo interactúan entre sí y cuál es el flujo principal del juego.
```
