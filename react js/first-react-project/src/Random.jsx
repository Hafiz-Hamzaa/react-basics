function Random(){
    let number = Math.random() * 100
    let fnc = ()=>{
        return "This is a arrow function"
    }
    return <div>
        <h1>Random Number Generator : {Math.round(number)}</h1>
        <h2>{number > 50? <p>You got a BIG number 🚀</p> : <p>Small number 😊</p>}</h2>
        <h2>Hello {fnc()}</h2>
    </div>
}
export default Random