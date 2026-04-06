import {Page} from '@playwright/test';

export class global {
    constructor(public page : Page)
    {
        this.page = page;
    }

    //********Test Data*********/
    public url : string = "https://ctcorphyd.com/SureshIT/login.php";
    public username : string = "sureshit";
    public password : string = "sureshit";
    public emp_fn : string = "cheruvu";
    public emp_ln : string = "yuvaraju";

    //*********Objects / Elements*********/

    public textbox_loginname = "//input[@name='txtUserName']";
    public textbox_password = "//input[@name='txtPassword']";
    public button_login = "//input[@name='Submit']";
    public link_logout = "//a[text()='Logout']";
    public frame_empinfo = "iframe[name='rightMenu']";
    public button_add = "//input[@value='Add']";
    public textbox_fn = "//inpu[@name='txtEmpFirstName']";
    public testbox_ln = "//input[@name='txtEmpLastName']";
    public button_save = "//input[@id='btnEdit']";
}