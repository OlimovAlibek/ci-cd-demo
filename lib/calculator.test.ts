import { describe, expect, it, test } from "vitest"
import { add, substract } from "./calculator"

describe("Matematik funksiyalar", () => {
    test("2 ta raqamni qoshish", () => {
        expect(add(2, 3)).toBe(5)
    })

    it("2 ta raqamni ayirish", () => {
        expect(substract(5, 2)).toBe(2)
    })
})