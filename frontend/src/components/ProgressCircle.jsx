import { CircularProgressbar } from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

function ProgressCircle({ paid,total }){

const percentage=(paid/total)*100;

return(

<div
style={{
width:"220px",
margin:"auto"
}}
>

<CircularProgressbar

value={percentage}

text={`${percentage.toFixed(0)}%`}

/>

<h5
className="text-center mt-3"
>

Loan Completion

</h5>

</div>

)

}

export default ProgressCircle;