import { describe, it } from 'node:test'
import assert from 'node:assert'
import cds from '@sap/cds'

const { GET, POST, PATCH, DELETE } = cds.test(import.meta.dirname + '/..')

const base = '/odata/v4/dairy'
const milk = '11111111-1111-1111-1111-111111111111'
const shop = '33333333-3333-3333-3333-333333333333'

const stock = async () => (await GET(`${base}/Products(${milk})`)).data.stock
const order = (ID, active) => `${base}/Orders(ID=${ID},IsActiveEntity=${active})`
const activate = ID => POST(`${order(ID, false)}/DairyService.draftActivate`, {})

describe('Order stock rules', () => {
  it('keeps stock accurate on create, edit and delete', async () => {
    const { data } = await POST(`${base}/Orders`, { customer_ID: shop, product_ID: milk, quantity: 10 })
    await activate(data.ID)
    assert.equal(await stock(), 90)

    await POST(`${order(data.ID, true)}/DairyService.draftEdit`, {})
    await PATCH(order(data.ID, false), { quantity: 30 })
    await activate(data.ID)
    assert.equal(await stock(), 70)

    await POST(`${order(data.ID, true)}/DairyService.draftEdit`, {})
    await PATCH(order(data.ID, false), { quantity: 500 })
    await assert.rejects(activate(data.ID), /Not enough stock/)
    assert.equal(await stock(), 70)
    await DELETE(order(data.ID, false))

    await DELETE(order(data.ID, true))
    assert.equal(await stock(), 100)
  })
})
