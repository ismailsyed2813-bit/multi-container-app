# Dockerized Multi-Container Application Deployment on AWS

## Project Overview

This project demonstrates deployment of a Dockerized multi-container application using Node.js, PostgreSQL, and Nginx on AWS Cloud.

The application was containerized using Docker and managed locally using Docker Compose. Docker images were pushed to AWS Elastic Container Registry (ECR) and deployed on AWS EC2.

---

## Technologies Used

- Docker
- Docker Compose
- Node.js
- PostgreSQL
- Nginx
- AWS EC2
- AWS ECR
- Linux
- GitHub

---

## Project Architecture

User Browser
↓
Nginx Container
↓
Node.js Application
↓
PostgreSQL Database

---

## Folder Structure

```text
multi-container-app/
│
├── app/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
│
├── nginx/
│   └── default.conf
│
├── docker-compose.yml
└── README.md
```

---

## Local Setup

### Clone Repository

```bash
git clone <repo-url>
```

### Run Docker Compose

```bash
docker compose up --build
```

### Verify Containers

```bash
docker ps
```

### Open Application

```text
http://localhost
```

---

## AWS Deployment Steps

### Build Docker Image

```bash
docker build -t multi-container-app ./app
```

### Tag Docker Image

```bash
docker tag multi-container-app:latest ACCOUNT_ID.dkr.ecr.ap-south-1.amazonaws.com/multicontainer-app:latest
```

### Push Image to AWS ECR

```bash
docker push ACCOUNT_ID.dkr.ecr.ap-south-1.amazonaws.com/multicontainer-app:latest
```

### Pull Image on EC2

```bash
docker pull ACCOUNT_ID.dkr.ecr.ap-south-1.amazonaws.com/multicontainer-app:latest
```

### Run Container on EC2

```bash
docker run -d -p 80:3000 --name myapp ACCOUNT_ID.dkr.ecr.ap-south-1.amazonaws.com/multicontainer-app:latest
```

---

## Features

- Multi-container Docker setup
- PostgreSQL integration
- Nginx reverse proxy
- AWS cloud deployment
- Public URL accessibility
- Docker image management using ECR

---

## Screenshots

Add screenshots here.

Example:

### Local Docker Containers

<img width="100%" alt="docker" src="screenshots/docker-ps.png">

### AWS ECR Repository

<img width="100%" alt="ecr" src="screenshots/ecr.png">

### EC2 Deployment

<img width="100%" alt="ec2" src="screenshots/ec2.png">

---

## Future Improvements

- Full Docker Compose deployment on EC2
- HTTPS SSL configuration
- CI/CD pipeline using GitHub Actions
- ECS/Fargate deployment

---

## Author

Ismail Syed