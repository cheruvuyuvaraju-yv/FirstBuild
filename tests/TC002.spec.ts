import {test} from '@playwright/test';
import { general} from '../Lib/General';

test('TC002', async({page})=>
{
const obj = new general(page)
await obj.openApplication();
await obj.login();
await obj.addEmployee();
await obj.logout();

})