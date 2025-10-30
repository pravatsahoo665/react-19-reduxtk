import React, { useState } from 'react'
 function Checkboxes() {

const[gender,setGender]=useState('female');
const[city,setCity]=useState('bbsr');

    
  return (
    <div>
<input type='radio'onChange={(event)=>setGender(event.target.value)} name='gender' value={"male"} id='male'/>
<label htmlFor="male">Male</label>

<input type='radio' onChange={(event)=>setGender(event.target.value)}name='gender' value={"female"}  checked={gender=='female'}id='female'/>
<label htmlFor="female">Female</label>

<h2>Selected Gender: {gender}</h2>

<select onChange={(event)=>setCity(event.target.value)} defaultValue={"bbsr"}>
    <option value="noida">Noida</option>
    <option value="bbsr">BBSR</option>
    <option value="delhi">Delhi</option>
    <option value="gujurat">Gujurat</option>
</select>
<h2>Selected City: {city}</h2>








    </div>
  )
}
export default Checkboxes; 