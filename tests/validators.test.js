import test from 'node:test';
import assert from 'node:assert/strict';
import { validatePayload } from '../netlify/functions/validators.mjs';
test('medicine mode rejected',()=>assert.equal(validatePayload({mode:'medicine',images:[]}).code,'MODE_NOT_ALLOWED'));
test('invalid mode rejected',()=>assert.equal(validatePayload({mode:'x',images:[]}).code,'BAD_REQUEST'));
