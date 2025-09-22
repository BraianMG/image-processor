# Image Processor

This service resizes images to 1024px and 800px using the Sharp library.

## Architecture

A modular, layer-oriented architecture is implemented. Entities are decoupled so that they do not depend on the persistence layer (database type) or the method of accessing it (ORM, driver, client, etc.).

### Modules

- App: The root module that imports and configures both the general API and the other modules.
- Health: The module for checking the application's status.
- Tasks: The module that encapsulates everything needed to manage tasks.
- Images: The module that encapsulates everything needed to manage images.
- Image Processor: The specialized module that encapsulates everything needed to process images.

### Layers

- Controller: Handles HTTP requests and responses.
- Service: Contains business logic.
- Repository: Handles interaction with the persistence layer.

### Technologies

- Node.js
- NestJS
- TypeScript
- Mongoose
- MongoDB
- Jest
- Sharp
- Supertest
- Docker
- Docker Compose

## Quick Start

1. Create an `.env` file based on the `.env.example` file and adjust the variables as needed.
2. Make sure you have `Docker` and `Docker Compose` installed on your computer.
3. In the project root, run the following command to build and launch the containers: `docker compose up -d --build`

### Test with Postman

1. Postman collection: [API Documentation.postman_collection.json](docs/API%20Documentation.postman_collection.json)
2. Development environment: [Development.postman_environment.json](docs/Development.postman_environment.json)


## For development

Create an `.env` file based on the `.env.example` file and adjust the variables as needed.

### Project setup

```bash
$ pnpm install --frozen-lockfile
```

### Start a local MongoDB instance (optional)

```bash
$ docker compose up -d 'database'
```

### Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

### Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Stay in touch

- Author - [Braian Gonzales](https://braiangonzales.vercel.app/)
- Email - [braian.gonzales77@gmail.com](mailto:braian.gonzales77@gmail.com)
- LinkedIn - [in/braiangonzales/](https://www.linkedin.com/in/braiangonzales/)
