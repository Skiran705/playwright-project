//export { default } from '../.github/workflows/global/teardown';
async function globalTeardown(){
    console.log("This is global teardown file")
}
export default globalTeardown
