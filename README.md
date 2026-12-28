# DevOps Capstone Project
End-to-end CI/CD pipeline for a Node.js web application.

## Tech Stack
Git, GitHub, Jenkins, Docker, Docker Hub, AWS EC2 (Ubuntu),
Prometheus, Grafana, Node Exporter, cAdvisor, Bash, Cron

## Run Locally
```
git clone https://github.com/allzonenaren-arch/devops-capstone.git
cd devops-capstone
docker build -t devops-capstone-app .
docker run -d -p 3000:8081 devops-capstone-app
```
Open http://localhost:3000

## CI/CD Flow
GitHub push → Jenkins (install, test) → Docker build →
Docker Hub push → SSH deploy to app server → health check

## Monitoring
```
cd monitoring
docker compose up -d
```
Prometheus: port 9090, Grafana: port 3001

## Backup
`Scripts/backup.sh` runs daily through cron: it backs up container
logs, clears the live log and deletes backups older than 7 days.
