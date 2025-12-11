export default function Die(props){
   
    const styles = { 
                        backgroundColor:"green",
                        color:"white"
                   }
   return <button 
             onClick ={props.onClick}
              style={props.saved ? styles :null}className="die-button"
           >
              {props.number}
         </button> 
}

