# 🚚 EntregaApp · CV Temuco

**Aplicación web progresiva (PWA) para la rendición diaria de caja de los repartidores del Canal Detalle — Centro de Ventas Temuco.**

Reemplaza el proceso manual con calculadora por una herramienta digital que funciona desde el teléfono, disponible offline y con acceso directo desde la pantalla de inicio como una app nativa.

---

## ✨ Funcionalidades

### 📋 Rendición del día
- Ingreso guiado de todos los conceptos del cierre de ruta: suma de documentos, notas de crédito nulas, rechazos totales y parciales, boletas, facturas crédito y bonificaciones
- Cálculo automático del **Total Venta** y **Total Entregador** en tiempo real
- Barra inferior fija con estado de cuadratura (✓ Cuadra / ▲ Sobrante / ▼ Faltante)
- Soporte para múltiples cheques y transferencias con número de factura asociado
- Adjunto de comprobante fotográfico por cada pago (galería o cámara)
- Exportación como `.txt`, copia al portapapeles (WhatsApp) e impresión / PDF
- Nombre de archivo automático en formato `RUTA_DD-MM-YYYY`

### 📁 Historial
- Registro local de todas las rendiciones guardadas
- Filtro por ruta
- Carga de rendiciones anteriores para revisión o corrección
- Indicador de cuadratura por registro

### 💰 Comisiones
- Cálculo automático de comisión: **2% sobre venta neta (Total Venta ÷ 1.19)**
- Período de comisión: del día **21 al 20** del mes siguiente
- Vista del período actual con monto acumulado destacado
- Historial de todos los períodos disponibles con detalle día a día
- Recálculo en tiempo real al guardar o eliminar rendiciones

---

## 🚀 Rutas configuradas

`3726` · `3729` · `3730` · `3731` · `3732` · `3733` · `3734` · `3735` · `3767` · `3768`

---

## 📱 Instalación como app en el teléfono

**Android (Chrome):**
1. Abre la URL de la app en Chrome
2. Toca el banner "Instalar app" o ve al menú (⋮) → "Añadir a pantalla de inicio"

**iPhone (Safari):**
1. Abre la URL en Safari
2. Toca el botón compartir (□↑)
3. Selecciona "Añadir a pantalla de inicio"

Una vez instalada, funciona **sin conexión a internet** gracias al Service Worker integrado.

---

## 📂 Estructura de archivos

```
entregaapp/
├── Hoja_Del_Entregador.html   # Aplicación principal
├── manifest.json              # Configuración PWA (nombre, ícono, colores)
├── sw.js                      # Service Worker (modo offline)
├── logo.png                   # Ícono de la app
└── README.md                  # Este archivo
```

---

## 🔧 Tecnología

- **HTML5 + CSS3 + JavaScript vanilla** — sin dependencias externas ni frameworks
- **localStorage** para persistencia local de rendiciones y preferencias
- **PWA** (Progressive Web App) — instalable, offline-first, sin tienda de aplicaciones
- **Service Worker** con estrategia cache-first para funcionamiento sin red

---

## 📌 Notas importantes

- Los datos se guardan **localmente en el dispositivo** del repartidor. No se envían a ningún servidor.
- Las fotos de comprobantes se mantienen en memoria durante la sesión para el PDF, pero no se persisten en el historial (limitación de almacenamiento del navegador).
- Para sincronización entre dispositivos o acceso del supervisor, se requeriría integrar un backend en una versión futura.

---

## 🏢 Desarrollado para

**Canal Detalle · Centro de Ventas Temuco**  
Pre Venta — Rutas de reparto urbano

---

*Versión 1.0 · 2026*
