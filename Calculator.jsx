import { Component } from "react";
import "./Calculator.css";



class Calculator extends Component {
    constructor() {
        super();

        this.state = {
            num1: "",
            num2: "",
            opr: "",
            result: "",
        };
    }
    calculate = () => {

        let { num1, num2, opr } = this.state

        let n1 = Number(num1);
        let n2 = Number(num2);
        let opt = "";



        if (isNaN(n1) || isNaN(n2)) {
            opt = "Invalid Input ";

        } else {
            switch (opr) {

                case '+':
                    opt = n1 + n2;
                    break;


                case '-':
                    opt = n1 - n2;
                    break;


                case '*':
                    opt = n1 * n2;
                    break;


                case '/':
                    opt = n2 !== 0 ? n1 / n2 : "Cannot divisible by Zero";
                    break;


                case '%':
                    opt = n2 !== 0 ? n1 % n2 : "Cannot divisible by Zero";
                    break;

                default:
                    opt = "Invalid Opertaor";
                    break;
            }
        }
        this.setState({ result: opt });
    };

    render() {
        return (
            <div id="calculator-box">
                <h1>Simple Calculator</h1>

                <input type="number" placeholder="Enter First Number"
                    value={this.state.num1}
                    onChange={(e) => this.setState({ num1: e.target.value })} />

                <select
                    value={this.state.opr}
                    onChange={(e) => this.setState({ opr: e.target.value })}>
                    <option value="">Select Any Operator</option>
                    <option value="+">Add</option>
                    <option value="-">Substract</option>
                    <option value="*">Multiply</option>
                    <option value="/">Divide</option>
                    <option value="%">Remainder</option>

                </select>

                <input type="number" placeholder="Enter Second Number"
                    value={this.state.num2}
                    onChange={(e) => this.setState({ num2: e.target.value })} />

                <button onClick={this.calculate}>Calculate</button>

                <h3 style={{ color: "brown", textAlign: "center" }}> {this.state.result}</h3>
            </div>
        );
    }
}

export default Calculator;