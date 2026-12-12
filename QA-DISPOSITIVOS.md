# QA en dispositivos reales (fase 6)

Lo que no se puede comprobar desde el navegador del editor. Probar sobre el build (`npm run build` y `npm run preview -- --host`, abriendo la IP local desde el teléfono en la misma red wifi) o sobre el deploy de prueba.

## iPhone (Safari) y Android (Chrome)

- [ ] **Intro:** el telón, el logo, la cala y las palabras entran en menos de 2 s. Un toque la salta.
- [ ] **Intro en móvil:** "Ecosistema" no queda tapado por la flor y el CTA "Cotizar" se ve completo, sin la barra del navegador encima.
- [ ] **Portadas:** al hacer scroll la foto se desenfoca y oscurece sin saltos. El título sube y se desvanece.
- [ ] **Barra de Safari:** al esconderse o aparecer la barra no hay saltos ni bandas negras en las portadas (`100svh`).
- [ ] **Cambio de línea:** al llegar al final de una línea no se ve scroll hacia la siguiente. Un telón cubre la pantalla con "0X Nombre" y se abre sobre la portada nueva. Subiendo desde una portada, vuelve al final de la línea anterior. Con el impulso del dedo en iPhone, la página no sigue deslizándose después del salto. Probar también un deslizamiento muy rápido: tiene que hacer el cambio y no pasar de largo. La barra del navegador no debe aparecer ni desaparecer de golpe durante el cambio. Sin parpadeo al abrirse el telón, y se aterriza en la portada (título de la línea visible), no en "La colección". El scroll con el dedo lo mueve Lenis (syncTouch): revisar que se sienta natural y que el carrusel de referencias se deslice en horizontal.
- [ ] **Carrusel de fragancias:** se desliza con el dedo, encaja en cada tarjeta y no arrastra la página en vertical.
- [ ] **Índice "Líneas" y tarjetas de la intro:** llevan a cada línea con el mismo telón, sin recorrer las líneas intermedias.
- [ ] **Cifras doradas:** cuentan una vez al entrar y no mueven el texto de al lado.
- [ ] **WhatsApp:** cada CTA abre WhatsApp con el mensaje de su línea.
- [ ] **Fluidez:** el scroll no se traba en un teléfono de gama media (por ejemplo un Android de 2–3 años).

## Movimiento reducido

- iPhone: Ajustes → Accesibilidad → Movimiento → Reducir movimiento.
- Android: Ajustes → Accesibilidad → Quitar animaciones.

- [ ] No hay intro animada, pin ni scroll suave.
- [ ] Las portadas se ven quietas con el velo ya aplicado y el texto se lee.
- [ ] Todo el contenido está visible desde el principio (nada queda en opacidad 0).

## Escritorio (1024 px en adelante)

- [ ] El carrusel queda fijo y el scroll vertical lo recorre en horizontal. Los botones ← → siguen funcionando.
- [ ] Probar con rueda de mouse y con trackpad.
- [ ] Tab recorre enlaces y botones con el foco visible.

## Lector de pantalla (VoiceOver o TalkBack)

- [ ] El título se lee "Ecosistema Esencial".
- [ ] Las cifras se leen con su valor final, no con el número que va contando.
- [ ] Las tarjetas del carrusel se anuncian como "fragancia, 1 de 5".
