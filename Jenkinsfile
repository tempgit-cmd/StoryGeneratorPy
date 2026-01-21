pipeline {
    agent any
    
    environment {
        APP_NAME = 'random-story-generator'
        APP_PORT = '3000'
    }
    
    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out code...'
                checkout scm
            }
        }
        
        stage('Build & Deploy') {
            steps {
                echo 'Building and deploying Random Story Generator...'
                script {
                    // Stop existing containers
                    sh 'docker-compose down --remove-orphans || true'
                    
                    // Clean up old images
                    sh 'docker system prune -f || true'
                    
                    // Build and start
                    sh 'docker-compose up --build -d'
                    
                    // Wait for startup
                    sh 'sleep 30'
                }
            }
        }
        
        stage('Health Check') {
            steps {
                echo 'Performing health check...'
                script {
                    def healthCheckPassed = false
                    for (int i = 1; i <= 10; i++) {
                        try {
                            sh 'curl -f http://localhost:3000/health'
                            healthCheckPassed = true
                            break
                        } catch (Exception e) {
                            echo "Health check attempt ${i}/10 failed, retrying..."
                            sleep(10)
                        }
                    }
                    
                    if (!healthCheckPassed) {
                        sh 'docker-compose logs --tail=50'
                        error('Application health check failed')
                    }
                }
            }
        }
        
        stage('Verify Deployment') {
            steps {
                echo 'Verifying deployment...'
                sh 'curl -f http://localhost:3000/api/generate-story'
                echo 'Deployment verification successful!'
            }
        }
    }
    
    post {
        success {
            echo 'SUCCESS: Random Story Generator deployed successfully!'
            echo "Application is running on port ${APP_PORT}"
            echo "Access at: http://localhost:${APP_PORT}"
        }
        failure {
            echo 'FAILED: Deployment failed'
            sh 'docker-compose logs --tail=100 || true'
        }
        always {
            echo 'Cleaning up workspace...'
            // Keep containers running but clean workspace
        }
    }
}