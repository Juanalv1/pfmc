# Prompt para Claude Code: E-commerce Demo - Perfumes Macedon

## Contexto del Proyecto
Necesito crear una página web demo profesional para **Perfumes Macedon** (@perfumesmacedon en Instagram), una tienda de perfumes originales que actualmente vende por redes sociales y quiero mostrarles cómo se vería su tienda online.

## Información de la Tienda

**Nombre:** Perfumes Macedon  
**Slogan:** "Perfumes originales | Diseñador y Árabes"  
**Tagline secundario:** "Pernales al mayor y al detal"

**Características del negocio:**
- Perfumes 100% originales
- Ventas al Mayor y Detal
- Envíos a nivel nacional 
- Tienda física con 23 años en el mercado
- 105k seguidores en Instagram
- Marcas destacadas: Tommy Hilfiger, Versace, Carolina Herrera, Dumont (Set Nitro)

**Identidad visual:**
- Colores principales: Dorado/oro (#D4AF37, #C5A572) y negro (#000000, #1a1a1a)
- Estilo: Elegante, premium, sofisticado
- Logo: Símbolo tipo corona/emblema en dorado con forma de "M"

## Requisitos Técnicos

**Stack tecnológico:**
- React con Vite
- Tailwind CSS para estilos
- React Router para navegación
- Lucide React para iconos
- Responsive design (mobile-first)

## Estructura de la Página

### 1. Header/Navbar
- Logo de Perfumes Macedon (puedes usar el símbolo M estilizado o texto)
- Menú de navegación: Inicio | Catálogo | Mayoristas | Contacto
- Iconos: Carrito de compras, cuenta de usuario
- Botón de WhatsApp visible
- Sticky header al hacer scroll

### 2. Hero Section
- Imagen de fondo elegante con perfumes (usa placeholder de alta calidad)
- Título principal: "Perfumes Originales de Diseñador"
- Subtítulo: "23 años de experiencia en fragancias premium"
- CTA buttons: "Ver Catálogo" y "Comprar al Mayor"
- Badge destacado: "100% Originales"

### 3. Sección de Ventajas/Features
Usar iconos y destacar:
- ✓ 100% Perfumes Originales
- ✓ Envíos Nacionales 
- ✓ Precios al Mayor y Detal
- ✓ 23 Años de Experiencia
- ✓ Tienda Física Disponible

### 4. Catálogo de Productos (Grid)
Crear un grid responsive con al menos 8-12 productos de ejemplo:

**Productos de ejemplo (usar imágenes placeholder realistas):**

**Para Hombre:**
1. **Versace Eros** - $85 - Fragancia fresca y amaderada
2. **Carolina Herrera 212 VIP Men** - $95 - Explosivo y masculino
3. **Tommy Hilfiger Impact** - $75 - Aromático y especiado
4. **Paco Rabanne 1 Million** - $90 - Intenso y seductor
5. **Hugo Boss Bottled** - $80 - Clásico y elegante
6. **Dior Sauvage** - $110 - Magnético y sensual

**Para Mujer:**
7. **Carolina Herrera Good Girl** - $120 - Femenino y audaz
8. **Versace Bright Crystal** - $90 - Floral y frutal
9. **Paco Rabanne Olympea** - $95 - Oriental y cautivador
10. **Viktor & Rolf Flowerbomb** - $115 - Floral explosivo
11. **Lancome La Vie Est Belle** - $105 - Dulce y sofisticado
12. **Chanel Coco Mademoiselle** - $130 - Elegante y moderno

**Cada tarjeta de producto debe incluir:**
- Imagen del perfume (placeholder elegante)
- Nombre de la marca y producto
- Precio en dólares
- Breve descripción (2-3 palabras)
- Botón "Agregar al carrito" con hover effect
- Badge "Original" en esquina
- Hover effect: elevación y cambio de sombra

### 5. Sección "Compras al Mayor"
- Título: "¿Compras al Mayor?"
- Descripción breve de beneficios para mayoristas
- Descuentos especiales para volumen
- CTA: "Solicitar Catálogo Mayorista"
- Fondo con gradiente dorado/negro

### 6. Sección de Marcas
- Grid con logos de marcas principales (usar texto estilizado):
  - Carolina Herrera
  - Versace
  - Tommy Hilfiger
  - Paco Rabanne
  - Dior
  - Hugo Boss
  - Chanel
  - Lancome

### 7. Testimonios/Confianza
- Destacar "105K+ Seguidores en Instagram"
- "23 Años de Experiencia"
- "Miles de Clientes Satisfechos"
- Iconos de redes sociales

### 8. Contacto/CTA Final
- Información de contacto
- Botón grande de WhatsApp
- Link a Instagram
- Formulario simple de contacto
- Mapa o dirección de tienda física (placeholder)

### 9. Footer
- Logo
- Enlaces rápidos
- Redes sociales (Instagram destacado)
- Métodos de pago aceptados (iconos)
- Copyright
- Política de privacidad y términos

## Funcionalidades del Carrito

### Sistema de Carrito de Compras:
- Agregar productos al carrito
- Ver total acumulado
- Contador de items en el carrito
- Modal o página de carrito con:
  - Lista de productos seleccionados
  - Cantidad ajustable (+/-)
  - Subtotal por producto
  - Total general
  - Botón "Proceder a WhatsApp" que genere mensaje automático

### Mensaje de WhatsApp automático:
Al hacer checkout, generar URL de WhatsApp con mensaje pre-llenado:
```
Hola! Me interesan los siguientes productos de su tienda:
[Lista de productos con cantidades y precios]
Total: $XXX
```

## Diseño y Estética

### Paleta de colores:
```css
/* Primarios */
--gold-primary: #D4AF37;
--gold-light: #F4E5C2;
--gold-dark: #B8941F;

/* Secundarios */
--black: #000000;
--dark-gray: #1a1a1a;
--medium-gray: #333333;

/* Acentos */
--white: #FFFFFF;
--cream: #FAF7F2;
```

### Tipografía:
- Headings: Playfair Display o Cormorant (elegante, serif)
- Body: Inter o Montserrat (moderna, sans-serif)

### Efectos y animaciones:
- Transiciones suaves (0.3s ease)
- Hover effects en productos (scale 1.05)
- Fade-in animations al hacer scroll
- Botones con gradientes dorados
- Sombras sutiles para dar profundidad

## Detalles Importantes

1. **Responsive Design:** Debe verse perfecto en móvil, tablet y desktop
2. **Performance:** Optimizar imágenes, lazy loading
3. **UX:** Navegación intuitiva, CTAs claros
4. **Profesionalismo:** Diseño que inspire confianza y lujo
5. **Call-to-Actions evidentes:** WhatsApp, Instagram, Carrito

## Imágenes
- Usar placeholders de Unsplash relacionados con perfumes de lujo
- Buscar: "luxury perfume", "designer fragrance", "perfume bottle gold"
- Mantener consistencia en estilo fotográfico

## Entregables Finales

1. Proyecto React completo y funcional
2. Código limpio y comentado
3. README con instrucciones de instalación
4. Responsive en todos los breakpoints
5. Carrito funcional que redirija a WhatsApp

## Objetivo del Demo
Esta página servirá como demo para mostrarle al dueño de @perfumesmacedon cómo se vería su tienda online profesional, con el objetivo de convertirlos en cliente para desarrollar su e-commerce real.

**Debe impresionar visualmente y mostrar funcionalidad real del carrito.**

---

## Instrucciones para Claude Code:

Por favor, crea este proyecto completo siguiendo todas las especificaciones. Prioriza:
1. Diseño elegante y premium acorde a la marca
2. Funcionalidad completa del carrito
3. Responsive design impecable
4. Detalles visuales que destaquen (animaciones, gradientes, sombras)

¡Comienza a construir este e-commerce demo profesional!
