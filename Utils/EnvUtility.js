export class EnvUtility {

    static getURL() {
        return process.env.APPLICATION_URL;
    }

    static getUsername() {
        return process.env.APPLICATION_USERNAME ;
    }

    static getPassword() {
        return process.env.APPLICATION_PASSWORD;
    }
}