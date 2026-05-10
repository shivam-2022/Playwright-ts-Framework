import {Before,After} from '@cucumber/cucumber';
import { BrowserManager } from './browserManager';
import { ENV } from '../config/env';


Before(async function() {
    const page = await BrowserManager.getPage(ENV.browser);
    this.page = page;
});

After(async function(scenario){


    if(scenario.result?.status=='FAILED'){
        await this.page.screenshot({path:`reports/${scenario.pickle.name}.png`});
    }

    await this.page.close(); 
})