exports.cartpage = class cartpage {
    constructor(page) {
        this.page = page
        this.noofproducts = '//tbody[@id="tbodyid"]/tr/td[2]'
    }

    async checkproductincart(productname) {
        const productincart = await this.page.$$(this.noofproducts)
        for (const product of productincart) {
            console.log(await product.textContent())
            if (productname === await product.textContent()) {
                return true  // ✅ FIX 3: Removed unreachable `break` after `return`
            }
        }
        return false  // ✅ BONUS: Explicit false return for clarity
    }
}