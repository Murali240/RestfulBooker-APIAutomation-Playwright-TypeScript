/**
 * API Automation Logger
 *
 * Provides structured and readable logging for:
 * - Jenkins Console
 * - Local Terminal
 * - Playwright HTML Report
 * - Allure Report
 */

export class Logger {

    /**
     * Create a formatted log message with timestamp.
     */
    private static formatMessage(
        level: string,
        message: string
    ): string {

        const timestamp = new Date().toISOString();

        return `[${level}] ${timestamp} - ${message}`;
    }


    /**
     * Informational message.
     */
    static info(message: string): void {

        console.log(
            this.formatMessage('INFO', message)
        );
    }


    /**
     * API test execution step.
     */
    static step(stepName: string): void {

        console.log(
            this.formatMessage(
                'STEP',
                `Executing: ${stepName}`
            )
        );
    }


    /**
     * Successful operation.
     */
    static success(message: string): void {

        console.log(
            this.formatMessage(
                'SUCCESS',
                `✓ ${message}`
            )
        );
    }


    /**
     * Warning message.
     */
    static warn(message: string): void {

        console.warn(
            this.formatMessage(
                'WARN',
                message
            )
        );
    }


    /**
     * Error message.
     */
    static error(
        message: string,
        error?: unknown
    ): void {

        console.error(
            this.formatMessage(
                'ERROR',
                message
            )
        );

        if (error) {

            console.error(
                'Error details:',
                error
            );
        }
    }


    /**
     * Debug logging.
     *
     * Enabled only when:
     *
     * DEBUG=true
     */
    static debug(message: string): void {

        if (process.env.DEBUG === 'true') {

            console.log(
                this.formatMessage(
                    'DEBUG',
                    message
                )
            );
        }
    }


    /**
     * Print separator line.
     */
    static separator(): void {

        console.log(
            '='.repeat(80)
        );
    }


    /**
     * Mark beginning of a test.
     */
    static testStart(testName: string): void {

        this.separator();

        this.info(
            `▶ Starting Test: ${testName}`
        );

        this.separator();
    }


    /**
     * Mark successful completion of a test.
     */
    static testEnd(testName: string): void {

        this.separator();

        this.success(
            `Test Completed: ${testName}`
        );

        this.separator();
    }


    /**
     * Log API request information.
     */
    static request(
        method: string,
        endpoint: string
    ): void {

        this.info(
            `Request: ${method.toUpperCase()} ${endpoint}`
        );
    }


    /**
     * Log API response status.
     */
    static responseStatus(
        status: number
    ): void {

        this.info(
            `Response Status: ${status}`
        );
    }


    /**
     * Log API response time.
     */
    static responseTime(
        durationMs: number
    ): void {

        this.info(
            `Response Time: ${durationMs} ms`
        );
    }


    /**
     * Log response information.
     */
    static response(
        message: string
    ): void {

        this.info(
            `Response: ${message}`
        );
    }


    /**
     * Log assertion execution.
     */
    static assertion(
        message: string
    ): void {

        this.step(
            `Validating: ${message}`
        );
    }
}