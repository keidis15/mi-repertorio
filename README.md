## Desafío - Mi Repertorio 🎸
Este proyecto es una aplicación web tipo CRUD desarrollada para la escuela de música "E-Sueño". Permite gestionar un repertorio de canciones, facilitando la organización de las presentaciones en vivo de los estudiantes.

## 👥 Integrante
  Keidis Suarez

## 🛠️ Tecnologías Utilizadas

-Backend: Node.js y Express Js.
-Persistencia: Módulo File System (fs) con almacenamiento en JSON local.
-Frontend: HTML, JavaScript y Axios (proporcionado en el material de apoyo).

## 📂 Estructura del Proyecto
Basado en las mejores prácticas de separación de responsabilidades:

DESAFIO-MI-REPERTORIO/
├── client/
│   └── index.html      # Interfaz de usuario
├── server/
│   ├── index.js        # Lógica del servidor y API
│   └── repertorio.json  # Base de datos local (JSON)
├── .gitignore          # Archivos excluidos (node_modules)
└── package.json        # Dependencias y scripts


## 🚀 Requerimientos Implementados
El servidor disponibiliza las siguientes funcionalidades requeridas:

1- Servidor Express: Funcionando en el puerto 3000.

2- Ruta Raíz (/): Entrega la página web principal mediante una consulta GET.

3- API REST de Canciones:

   GET /canciones: Devuelve la lista completa de canciones registradas.
   POST /canciones: Agrega una nueva canción al archivo repertorio.json procesando el payload enviado.
   PUT /canciones/:id: Edita una canción existente identificada por su parámetro en la URL.
   DELETE /canciones/:id: Elimina una canción del repertorio basada en su ID.

## 🔧 Instalación y Ejecución
Clona el repositorio o descomprime el archivo.

Ve a la carpeta del servidor:

Bash
cd server

Instala las dependencias:
Bash
npm install

Inicia el servidor:
Bash
node index.js

Abre en tu navegador: http://localhost:3000