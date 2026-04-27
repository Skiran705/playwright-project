import WebActions from "../helpers/ui/WebActions";
import locators from '../locators/hrmTabNavigation.locators.json'

export default class HRMTABNavigation extends WebActions {
  constructor(page:any){
    super(page)
  }

  // Click a tab by locator key from src/locators/hrmTabNavigation.locators.json
  // Accepts dynamic input and uses locator references only (per rules.md)
  async clickTab(tabKey: string){
    const locatorObj = (locators as any)[tabKey]
    if(!locatorObj) throw new Error(`Locator for '${tabKey}' not found in hrmTabNavigation.locators.json`)
    await this.clickElement(locatorObj)
  }

  // Convenience: navigate to a named tab using the key (e.g., 'adminLink')
  async navigateToTab(tabKey: string){
    await this.clickTab(tabKey)
  }
}
