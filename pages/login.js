exports.LoginPage = class LoginPage {

    constructor(page) {
        this.page = page
        this.name_text_box = page.getByRole('textbox', { name: 'Username' })
        this.pass_text_box = page.getByRole('textbox', { name: 'Password' })
        this.login_but_on = page.getByRole('button', { name: ' Login' })

    }

    async pageLink(){
        await this.page.goto('https://the-internet.herokuapp.com/login');
    }

    async loginProcess(username, password){
        await this.name_text_box.fill(username)
        await this.pass_text_box.fill(password)
        await this.login_but_on.click()
    }

}