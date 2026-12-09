import assert from 'node:assert/strict';
import test from 'node:test';
import { buildStarterCode, simulateStep } from '../src/engine.js';
test('rfid-campus-gate-controller converges toward target and emits board sketch', () => {
  const res = simulateStep({ x: 0, y: 0 }, 100, 60, 24);
  assert.ok(res.errorAfter < res.distBefore);
  assert.ok(buildStarterCode().includes('Arduino Uno + RC522'));
});
