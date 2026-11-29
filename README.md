# Del kit al impacto — Reto 04 · CoAfina 2026

Panel móvil de datos abiertos, transparencia financiera y flujo de jurado para la iniciativa educativa **600 kits para crear** de **Creative Commons Venezuela** con trabajo voluntario de estudiantes de la UCV (Hackathon CoAfina 2026).

**Enlace al video de la presentación en Youtube:** https://www.youtube.com/watch?v=S5EfuAKZMss

## Resumen de Datos Conciliados
- **Centro de Operaciones (Armado 100%):** Facultad de Ciencias — Universidad Central de Venezuela (UCV), Paseo Los Ilustres, Caracas.
- **Kits Armados:** 600
- **Kits Entregados:** 600 (Saldo en inventario: 0 al 14 de noviembre de 2026; corte del reto al 10 de octubre: 509 entregados y 91 pendientes).
- **Dibujos Recibidos:** 60+ (10 kits ampliados por asignar mediante jurado humano, sin primer ni último lugar).

### Distribución por Sede
| Sede / Refugio | Región | Fecha de Entrega | Kits Entregados |
|---|---|---|---:|
| Colegio Fe y Alegría Abraham Reyes (23 de Enero) | Caracas | Jueves 08 oct 2026 | 184 |
| Refugio Polideportivo José María Vargas (Maiquetía) | La Guaira | Sábado 03 oct 2026 | 171 |
| Refugio Colegio UEN República de Panamá | La Guaira | Sábado 03 oct 2026 | 129 |
| Refugio Iglesia Universal | La Guaira | Sábado 03 oct 2026 | 25 |
| Refugio Club Campo de Golf (Caraballeda) | La Guaira | Sábado 14 nov 2026 | 91 |
| **Total** | **Caracas y La Guaira** | **3 jornadas (Oct–Nov 2026)** | **600** |

### Transparencia Financiera (US$ 2.800 recaudados)
- **83,9% (2.348,25 USDT):** Compras locales verificadas (3,91 USDT de compra por kit).
- **9,3% (US$ 260):** Reservado para premios y siguiente etapa.
- **5,0% (US$ 140):** Conversión, cambio y comisiones.
- **1,8% (51,75 USDT):** Logística local.
- *Nota: porcentajes publicados sin auditoría externa. El trabajo voluntario de estudiantes de la UCV no está monetizado.*

## Arquitectura y Límite de Privacidad (3 Vistas)
1. **Panel Público (`index.html` + `data/entregas_publico.json` / `.csv`):** Muestra totales conciliados, mapa de localidades verificadas, foto real del kit, composición, transparencia financiera, línea del tiempo y operación voluntaria estudiantil UCV.
2. **Jurado (Prototipo):** Demostración abierta con 12 dibujos sintéticos anónimos (`DIB-S01` a `DIB-S12`), rúbrica de 3 criterios y bitácora trazable.
3. **Evaluar Dibujos Reales (Acceso Privado):** Acceso con usuario y clave para los 3 jurados designados y evaluación de los 25 dibujos reales anónimos (`private/dibujos/dib-r01.jpg` a `dib-r25.jpg`), con visor ampliado, guardado local por jurado y exportación de acta JSON/CSV.

> **Importante sobre privacidad en GitHub público:** si publicas el repositorio en modo público en GitHub, agrega `private/` a tu `.gitignore` para no subir los dibujos reales al repositorio público y úsalos únicamente en entorno local o repositorio privado durante la evaluación del jurado.

## Licencias
- **Código fuente:** Licencia MIT (`LICENSE`).
- **Datos abiertos (`data/entregas_publico.*`):** Creative Commons Atribución 4.0 Internacional (**CC BY 4.0**).
