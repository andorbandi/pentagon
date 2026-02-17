import { assert } from "chai";
import { calcArea } from "../src/pentagon.js";
import { expect } from "chai";

describe('Normál teszt esetek', () => {
    it('in: 30; out: 1548.4296605300701', () => {
        const actual = calcArea(30)
        const expected = 1548.4296605300701
        assert.closeTo(actual, expected, 0.01)
    })
    it('in: 240; out: 99099.49827392449', () => {
        const actual = calcArea(240)
        const expected = 99099.49827392449
        assert.closeTo(actual, expected, 0.01)
    })
})

describe('Teszt esetek határértékekre', () => {
    it('in 0; out: Hiba', () => {
        expect(() => calcArea(0)).throw(Error)
    })
    it('in 10000001; out: Hiba', () => {
        expect(() => calcArea(10000001)).throw(Error)
    })
})

describe('Teszt hibás tesztesetekre', () => {
    it('in: asd; out: Hiba', () => {
        expect(() => calcArea(asd)).throw(Error)
    })
    it('in: tizenhat; out: Hiba', () => {
        expect(() => calcArea(tizenhat)).throw(Error)
    })
})