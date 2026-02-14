# React + Vite

# 🤖 SECCIÓN ROBÓTICA - INSTRUCCIONES DE INTEGRACIÓN

## 📦 ARCHIVOS CREADOS:

1. **Robot3D.jsx** - Componente del robot 3D con Three.js
2. **Robotica.jsx** - Sección contenedora con descripción
3. **robotica.css** - Estilos para la sección
4. **App-updated.jsx** - App.jsx actualizado con la nueva sección

---

## 🚀 PASOS DE INSTALACIÓN:

### 1. Instalar Dependencias

```bash
npm install three gsap
```

o si usas yarn:

```bash
yarn add three gsap
```

### 2. Copiar Archivos al Proyecto

```
src/
├── pages/
│   ├── Robot3D.jsx        (NUEVO)
│   └── Robotica.jsx       (NUEVO)
├── styles/
│   └── robotica.css       (NUEVO)
└── App.jsx                (ACTUALIZAR)
```

### 3. Actualizar App.jsx

Reemplaza tu `App.jsx` actual con `App-updated.jsx` o añade estas líneas:

```javascript
import Robotica from "./pages/Robotica";
import "./styles/robotica.css";

// Dentro del return:
<>
  <Navbar isDark={isDark} setIsDark={setIsDark} />
  <Hero />
  <About />
  <Robotica /> {/* ← NUEVA SECCIÓN */}
</>;
```

---

## ✨ CARACTERÍSTICAS DEL ROBOT:

### Secuencia de Animación Completa:

1. **Movimiento inicial**: Robot se mueve 500px hacia la derecha (2 seg)
2. **Giro de cabeza**: Rota 45° y ojos azules se encienden (0.5 seg)
3. **Parpadeo de ojos**: 3 parpadeos con intensidad variable
4. **Giro completo**: Robot gira 180° (1 seg)
5. **Regreso**: Vuelve a posición inicial (2 seg)
6. **Giro final**: Se voltea para quedar en posición original (1 seg)
7. **Pausa**: Espera 2 minutos (120 seg)
8. **Repetición**: El ciclo vuelve a empezar

### Detalles Técnicos:

- **Rendering**: WebGL 2.0 con antialiasing
- **Sombras**: PCF Soft Shadows para realismo
- **Materiales**: PBR (Physically Based Rendering)
- **Ojos**: Emisión de luz azul con intensidad variable
- **Iluminación**: Sistema de 3 luces (ambient, directional, point)
- **Animación idle**: Respiración suave continua del cuerpo

---

## 🎨 PERSONALIZACIÓN:

### Cambiar Colores del Robot:

En `Robot3D.jsx`, modifica los materiales:

```javascript
// Cuerpo
const bodyMaterial = new THREE.MeshStandardMaterial({
  color: 0x4a90e2, // ← Cambiar color aquí (hex)
  metalness: 0.7,
  roughness: 0.3,
});

// Ojos
const eyeMaterial = new THREE.MeshStandardMaterial({
  color: 0x00bfff, // ← Color base
  emissive: 0x0080ff, // ← Color de emisión
  emissiveIntensity: 2,
});
```

### Ajustar Tiempos de Animación:

En `Robot3D.jsx`, dentro de `animateRobot()`:

```javascript
const timeline = gsap.timeline({
  repeat: -1,
  repeatDelay: 120, // ← Cambiar tiempo de espera (en segundos)
});
```

### Modificar Distancia de Movimiento:

```javascript
.to(robot.position, {
  x: 5,  // ← Cambiar distancia (1 unidad ≈ 100px)
  duration: 2,
  ease: "power2.inOut",
})
```

---

## 🐛 TROUBLESHOOTING:

### Error: "Module not found: three"

**Solución**: Ejecuta `npm install three`

### Error: "Module not found: gsap"

**Solución**: Ejecuta `npm install gsap`

### El robot no se ve

**Solución**: Verifica que `robotica.css` esté importado en `App.jsx`

### La animación no funciona

**Solución**: Abre la consola del navegador para ver errores de Three.js/GSAP

---

## 📱 RESPONSIVE:

El componente es completamente responsive y se adapta a:

- Desktop (1920px+)
- Tablet (768px - 1919px)
- Mobile (320px - 767px)

---

## 🔧 OPTIMIZACIONES:

- ✅ Shadows habilitadas solo en desktop
- ✅ Geometrías optimizadas (bajo poly count)
- ✅ Materiales con PBR para mejor performance
- ✅ Cleanup automático al desmontar componente
- ✅ Resize handler para responsive

---

## 📄 LICENCIA:

Código libre para uso personal y comercial.

---

**¿Dudas o problemas?** Revisa la consola del navegador (F12) para errores detallados.
