---
title: "Atlas de Psicología: una guía no oficial del departamento"
date: 2026-12-13
description: "Sitio estudiantil no oficial que reúne cada día el profesorado, los cursos, los anuncios y la información del campus del Departamento de Psicología de la Universidad Nacional de Taiwán."
slug: ntu-psych-atlas
keywords:
- "Psicología"
- "Universidad Nacional de Taiwán"
- "Departamento de Psicología"
- "no oficial"
- profesorado
- cursos
coverAlt: "Página de inicio del Atlas de Psicología"
---
[Visitar el Atlas de Psicología](https://ntu-psych-atlas.pages.dev/es/) · [Código fuente en GitHub](https://github.com/chunyunglo/ntu-psych-atlas)

El Atlas de Psicología de la Universidad Nacional de Taiwán es un sitio no oficial que desarrollo y mantengo de forma independiente. Su objetivo es que estudiantes y aspirantes encuentren en un solo lugar información completa sobre el Departamento de Psicología, sin tener que ir y venir entre el sitio del departamento, el catálogo de cursos y las páginas de las distintas oficinas de la universidad. Es un proyecto estudiantil sin vinculación con el departamento, cuyo sitio oficial sigue siendo la fuente de referencia.

## Por qué lo creé

La información del departamento está repartida entre muchos sitios: el profesorado y los anuncios figuran en el sitio del departamento, la oferta de cursos en el catálogo, las asignaturas obligatorias en la oficina de asuntos académicos, y las becas y los eventos en las páginas de otras unidades. Para planificar los estudios, buscar dirección académica o preparar una solicitud de posgrado, a menudo hay que abrir varios de estos sitios a la vez.

## Qué ofrece el sitio

- **Profesorado**: todo el profesorado organizado por área de investigación, con sus intereses, laboratorios y cursos impartidos.
- **Cursos e itinerarios**: la oferta de cursos actual, las asignaturas obligatorias de cada promoción y de los programas de posgrado, e itinerarios que van de los fundamentos comunes a los proyectos avanzados de cada área.
- **Noticias y anuncios**: anuncios, conferencias y reconocimientos del departamento, con sus categorías oficiales y sus títulos originales.
- **Información del campus**: el tablón de anuncios de la universidad, las noticias de la Facultad de Ciencias, las becas y las fechas límite más importantes.
- **Sitio multilingüe**: las páginas están disponibles en chino, en inglés y en otros idiomas, entre ellos el español.

![Página de cursos e itinerarios](paths.jpg)

## Cómo funciona

El sitio se actualiza sin mantenimiento manual. Unos rastreadores en Python recogen cada día el sitio del departamento, el catálogo de cursos y los anuncios del campus. Cuando los datos superan las pruebas automáticas, se genera un sitio estático que los flujos programados de GitHub Actions despliegan en Cloudflare Pages. Los datos de cursos y asignaturas obligatorias se renuevan cada semana. El sitio también está optimizado para los buscadores, con una página propia para cada docente y cada área de investigación.

## Tecnologías

Python, GitHub Actions, Cloudflare Pages, generación de sitios estáticos, extracción de datos web y datos estructurados (Schema.org).
