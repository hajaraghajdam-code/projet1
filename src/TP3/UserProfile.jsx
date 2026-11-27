import React, { Component } from 'react'
import "./UserProfile.css";
export default class UserProfile extends Component {
  render() {
    const { name, age, email, isStudent } = this.props;
    const resultat = isStudent ? "Étudiant" : "Nom Étudiant";
    return (
      <div className='user-card'>
        <p>{name}</p>
        <p>{age}</p>
        <p>{email}</p>
        <p>{resultat}</p>
      </div>
    );
  }
}
