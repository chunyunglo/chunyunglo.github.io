---
title: Labmap
description: "Labmap ayuda a quienes solicitan un posgrado o buscan dirección académica o un intercambio a planificar una cadena de presentaciones, desde una persona del profesorado que ya conocen hasta el tema de investigación, la institución o la región que les interesa. Combina los registros de coautoría de OpenAlex con los datos de mentoría de Academic Family Tree, y cada vínculo incluye pruebas que se pueden comprobar."
weight: 1
status: available
tagline: "Partir de alguien que ya conoces para encontrar el camino hacia el laboratorio al que quieres llegar"
summary: "Labmap ayuda a quienes solicitan un posgrado o buscan dirección académica o un intercambio a planificar una cadena de presentaciones, desde una persona del profesorado que ya conocen hasta el tema de investigación, la institución o la región que les interesa. Combina los registros de coautoría de OpenAlex con los datos de mentoría de Academic Family Tree, y cada vínculo incluye pruebas que se pueden comprobar."
features:
- "**Planificación de rutas**: a partir de una persona del profesorado, Labmap pasa por los temas, instituciones o regiones elegidos, propone rutas de presentación probables y evalúa cada una según su eslabón más débil."
- "**Pruebas comprobables**: cada vínculo muestra en qué se basa, por ejemplo, el número de artículos conjuntos y el año del más reciente, una relación de dirección académica o una institución compartida."
- "**Mapa de investigadores**: busca a cualquier investigador para ver en un mapa su mentoría, sus coautorías y su trayectoria."
- "**Búsqueda de dirección académica**: filtra por índice h, años en la institución actual y publicaciones recientes para encontrar profesorado nuevo que quizá esté incorporando a sus primeros estudiantes."
privacy: "Los resultados y los datos en caché se guardan en tu Mac. La traducción de palabras clave se realiza con el modelo de Apple en el dispositivo o con un modelo local de Ollama, y nunca se envía a servicios externos."
note: "Los resultados son pistas, no garantías: los nombres repetidos, las afiliaciones desactualizadas y las lagunas en los datos de mentoría pueden afectar a la precisión. Sin una clave de API de OpenAlex, todas las personas de una misma red comparten un límite diario de consultas; se puede obtener una clave gratuita en openalex.org."
requires: "Mac con chip de Apple (M1 o posterior), macOS 13 o posterior, conexión a internet para las consultas; no es compatible con Mac con procesador Intel"
version: '0.3'
size: "107 MB"
downloadUrl: "https://github.com/chunyunglo/chunyunglo.github.io/releases/download/labmap-v0.3/Labmap-0.3-arm64.dmg"
file: Labmap-0.3-arm64.dmg
sha256: 60a8d77aa558991bd3bd08a7b955de95d1ab42a30e3dea526741b5fc72e9f273
anchor: labmap
competition:
  need: "Al solicitar un posgrado, buscar dirección académica o planear un intercambio, los estudiantes suelen conocer solo a una o dos personas del profesorado y les cuesta ver cómo llegar al laboratorio deseado a través de ellas. La mayoría de las herramientas responden a «¿dónde está esta persona o este artículo?», pero no a «¿qué cadena de presentaciones parte de alguien que conozco?»."
  alternatives:
  - name: "Google Scholar, Semantic Scholar, OpenAlex"
    strength: "Registros completos de artículos y autores, con búsqueda y análisis de citas muy prácticos."
    gap: "Permiten encontrar coautorías, pero no combinan mentoría, coautoría e instituciones en rutas de presentación comparables."
  - name: "ResearchRabbit, Connected Papers"
    strength: "Redes visuales de publicaciones relacionadas, adecuadas para explorar un campo."
    gap: "Su objetivo es encontrar artículos, no planificar el contacto entre personas."
  - name: "Academic Family Tree (antes Neurotree)"
    strength: "Base de datos de mentoría mantenida por voluntarios que muestra el linaje académico de cada investigador."
    gap: "Se centra en consultar el linaje de una sola persona y no permite evaluar la solidez de una ruta completa."
  edge: "Labmap reúne en un mismo mapa los datos de mentoría, coautoría e instituciones. A partir de una persona del profesorado que ya conoces, planifica rutas hacia un tema, una institución o una región, evalúa cada una según su eslabón más débil y muestra las pruebas que respaldan cada conexión."
---
