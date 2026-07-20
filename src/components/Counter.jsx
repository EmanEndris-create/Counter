import React, { Component } from 'react'

export default class Counter extends Component {
  state={
    counter: 0
  };
  
  add=()=>{
    this.setState((currentState)=>{
      return {
        counter: currentState.counter + 1
      };
    });
  };

  subtract=()=>{
    this.setState((currentState)=>{
      return{
        counter: currentState.counter - 1
      };
    });
  };
  
  reset=()=>{
    this.setState({
      counter: 0
    });
  };

  render() {
    return (
      <div>
        <div className="container">
          <div className="counter-card">
            <h1>Counter App</h1>
            <h2 className="count">{this.state.counter}</h2>
            <div className="buttons">
              <button onClick={this.subtract}>-</button>
              <button onClick={this.reset}>Reset</button>
              <button onClick={this.add}>+</button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
