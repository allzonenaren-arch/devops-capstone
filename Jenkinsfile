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
                        ssh -o BatchMode=yes ubuntu@172.31.38.82 "hostname"
                    '''
                }
            }
        }
    }
}
