import { test, expect } from '@playwright/test';
import HRMTABNavigation from '../capabilities/HRMTABNavigation';
import Login from '../capabilities/login/login';

test('TC_02_HRMNavigationTab test', async ({ page }) => {
  const login = new Login(page);
  await login.logIntoApplication();
 
  const HRMNavigation = new HRMTABNavigation(page);
  await HRMNavigation.navigateToTab("leaveLink")
  
})

