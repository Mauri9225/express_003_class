const product = require('./models/products')

class ProductRepositoryORM {
    async findAll() {
        const products = await product.findAll({
            order: [['id', 'ASC']]
        })
        console.log(products)
        return products
    }

    async findById(id) {
        const product = await product.findByPk(id)
        return product

    }
}


module.exports = new ProductRepositoryORM()