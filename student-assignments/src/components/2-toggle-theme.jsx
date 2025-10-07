import React, { useState } from 'react';

function SetDarkTheme() {
    const [dark, setDark] = useState(false);
    function toggleTheme(){
        setDark((dark)=> !dark)
    }
    return ( 
        <div className={dark ? "dark-theme app" : "light-theme app"}>
        <p>theme is {dark ? "dark" : "light"}</p>
        <button onClick={toggleTheme}>change theme</button>
        </div>
     );
}

export default SetDarkTheme;