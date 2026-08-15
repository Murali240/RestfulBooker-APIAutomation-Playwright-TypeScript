import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

export function createAllureEnvironment(): void {

    const allureResultsPath =
        path.join(process.cwd(), 'allure-results');

    if (!fs.existsSync(allureResultsPath)) {
        fs.mkdirSync(allureResultsPath, {
            recursive: true
        });
    }

    let nodeVersion = 'Unknown';

    try {
        nodeVersion =
            execSync('node -v')
                .toString()
                .trim();
    } catch {
        nodeVersion = 'Unknown';
    }

    const environmentContent = `
Environment=QA
Framework=Playwright
Language=TypeScript
API=Restful Booker
Browser=API / Request
Node Version=${nodeVersion}
Test Runner=Playwright Test
Reporting=Allure
`.trim();

    fs.writeFileSync(
        path.join(
            allureResultsPath,
            'environment.properties'
        ),
        environmentContent
    );
}