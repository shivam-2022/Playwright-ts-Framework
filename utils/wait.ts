import {Page,Locator} from '@playwright/test';


export class waitHelper{


    static async waitforVisibility(selector:Locator){
        await selector.waitFor({state:'visible'});
    }

    
    static async waitforHidden(page:Page,selector:string){
        await page.waitForSelector(selector,{state:'hidden'});
    }

    
    static async waitforAttach(page:Page,selector:string){
        await page.waitForSelector(selector,{state:'attached'});
    }

    
    static async waitforNavigation(page:Page){
        await page.waitForLoadState('networkidle');
    }

    static async staticWait(ms: number){
        await new Promise(res=> setTimeout(res,ms));
    }
}