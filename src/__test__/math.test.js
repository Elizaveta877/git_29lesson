import { describe, it, expect } from 'vitest'
import { sum, divide } from '../math.js'
import { fetchData } from '../math.js'

// Тест асинхронної функції
describe('fetchData', () => {
  it('повертає правильні дані', async () => {
    const data = await fetchData()
    expect(data).toEqual({ name: "Lisa", age: 19 })
  })
})


// Тести для функції sum
describe('sum', () => {
  it('додає два додатні числа', () => {
    expect(sum(12, 8)).toBe(20)
  })

  it('додає від’ємне і додатне число', () => {
    expect(sum(-10, 6)).toBe(-4)
  })

  it('додає число до нуля', () => {
    expect(sum(0, 13)).toBe(13)
  })

})

// Тести для функції divide
describe('divide', () => {
  it('ділить два додатні числа', () => {
    expect(divide(25, 5)).toBe(5)
  })

  it('ділить від’ємне число на додатне', () => {
    expect(divide(-18, 6)).toBe(-3)
  })

  it('кидає помилку при діленні на нуль', () => {
    expect(() => divide(7, 0)).toThrow('Ділення на нуль неможливе')
  })
})




