class HomePage {

    constructor(page) {

        this.page = page;
    }

    async navigateToWebsite() {

        await this.page.goto('https://in.tradingview.com/symbols/TCS/');
    }
}

module.exports = { HomePage };