TempoShop — MySpace: adaptación a la conexión Wi-Fi

Ejecución:
1. Descomprime el ZIP.
2. Abre index.html en un navegador.
3. No requiere dependencias ni servidor.

Secuencia:
- Inicio: MySpace normal.
- A los 2,5 segundos: aviso «Conexión débil».
- Al pulsar Continuar o Cerrar: pantalla con cobertura baja.
- Cuatro segundos después: aviso «Sin conexión a Internet».
- Al pulsar Cerrar o Ir a Mis Espacios: pantalla sin conexión.

Interacciones:
- «Escanear espacio» es pulsable con conexión normal y débil.
- En cobertura débil muestra un mensaje indicando que el escaneo puede tardar más.
- Sin conexión, «Escanear espacio» queda desactivado.
- «Mis Espacios» permanece disponible en todos los estados.

Nota:
La conexión Wi-Fi se simula mediante temporizadores; el prototipo no consulta la conectividad real del dispositivo.
Las pantallas e imágenes proceden de las exportaciones de Figma proporcionadas.


Ampliación del escaneo con cobertura débil:
- Si se pulsa «Escanear espacio» durante el estado de conexión débil, se abre una pantalla de escaneo.
- La barra de progreso se anima de 0 % a 100 % en aproximadamente 5 segundos.
- Al completarse, se vuelve automáticamente a MySpace con cobertura débil.
- Cuatro segundos después de volver, aparece el aviso «Sin conexión a Internet».
- Si no se inicia un escaneo, se mantiene el comportamiento anterior: el aviso de desconexión aparece cuatro segundos después de cerrar el aviso de conexión débil.
