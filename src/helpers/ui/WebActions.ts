import { Locator, Page } from '@playwright/test';
export default class WebActions{
    protected page:Page = null as any
    constructor(page: Page){
        this.page = page
    }
async navigateToUrl(url:string){
    try {
        await this.page.goto(url)
       console.log(`Navigated to ${url} successfully`)
    } catch (error){
        console.log(`Failed to navigate to ${url}: ${error}`)
    }
}
async clickElement(locatorObj: any){
    try {
        let element:Locator =  await this.getLocatorType(locatorObj)
        await element.click()
    }
    catch (error){
        console.log("error occurred while clicking element:"+locatorObj)
       
    }
 }
async fillData(locatorObj:any, data:string){
    try {
         let element:Locator = await this.getLocatorType(locatorObj)
        await element.waitFor({state:"visible", timeout:5000})
        await element.fill(data)
       //  await expect(data).toBeVisible({timeout:5000})
    }
    catch (error){
        console.log("error occurred while filling data in element: "+locatorObj+" with data: "
        + data)
            
    }
 }
 async getLocatorType(locatorObj: any) :Promise<Locator>{

    let locatorType:string = locatorObj["locatorType"].toLowerCase()
    let element = null as any
    switch (locatorType){
        case "getbyrole":
            element = this.page.getByRole(locatorObj["role"],{name:locatorObj["value"]})
            break
        case "getbylabel":
            element = this.page.getByLabel(locatorObj["value"])
            break
        case "getbyplaceholder":
            element = this.page.getByPlaceholder(locatorObj["value"])
            break
        case "getbytext":
            element = this.page.getByText(locatorObj["value"])
            break
        case "getbytestid":
            element = this.page.getByTestId(locatorObj["value"])
            break
        case "xpath":
            element = this.page.locator(locatorObj["value"])
            break
        case "css":
            element = this.page.locator(locatorObj["value"])
            break
        default:
            console.error("locator type not supported: "+locatorType)
            break
    }
        return element
 }

async customDropDown(loactorObj:any, value:string){
    try{

        let dropDownArrow: Locator = await this.getLocatorType(loactorObj)
        await dropDownArrow.click()
        let dropDownOption: Locator = await this.getLocatorType(value)
        await dropDownOption.click()

        }catch(error){
            console.error("unable to select value: "+value+ "from the dropdown: "+loactorObj)
            throw new Error("unable to select value: "+value+ "from the dropdown: "+loactorObj)
        }
    }
    
async fileUpload(loactorObj:any, filePath: any){
    try {
        let element: Locator =  await this.getLocatorType(loactorObj)
     //   await element.setInputFiles(filePath)
        if (filePath instanceof Array){
            await element.setInputFiles(filePath[0], filePath[1])
        }else{
            await element.setInputFiles(filePath)
        }
        }catch(error){
            console.error("error occurred while uploading file:"+filePath)
            //this will show on debug mode
            throw new Error("error occurred while uploading file:"+filePath)
            //this stop execution and show error in report
           
        }
}

async handleFileDownload(locatorObj:any, downloadPath: string){
    try {
        const downloadPromise = this.page.waitForEvent('download')
        //step 1: register the event
        await this.clickElement(locatorObj)
          //step 2: click the download button so it will fire the event   
        const download = await downloadPromise
        //step 3: save the downl`do`\playwright-ts-learning\src\tests\output
        await download.saveAs(`output/${download.suggestedFilename()}`)
       
        }catch(error){
            console.error("error occurred while downloading file:"+downloadPath)
            //this will show on debug mode
            throw new Error("error occurred while downloading file:"+downloadPath)
            //this stop execution and show error in report
           
        }
}

async handleNewTab(locatorObj:any, url: string){
    try {
        await this.navigateToUrl(url)
       
       //step 1: register the event for the new tab
        const popPromise = this.page.waitForEvent("popup")
        // step 2: click the element which will open the new tab
        let locator = await this.getLocatorType(locatorObj)
        await locator.click()
        // step 3: get the reference of the new tab
        let newTab = await popPromise
        await newTab.waitForLoadState()
        console.log("title of new tab: "+ await newTab.title())
        await newTab.close()
        }catch(error){
            console.error("error occurred while opening new Tab")
            //this will show on debug mode
            throw new Error("error occurred while opening new Tab")
            //this stop execution and show error in report
           
        }
}








}





