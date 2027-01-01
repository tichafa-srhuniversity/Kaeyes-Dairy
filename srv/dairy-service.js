import cds from '@sap/cds'

export default class DairyService extends cds.ApplicationService {
  init() {
    const { Products, Orders } = this.entities

    this.before('CREATE', Orders, async req => {
      const { product_ID, quantity } = req.data
      if (!product_ID || !(quantity > 0))
        return req.reject(400, 'Choose a product and a quantity above zero')

      const updated = await UPDATE(Products)
        .set`stock = stock - ${quantity}`
        .where`ID = ${product_ID} and stock >= ${quantity}`

      if (!updated) return req.reject(409, 'Not enough stock')
    })

    return super.init()
  }
}
