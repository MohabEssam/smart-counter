import { Component, useState } from "react";

class SmartCounter extends Component {
  state = {
    count: 0,
    step: 1,
    min: 0,
    max: 20,
    message: "",
    warning: "",
    color: "",
  };
  changeColor = () => {
    if (this.state.count == 0) {
      return "gray";
    } else if (this.state.count > 0 && this.state.count < 10) {
      return "green";
    } else {
      return "red";
    }
  };
  Increase = () => {
    if (this.state.count >= this.state.max) {
      this.setState({ message: "Maximum limit reached" });
    } else if (this.state.count + this.state.step > this.state.max) {
      this.setState({ message: "Next increase will exceed maximum." });
    } else {
      this.setState({ count: this.state.count + this.state.step, message: "" });
    }
  };
  Decrease = () => {
    if (this.state.count > this.state.min) {
      this.setState({ count: this.state.count - this.state.step, message: "" });
    } else {
      this.setState({ message: " Minimum limit reached" });
    }
  };
  handleStepChange = (event) => {
    const newStep = Number(event.target.value);
    if (newStep < 0) {
      this.setState({ warning: "Step must be positive" });
    } else if (newStep == 0) {
      this.setState({ warning: "Step cannot be zero" });
    } else if (newStep > 10) {
      this.setState({ warning: "Step is too large" });
    } else {
      this.setState({ step: newStep, warning: "" });
    }
  };
  reset = () => {
    this.setState({ count: this.state.min, message: "" });
  };
  render() {
    return (
      <div>
        <h1
          style={{
            color:
              this.state.count == 0
                ? "gray"
                : this.state.count > 0 && this.state.count < 10
                  ? "green"
                  : "red",
          }}
        >
          {this.state.count}
        </h1>
        <h1
          style={{
            color: this.changeColor(),
          }}
        >
          {this.state.count}
        </h1>
        <p>{this.state.message}</p>
        <button onClick={this.Increase}>increment</button>
        <button onClick={this.Decrease}>decrement</button>
        <button onClick={this.reset}>reset</button>
        <input
          type="number"
          value={this.state.step}
          onChange={this.handleStepChange}
        />
        <br />
        <p>{this.state.warning}</p>
      </div>
    );
  }
}

export default SmartCounter;
