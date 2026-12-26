import { EMPTY_CART } from './cart'
import { loadCart, saveCart } from './savedCart'

const orderKey = '3f0c8a52-5f0e-4a86-9f4e-0d6f7f1f2b11'

test.each([orderKey, null])('the cart is saved and loaded with the key %s', (key) => {
  saveCart({ cart: { 'lamp-1': 2 }, orderKey: key })

  expect(loadCart()).toEqual({ cart: { 'lamp-1': 2 }, orderKey: key })
})

test('a cart that was saved before the order key is not lost', () => {
  localStorage.setItem('cart', '{"lamp-1":2}')

  expect(loadCart()).toEqual({ cart: { 'lamp-1': 2 }, orderKey: null })
})

test.each([
  ['nothing', null],
  ['broken JSON', '{broken'],
  ['a list', '[1]'],
  ['a text', '"lamp"'],
  ['a quantity that is a text', '{"cart":{"lamp-1":"2"},"orderKey":null}'],
  ['a quantity of zero', '{"cart":{"lamp-1":0},"orderKey":null}'],
  ['half a unit', '{"cart":{"lamp-1":1.5},"orderKey":null}'],
  ['an old cart with a quantity of zero', '{"lamp-1":0}'],
  ['no key', '{"cart":{"lamp-1":1}}'],
  ['a key that is not a UUID', '{"cart":{"lamp-1":1},"orderKey":"1"}'],
])('saved data with %s gives an empty cart', (_, saved) => {
  if (saved !== null) localStorage.setItem('cart', saved)

  expect(loadCart()).toEqual(EMPTY_CART)
})
