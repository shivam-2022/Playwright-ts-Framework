import{Given,When,Then} from "@cucumber/cucumber"
import { LoginPage } from "../../pages/login.page";
import { ENV } from "../../config/env";
import { Logger } from "../../utils/logger";
import { loginData } from "../../utils/testData";

let loginPage:LoginPage
       
         Given('user is on login page', async function () {
            Logger.info("Open login page")
           loginPage = new LoginPage(this.page)
           await loginPage.navigation(ENV.baseURL)
           
         });

       
         When('user enters username {string} and password {string}', async function (username, password) {
            Logger.info("Enter the credentials")
           await loginPage.login(username,password);
         });
       
  
         Then('user should see results {string}', function (result) {
            Logger.info(`Open login page is ${result}`)
         });

          When('user logs in with testdata', async function () {

            for(const data of loginData){
                Logger.info(`Entered the credential ${data.username,data.password}`)
                await loginPage.login(data.username,data.password);
            }
           
         });
       