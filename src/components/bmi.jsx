import React, { useState } from 'react';

function BMI() {

    const [weight,setWeight]=useState();
    const [height,setHeight]=useState();
    const [result,setResult]=useState();
    const [msg,setMsg]=useState("");

    const getInput=(event)=>
    {
        if(event.target.name==="weight")
        {
            setWeight(event.target.value);
        }
        if(event.target.name==="height")
        {
            setHeight(event.target.value);
        }
    }

    console.log("Height : "+height);
    console.log("Weight : "+weight);

    const calculate=()=>
    {
        let meter=height*0.3048;
        let bmi=(weight/(meter*meter)).toFixed(2);
        setResult("Your BMI is: "+bmi);

        if(bmi<18.5)
        {
            setMsg("You are Underweight");
        }
        else if(bmi>=18.5 && bmi<=24.9)
        {
            setMsg("You are Normal weight");
        }
        else
        {
            setMsg("You are Overweight");
        }
    }

    const reload=()=>
    {
        window.location.reload();
    }

    return (
        <div className="main">
            <div className="heading">
                <h1>BMI Calculator</h1>
            </div>
            <div className="inputs">
                <p>Enter Your wieght in KG</p>
                <input type="number" name="weight" placeholder="Enter the weight" onChange={getInput} />
                <div className="height">
                    <p>Enter Your Hieght in feet</p>
                    <input type="number" name="height" placeholder="Enter the height" onChange={getInput} />
                </div>
            </div>
            <div className="btn">
                <button onClick={calculate}> Calculate BMI</button>
                <button onClick={reload}>Reload</button>
            </div>
            <div>
                <p>{result}</p>
                <p>{msg}</p>
            </div>
        </div>
    );
}

export default BMI;