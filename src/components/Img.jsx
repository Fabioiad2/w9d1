import Button from "./Button"

const Img = ({sorgente, alt})=>{
    return <>
        <img alt={alt} src={sorgente}/>
        <Button>{alt}</Button>
    </>
}

export default Img