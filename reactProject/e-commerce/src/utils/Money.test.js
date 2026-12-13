import {describe, expect, it} from 'vitest'
import { moneyFormat } from './Money'

describe('formatMoney functionality', ()=> {
    it('format money of 1999 is $19.99', ()=>{
        expect(moneyFormat(1999)).toBe('$19.99');
    });
    
    it('display upto 2 decimal points', ()=>{
        expect(moneyFormat(1090)).toBe('$10.90');
        expect(moneyFormat(100)).toBe('$1.00');
        expect(moneyFormat(0)).toBe('$0.00');
        expect(moneyFormat(-999)).toBe('-$9.99');
    });
})