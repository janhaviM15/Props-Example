// Props Passing From 1 component to another

import React from "react";

function Square(props)
{
    return<h2> I am a {props.name}</h2>;
}
function Shapes()
{
    return(
        <>
        
        <h1>Which shape is it??</h1>
        <Square name="Square" />

      </>  
    );
}
export default Shapes;