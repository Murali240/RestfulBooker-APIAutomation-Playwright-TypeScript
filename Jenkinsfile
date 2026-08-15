pipeline {

    agent any

    stages {

        // ============================================================
        // INSTALL DEPENDENCIES
        // ============================================================

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }


        // ============================================================
        // PREPARE ENVIRONMENT
        // ============================================================

        stage('Prepare Environment') {
            steps {
                bat 'copy /Y .env.example .env'
            }
        }


        // ============================================================
        // CLEAN PREVIOUS REPORTS
        // ============================================================

        stage('Clean Previous Reports') {
            steps {
                bat 'if exist allure-results rmdir /S /Q allure-results'
                bat 'if exist allure-report rmdir /S /Q allure-report'
                bat 'if exist playwright-report rmdir /S /Q playwright-report'
                bat 'if exist test-results rmdir /S /Q test-results'
            }
        }


        // ============================================================
        // RUN API TESTS
        // ============================================================

        stage('Run API Tests') {
            steps {
                bat 'npx playwright test'
            }
        }


        // ============================================================
        // PUBLISH PLAYWRIGHT HTML REPORT
        // ============================================================

        stage('Publish Playwright HTML Report') {
            steps {
                archiveArtifacts(
                    artifacts: 'playwright-report/**',
                    allowEmptyArchive: true,
                    fingerprint: true
                )
            }
        }
    }


    // ================================================================
    // POST BUILD ACTIONS
    // ================================================================

    post {

        always {

            // Archive raw test results
            archiveArtifacts(
                artifacts: 'test-results/**',
                allowEmptyArchive: true,
                fingerprint: true
            )


            // Publish Allure results to Jenkins
            script {

                if (fileExists('allure-results')) {

                    allure(
                        includeProperties: false,
                        jdk: '',
                        results: [
                            [path: 'allure-results']
                        ]
                    )

                } else {

                    echo 'No allure-results directory found.'
                }
            }

            echo '=============================================='
            echo ' API AUTOMATION PIPELINE FINISHED'
            echo '=============================================='
        }


        success {

            echo '=============================================='
            echo ' API AUTOMATION BUILD SUCCESSFUL'
            echo ' All API tests passed.'
            echo '=============================================='
        }


        failure {

            echo '=============================================='
            echo ' API AUTOMATION BUILD FAILED'
            echo ' Please check Jenkins Console Output.'
            echo '=============================================='
        }
    }
}