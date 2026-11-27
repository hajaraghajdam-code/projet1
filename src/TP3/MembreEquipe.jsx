import React, { Component } from "react";
class MembreEquipe extends Component {
  render() {
    const {nom,role}=this.props
    return (
      <div>
        <li>{nom} - {role}</li>
      </div>
    )
  }
}
export default MembreEquipe