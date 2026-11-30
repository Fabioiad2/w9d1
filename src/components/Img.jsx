import { Component } from "react";
import Button from "./Button"

class Img extends Component{
    render(){
        return <>
            <img src={this.props.sorgente} alt={this.props.sorgente} />
            <Button>{this.props.children}</Button>
        </>
    }
}

export default Img