import {test} from '@playwright/test';
import { general } from '../Lib/General';

test('TC001', async({page})=>{

//********Actual Test Script steps********/

const obj = new general(page)
await obj.openApplication();
await obj.login();
await obj.logout();
})