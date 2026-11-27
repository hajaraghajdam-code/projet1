import React, { Component } from 'react'
class Compteur extends Component {
    constructor (props)
    {
        super(props)
        this.state = {count:10,pas:1}
        this.increment = this.increment.bind(this)
        this.decrement = this.decrement.bind(this)
    }
    increment()
    {
        //changer la variable d'état nommé count
        this.setState({count:this.state.count+this.state.pas})
    }
    decrement()
    {
        if(this.state.count > 0)
        {
            this.setState({count:this.state.count-this.state.pas})
        }
    }
    reset()
    {
        this.setState({count:0})
    }
  render() {
    return (
      <div>
           count : {this.state.count} <br/>
           saisir votre pas : {this.state.pas}
      </div>
    )
  }
}
export default Compteur