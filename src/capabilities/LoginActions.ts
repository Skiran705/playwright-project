import WebActions from '../helpers/ui/WebActions';
import config from '../config/application-config.json';
import { Locator } from '@playwright/test';
import locators from '../locators/login.locators.json';

export default class LoginActions extends WebActions {
  constructor(page: any) {
    super(page);
  }

  async login(data: { username: string; password: string }) {
    const envObj = (process.env.ENVIRONMENT || 'development') as keyof typeof config;
    const url: string = config?.[envObj]?.['webUrl'] || '';
    if (url) await this.naviageToUrl(url);

    // Use locator values from JSON. WebActions methods should accept locator descriptors or selectors.
    await this.fillData(locators.usernameInput, data.username);
    await this.fillData(locators.passwordInput, data.password);
    await this.clickElement(locators.loginButton);
  }
}
