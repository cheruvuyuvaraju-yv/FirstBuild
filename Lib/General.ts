import { global } from "./Global";

export class general extends global{

//*******fuction / Re-usable components********/

// User Dedined Methods
async openApplication()
{
    await this.page.goto(this.url);
    console.log("Application Opened");
}
async login()
{
    await this.page.locator(this.textbox_loginname).fill(this.username);
    await this.page.locator(this.textbox_password).fill(this.password);
    await this.page.locator(this.button_login).click();
    console.log("Login Completed");
}

async logout()
{
    await this.page.locator(this.link_logout).click();
    console.log("Logout Completed");
    
}

async addEmployee()
{
   const frame = this.page.frameLocator(this.frame_empinfo);
    await frame.locator(this.button_add).click();
    await frame.locator(this.emp_fn);
    await frame.locator(this.emp_ln);
    await frame.locator(this.button_save).click();
}
}