import test from 'node:test';
import assert from 'node:assert/strict';
import {AUTH_SESSION_KEY,AUTH_SESSION_MS,readAuthSession,isAuthSessionExpired,startAuthSession,clearAuthSession} from '../src/authSession.js';

function memoryStorage(){const items=new Map();return {getItem:key=>items.get(key)||null,setItem:(key,value)=>items.set(key,value),removeItem:key=>items.delete(key)};}

test('login and signup sessions survive a new tab until expiry',()=>{
  const storage=memoryStorage();
  startAuthSession('poc-new',storage,1000);
  assert.equal(readAuthSession(storage,2000).userId,'poc-new');
  assert.equal(readAuthSession(storage,1000+AUTH_SESSION_MS),null);
  assert.equal(isAuthSessionExpired(storage,1000+AUTH_SESSION_MS),true);
  startAuthSession('poc-vip',storage,3000);
  assert.equal(readAuthSession(storage,4000).userId,'poc-vip');
  clearAuthSession(storage);
  assert.equal(storage.getItem(AUTH_SESSION_KEY),null);
  assert.equal(readAuthSession(storage,4000),null);
  assert.equal(isAuthSessionExpired(storage,4000),false);
});
