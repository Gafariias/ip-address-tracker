import { describe, expect, it } from 'vitest';
import validateQuery from './validadeQuery';

const validQueries = [
  ['8.8.8.8', 'ipv4', '8.8.8.8'],
  [' 8.8.8.8 ', 'ipv4', '8.8.8.8'],
  ['http://8.8.8.8:443/path', 'ipv4', '8.8.8.8'],
  ['::1', 'ipv6', '::1'],
  ['http://[::1]:8080', 'ipv6', '::1'],
  ['2001:0db8:0000:0000:0000:0000:0000:0001', 'ipv6', '2001:db8::1'],
  ['google.com', 'domain', 'google.com'],
  ['https://google.com/maps', 'domain', 'google.com'],
  ['HTTPSTATUS.IO', 'domain', 'httpstatus.io'],
  ['www.google.com.', 'domain', 'www.google.com'],
  ['münchen.de', 'domain', 'xn--mnchen-3ya.de'],
];

const invalidQueries = [
  ['', 'empty'],
  ['   ', 'empty'],
  ['https://', 'empty'],
  ['goo gle.com', 'contains-whitespace'],
  ['user@gmail.com', 'value-is-email'],
  ['999.1.1.1', 'invalid-ipv4'],
  ['192.168.1', 'invalid-ipv4'],
  ['12345', 'invalid-ipv4'],
  [':::1', 'invalid-ipv6'],
  ['google.com:abc', 'invalid-url'],
  ['banana', 'missing-tld'],
  ['localhost', 'missing-tld'],
  ['-google.com', 'invalid-domain-label'],
  ['google..com', 'invalid-domain-label'],
  ['192.168,0,1', 'invalid-domain-label'],
  [`${'a'.repeat(64)}.com`, 'invalid-domain-label'],
  [`${'a.'.repeat(130)}com`, 'domain-too-long'],
];

describe('validateQuery', () => {
    it.each(validQueries)('The value %s is a valid %s', (input, type, value) => {
        expect(validateQuery(input)).toEqual({type, value})
    })

    it.each(invalidQueries)('The value %s is invalid because its %s', (input, reason) => {
        expect(validateQuery(input)).toEqual({type: 'invalid', reason})
    })
})