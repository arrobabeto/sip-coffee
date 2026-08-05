# SIP Coffee Studio

Sitio web editorial de SIP Coffee Studio, una cafetería de especialidad en San Luis Potosí. La experiencia está construida con Astro y Tailwind CSS, y recibe el contenido editable mediante secciones tipadas de Orbitype CMS.

Repositorio: [arrobabeto/sip-coffee](https://github.com/arrobabeto/sip-coffee)

## Estado del proyecto

La página de inicio está implementada con 12 secciones responsivas, tipografías y recursos visuales locales. En desarrollo, `ORBITYPE_MOCK=true` sirve el contenido incluido en `src/lib/orbitype/sip-homepage-sections.mjs`; en producción, la misma composición debe publicarse en Orbitype antes de usar `ORBITYPE_MOCK=false`.

Antes del lanzamiento todavía se debe:

- validar domicilios, horarios, teléfono, correo, lote de café y enlaces externos marcados como `VALIDAR`;
- publicar y revisar el contenido en el proyecto correcto de Orbitype;
- configurar el dominio, las variables de entorno y la revalidación en Vercel;
- conectar un proveedor de correo si se habilita el formulario de contacto;
- comprobar caché CDN, SEO y analítica en un despliegue real.

No se debe presentar como información definitiva ningún dato marcado como `VALIDAR`.

## Stack y arquitectura

- Astro 7 con renderizado `server` o `static`.
- Tailwind CSS 4 y estilos globales propios de SIP.
- Orbitype CMS mediante su API SQL HTTP; no se usa un SDK en runtime.
- Zod para validar el contrato de cada sección.
- Playwright para pruebas end-to-end.
- Vercel como adaptador y destino de despliegue.
- JavaScript de cliente únicamente cuando una interacción lo requiere.

Las páginas editoriales entran por `src/pages/[...slug].astro`. La portada se compone desde JSON con los componentes `SectionSip*` registrados en `content-manifest.json`; cada componente tiene un sidecar `.schema.ts` y recibe contenido mediante props tipadas.

## Inicio rápido

Requisitos: Node 24.x y pnpm 11.

```bash
corepack enable
pnpm install
pnpm run setup
pnpm dev
```

Abre `http://localhost:4321`. La configuración de ejemplo usa el modo mock, por lo que no requiere credenciales de Orbitype.

## Configuración

`pnpm run setup` crea `.env` desde `.env.example` si todavía no existe. Los grupos principales son:

- `ORBITYPE_*`: lectura del CMS y credenciales de autoría local;
- `PUBLIC_*`: URL canónica, nombre, descripción e identidad pública;
- `REVALIDATE_SECRET`: invalidación segura del caché;
- `MAIL_*`: proveedor de correo para formularios;
- `FIGMA_*`: inspección de diseño local, nunca desplegada.

Las credenciales de Figma y de autoría de Orbitype son locales. No deben subirse al repositorio ni configurarse como variables públicas.

## Comandos

| Comando                 | Uso                                                              |
| ----------------------- | ---------------------------------------------------------------- |
| `pnpm dev`              | Inicia el servidor local en el puerto 4321.                      |
| `pnpm run build`        | Genera el build con el `RENDER_MODE` actual.                     |
| `pnpm run build:server` | Valida el build con renderizado bajo demanda.                    |
| `pnpm run build:static` | Valida el build prerenderizado.                                  |
| `pnpm run lint`         | Ejecuta ESLint sin permitir warnings.                            |
| `pnpm run typecheck`    | Ejecuta `astro check`.                                           |
| `pnpm run test:e2e`     | Ejecuta las pruebas Playwright.                                  |
| `pnpm run verify`       | Ejecuta la verificación completa exigida antes de integrar.      |
| `pnpm run cms:install`  | Instala el esquema CMS desde una máquina autorizada.             |
| `pnpm run cms:migrate`  | Ejecuta migraciones aditivas del CMS.                            |
| `pnpm run cms:seed`     | Publica los datos semilla después de validar destino y respaldo. |

Las operaciones `cms:install`, `cms:migrate` y `cms:seed` son exclusivas de CLI. Nunca deben ejecutarse desde una ruta HTTP o una prueba E2E.

## Contenido de la portada

La composición actual incluye hero, pedidos, propuesta de valor, sucursales, origen del café, menú, espacio, comunidad, ubicaciones, preguntas frecuentes, cierre y footer. Los archivos relevantes son:

- `src/lib/orbitype/sip-homepage-sections.mjs`: contenido mock y payload publicable;
- `src/lib/sip-homepage-schemas.ts`: contratos Zod compartidos;
- `src/components/sections/SectionSip*.astro`: presentación de cada sección;
- `public/images/sip/`: imágenes optimizadas del proyecto;
- `public/fonts/`: tipografías alojadas localmente.

## Flujo de ramas

- `main`: versión integrada y apta para despliegue.
- `develop`: base del trabajo cotidiano.
- ramas de cambio: se crean desde `develop` y regresan mediante pull request.

## Documentación técnica

| Documento                                                      | Contenido                                                    |
| -------------------------------------------------------------- | ------------------------------------------------------------ |
| [docs/00-TEMPLATE-BLUEPRINT.md](docs/00-TEMPLATE-BLUEPRINT.md) | Arquitectura heredada y contrato normativo de Orbitype.      |
| [docs/01-orbitype-cms.md](docs/01-orbitype-cms.md)             | Operación del CMS.                                           |
| [docs/02-sections-cookbook.md](docs/02-sections-cookbook.md)   | Creación y contrato de secciones.                            |
| [docs/03-deployment.md](docs/03-deployment.md)                 | Despliegue, modos de renderizado y revalidación.             |
| [docs/preview-promote.md](docs/preview-promote.md)             | Validación de preview, promoción y rollback.                 |
| [docs/vercel-linking.md](docs/vercel-linking.md)               | Vinculación reproducible con Vercel.                         |
| [docs/DEVIATIONS.md](docs/DEVIATIONS.md)                       | Decisiones y diferencias verificadas del template de origen. |
| `docs/adr/`                                                    | Registros de decisiones de arquitectura.                     |

## Licencia

Propietaria.
