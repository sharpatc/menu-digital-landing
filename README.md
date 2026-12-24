# Fogón de Bahía — Landing y menú digital

Plantilla original de Istmo Web Studio para mostrar cómo un pequeño negocio de
comida en Panamá puede pasar de una carta a un pedido escrito, sin depender de
audios. **Negocio, platos y precios ficticios.** No hay pedidos reales ni envíos.

## Ver cómo funciona

Ejemplo de funcionamiento: dos pollos + una limonada → B/. 15.00; el pedido se puede revisar sin enviar.

Descarga los archivos (Code → Download ZIP) y abre `index.html` en el navegador.
En menos de un minuto:
1. Agrega dos pollos y una limonada: subtotal de ejemplo B/. 15.00.
2. Selecciona retiro o entrega.
3. Pulsa **Preparar borrador**. Revisa el texto; no se abre WhatsApp ni se envía nada.
4. Vacía el pedido o modifica cantidades para empezar de nuevo.

## Reutilizar en tu negocio

Sin instalación, CDN, servidor, base de datos ni cuenta. HTML, CSS y JavaScript
vanilla. En móvil, el pedido está debajo de la carta; en escritorio, al lado.

- Edita `business.name` y `business.items` en `menu.js` (precios en centavos;
  IDs únicos y sin espacios). Personaliza también título, imagen SVG y textos
  en `index.html`. Cambia los colores y estilos en `style.css`.
- La plantilla no incluye destinatario. Para habilitar WhatsApp en una copia,
  un negocio debe configurar su propio número de atención, añadir una acción
  explícita y probar el borrador antes de enviar. No usar números ficticios como
  si fueran reales; calcular impuestos, envío y disponibilidad en un sistema
  autorizado antes de aceptar pedidos reales.
- Subtotal ilustrativo, estado temporal en memoria. Recargar borra la selección.
  No recoge, almacena ni transmite datos, y no realiza pagos.

## Pruebas

Con Node.js 18 o superior: `node --test test.cjs test-ui.cjs`. Incluye pruebas de subtotal, centavos, borrador y eventos en un DOM simulado. La prueba visual en un navegador móvil se recomienda adicionalmente. La prueba manual indicada arriba verifica el recorrido
completo y la modalidad. El ejemplo funciona sin conexión desde los archivos.

Código original bajo licencia MIT. No incluye marcas, datos ni activos de clientes.
