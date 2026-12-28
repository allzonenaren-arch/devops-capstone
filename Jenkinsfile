pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/allzonenaren-arch/devops-capstone.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t devops-capstone-app:latest .'
            }
        }

        stage('Docker Hub Push') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-credentials',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_TOKEN'
                )]) {
                    sh '''
                        echo "$DOCKER_TOKEN" | docker login -u "$DOCKER_USER" --password-stdin
                        docker tag devops-capstone-app:latest "$DOCKER_USER/devops-capstone-app:${BUILD_NUMBER}"
                        docker push "$DOCKER_USER/devops-capstone-app:${BUILD_NUMBER}"
                        docker logout
                    '''
                }
            }
        }

        stage('Test App Server SSH') {
            steps {
                sshagent(['app-server-ssh']) {
                    sh '''
                        ssh -o BatchMode=yes ubuntu@172.31.38.82 \
                "sudo docker pull allzonenaren/devops-capstone-app:${BUILD_NUMBER} && \
                 sudo docker rm -f devops-capstone-container || true"
                    '''
                }
            }
        }
       stage('Deploy to App Server') {
    steps {
        sshagent(['app-server-ssh']) {
            sh '''
                IMAGE="allzonenaren/devops-capstone-app:${BUILD_NUMBER}"

                ssh -o BatchMode=yes ubuntu@172.31.38.82 \
                    bash -se -- "$IMAGE" <<'REMOTE'
set -e

IMAGE="$1"

echo "Pulling Docker image..."
sudo docker pull "$IMAGE"

echo "Removing previous container..."
sudo docker rm -f devops-capstone-container 2>/dev/null || true

echo "Starting new container..."
sudo docker run -d \
    --name devops-capstone-container \
    --restart unless-stopped \
    -p 3000:8081 \
    "$IMAGE"

echo "Checking application..."
for i in 1 2 3 4 5; do
    if curl -fsS http://localhost:3000/ >/dev/null; then
        echo "Deployment successful!"
        exit 0
    fi
    sleep 2
done

echo "Application health check failed!"
sudo docker logs --tail 30 devops-capstone-container
exit 1
REMOTE
            '''
        }
    }
} 
    }
}
