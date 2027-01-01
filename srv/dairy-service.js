import cds from '@sap/cds'

export default class DairyService extends cds.ApplicationService {
  init() {
    const { Products, Orders } = this.entities

    const takeStock = async (req, { product_ID, quantity }) => {
      if (!product_ID || !(quantity > 0))
        return req.reject(400, 'Choose a product and a quantity above zero')

      const updated = await UPDATE(Products)
        .set`stock = stock - ${quantity}`
        .where`ID = ${product_ID} and stock >= ${quantity}`

      if (!updated) return req.reject(409, 'Not enough stock')
    }

    const returnStock = ({ product_ID, quantity }) =>
      UPDATE(Products).set`stock = stock + ${quantity}`.where`ID = ${product_ID}`

    this.before('CREATE', Orders, req => takeStock(req, req.data))

    this.before('UPDATE', Orders, async req => {
      const old = await SELECT.one.from(Orders).where({ ID: req.data.ID })
      if (!old) return
      await returnStock(old)
      await takeStock(req, { ...old, ...req.data })
    })

    this.before('DELETE', Orders, async req => {
      const old = await SELECT.one.from(Orders).where({ ID: req.data.ID })
      if (old) await returnStock(old)
    })

    return super.init()
  }
}
