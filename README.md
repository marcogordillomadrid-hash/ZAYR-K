# ZAYR-K

Repositorio técnico y documentación del proyecto ZAYR-K: una tienda de dropshipping orientada al mercado español, con Base44 como plataforma principal.

> **Estado actual:** este repositorio contiene documentación de preparación. No contiene una aplicación independiente ni hay evidencia de que esté enlazado o sincronizado con una aplicación Base44. No añadas un segundo frontend/backend aquí sin confirmar primero cómo Base44 gestiona el código de la aplicación.

## Objetivo

Preparar una tienda funcional para España, validar productos virales y tendencias con potencial comercial, y priorizar herramientas gratuitas. El presupuesto inicial previsto es de **0 €**; cualquier coste, límite de plan, obligación legal o coste de proveedor debe verificarse antes de activar una función o lanzar ventas.

## Documentación

- [Arquitectura y alcance](docs/architecture.md)
- [Integración con Base44 y GitHub](docs/base44-github.md)
- [Contexto e instrucciones para agentes](AGENTS.md)

## Estructura

```text
.
├── AGENTS.md
├── README.md
├── .gitignore
└── docs/
    ├── architecture.md
    └── base44-github.md
```

Esta estructura es deliberadamente mínima: sirve como documentación de proyecto y no crea una aplicación que compita con Base44.

## Trabajo en el repositorio

- La rama predeterminada de GitHub es `main`.
- Revisa los cambios antes de incorporarlos y utiliza commits/PRs normales; no uses force push.
- No guardes credenciales ni datos personales de clientes en Git.
- Usa `.env.example` solo para nombres de variables ficticias, sin valores secretos. Los archivos `.env` están excluidos por `.gitignore`.

## Próximo paso

Conectar el repositorio desde la aplicación y el espacio de trabajo de Base44 siguiendo [la guía de integración](docs/base44-github.md). Antes de enlazar, identifica si la app es una app creada con Base44 CLI o una app del editor, confirma el plan y verifica que Base44 permite enlazar **este repositorio existente**. No crees un repositorio nuevo ni subas aquí código generado por Base44 hasta confirmar el flujo admitido y la compatibilidad del contenido.