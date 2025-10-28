import {app} from "./app.js";

const PORT =  3000;

const startApp = async () => {
    try {
        app.listen(PORT, () => {
            console.log(`Server listening on port ${PORT}`)
        })
    } catch (e) {
        console.log(e)
    }
}
startApp()