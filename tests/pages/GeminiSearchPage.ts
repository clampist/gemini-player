import { expect, Page, TestInfo } from '@playwright/test';
import { selectors } from '../data/selectors';
import { UiTimeouts } from '../data/testData';
import { BasePage } from './BasePage';

export class GeminiSearchPage extends BasePage {
  constructor(page: Page, testInfo?: TestInfo) {
    super(page, testInfo);
  }

  async open() {
    await this.goto('/search');
  }

  async expectEmptyState() {
    const emptyState = this.page.getByText(selectors.search.emptyStateText, { exact: true });
    await expect(emptyState).toBeVisible({ timeout: UiTimeouts.long });
    await this.log('Confirmed empty state on search page');
  }

  async searchFor(query: string) {
    const searchInput = this.page.locator(selectors.search.input);
    await expect(searchInput).toBeVisible({ timeout: UiTimeouts.long });
    await searchInput.fill(query);
    await this.log(`Searched for: ${query}`);
  }

  async expectProgressBar() {
    const progressBar = this.page.locator(selectors.search.progressBar);
    await expect(progressBar).toBeVisible({ timeout: UiTimeouts.medium });
    await this.log('Progress bar is visible');
  }
}

