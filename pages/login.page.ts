import {Page} from '@playwright/test';
import { BasePage } from './base.page';
import { waitHelper } from '../utils/wait';


export class LoginPage extends BasePage{
    constructor(page:Page){
        super(page);
    }

    async login(username:string,password:string){
        await waitHelper.waitforVisibility(
          this.page.getByRole("textbox", { name: "Username" }),
        );
        await this.page.getByRole("textbox", { name: "Username" }).fill(username);
        await this.page.getByRole("textbox", { name: "Username" }).press("Tab")
        await this.page.getByRole("textbox", { name: "Password" }).fill(password);
        await this.page.getByRole("textbox", { name: "Password" }).press("Tab");
        await this.page.getByRole('button', { name: 'Login' }).click();
    }
}