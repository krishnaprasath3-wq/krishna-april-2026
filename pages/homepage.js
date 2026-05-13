exports.homepage = class homepage {
    constructor(page) {
        this.page = page
        this.productpage = '//h4[@class="card-title"]/a'
        this.addtocard = '//a[@onclick="addToCart(1)"]'
        this.cartlink = '//a[@id="cartur"]'
    }

    async addproducttocart(productname) {
        this.page.on('dialog', async dialog => {
            if (dialog.message().includes('Product added'))
                await dialog.accept()
        })

        // ✅ FIX: Use filter() with hasText to match product name on XPath locator
        await this.page.locator(this.productpage).filter({ hasText: productname }).click()
        await this.page.locator(this.addtocard).click()
        await this.page.waitForTimeout(3000)
    }

    async gotocart() {
        await this.page.locator(this.cartlink).click()
    }
}