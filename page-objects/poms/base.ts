import type { Page, Locator } from '@playwright/test';
export type NavigationWaitUntil = 'load' | 'domcontentloaded' | 'networkidle' | 'commit';
export type LoadWaitUntil = 'load' | 'domcontentloaded' | 'networkidle';

// 1. Remove 'declare'. 'abstract class' is fine if you want to enforce inheritance.
export abstract class BasePage {
    readonly page: Page;

    // 2. Add an actual body {} to your constructor
    constructor(page: Page) {
        this.page = page;
    }

    // 3. Provide actual implementations for your methods
    async open(path: string, options?: {
        waitUntil?: NavigationWaitUntil;
        timeout?: number;
    }): Promise<void> {
        await this.page.goto(path, { waitUntil: options?.waitUntil, timeout: options?.timeout });
    }

    async waitForPageLoad(state?: LoadWaitUntil): Promise<void> {
        await this.page.waitForLoadState(state);
    }

    async waitForNavigation(options?: {
        url?: string | RegExp;
        timeout?: number;
    }): Promise<void> {
        const urlPattern = options?.url ?? (()=> true);
        await this.page.waitForURL(urlPattern, {timeout:options?.timeout});
    }

    get currentUrl(): string {
        return this.page.url();
    }

    async getTitle(): Promise<string> {
        return await this.page.title();
    }

    async waitForElement(locator: Locator, options?: {
        timeout?: number,
        state?: 'visible' | 'hidden';
    }): Promise<void> {
        await locator.waitFor({ state: options?.state, timeout: options?.timeout });
    }
}