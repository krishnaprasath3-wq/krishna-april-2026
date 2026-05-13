exports.loginpage = class loginpage {
    constructor(page) {
        this.page = page
        this.loginlink = '#login2'
        this.username = '#loginusername'
        this.password = '#loginpassword'
        this.loginbtn = '#logInModal button.btn-primary'
    }

    async gotologin() {
        await this.page.goto('https://www.demoblaze.com/index.html')
    }

    async login(username, password) {
        await this.page.locator(this.loginlink).click()

        await this.page.waitForTimeout(1000)

        await this.page.locator(this.username).fill(username)
        await this.page.locator(this.password).fill(password)

        // ✅ Click login button directly via JavaScript — bypasses all overlays
        await this.page.evaluate(() => {
            document.querySelector('#logInModal button.btn-primary').click()
        })

        // ✅ Wait for modal to close confirming login success
        await this.page.waitForSelector('#logInModal', { state: 'hidden' })
    }
}