import { allure } from 'allure-playwright';

export async function setAllureSuite(
    suiteName: string
): Promise<void> {

    await allure.suite(suiteName);
}