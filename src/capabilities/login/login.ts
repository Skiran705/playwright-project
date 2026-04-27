import WebActions from "../../helpers/ui/WebActions";
import config from "../../config/application-config.json";
import loginLocators from '../../locators/login.json'
import loginCred from '../../testdata/hrmLogin.testdata.json'

export default class Login extends WebActions{
    constructor(page:any){
        super(page);
    }
    async logIntoApplication(){
      let envObj  = process.env.ENVIRONMENT as keyof typeof config
      let url:string = config[envObj]['webUrl']
      await this.navigateToUrl(url)
      await this.fillData(loginLocators.username, loginCred.validCredentials.username)
      await this.fillData(loginLocators.password, loginCred.validCredentials.password)
      await this.clickElement(loginLocators.loginButton
      )
     }


}