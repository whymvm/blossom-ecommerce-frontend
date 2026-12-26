import { loadCart, saveCart } from './savedCart'

test('the cart is saved and loaded', () => {
  saveCart({ 'lamp-1': 2 })

  expect(loadCart()).toEqual({ 'lamp-1': 2 })
})

test.each([
  ['nothing', null],
  ['broken JSON', '{broken'],
  ['a list', '[1]'],
  ['a text', '"lamp"'],
  ['a quantity that is a text', '{"lamp-1":"2"}'],
  ['a quantity of zero', '{"lamp-1":0}'],
  ['half a unit', '{"lamp-1":1.5}'],
])('saved data with %s gives an empty cart', (_, saved) => {
  if (saved !== null) localStorage.setItem('cart', saved)

  expect(loadCart()).toEqual({})
})
