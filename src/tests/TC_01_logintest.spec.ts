import { test, expect } from '@playwright/test';
import Login from '../capabilities/login/login';

test('TC_01_login test', async ({ page }) => {
  const login = new Login(page);
  await login.logIntoApplication();
});
