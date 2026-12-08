import { loginCases } from './a-login.mjs';
import { checkoutCases } from './b-checkout.mjs';
import { orderCases } from './c-admin-order.mjs';

export const cases = [...loginCases, ...checkoutCases, ...orderCases];
export const aiCases = cases.filter((test) => test.source === 'AI');
export const studentCases = cases.filter((test) => test.source === 'Student');
export const activeCases = cases.filter((test) => !test.blocked);
export const studentId = '23120262';
export const sutSha = 'de0f48f5b40939692e7029943295d44788f617ea';
export const baseUrl = 'http://127.0.0.1:3000';
export const labDomain = 'example.test';
export const loginEmail = (test) =>
  (test.local ?? 'hw06-' + test.id.toLowerCase()) + '@' + (test.domain ?? labDomain);
export const memberEmail = (id) => 'hw06-' + id.toLowerCase() + '@' + labDomain;
export const adminEmail = 'hw06-admin@' + labDomain;
export const displayName = (test) => test.displayName ?? 'HW06 fixture ' + test.id;
export const defaultAddress = '12 Lê Lợi, Quận 1, TP.HCM';
