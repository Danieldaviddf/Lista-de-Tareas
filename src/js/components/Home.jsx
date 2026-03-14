import React, {useState} from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
	
	const[tarea, setTarea] = useState("");
	const[ul, setUl] = useState([]);

	const handleKeyDown = (e) =>{
		let nuevoValor = e.target.value;
		if(e.key === "Enter" && nuevoValor !== ""){
			setUl([...ul, nuevoValor]);
			setTarea("");
		}
	}

	const eliminar = (indexAEliminar) =>{
		setUl(ul.filter((_, index) => index !== indexAEliminar));
	}

	return (
		<div className="container text-center">
			<div className="col-10 form-floating mb-3 text-center">
				<input type="text" className="form-control text-center" id="floatingInput" placeholder="METETUTAREA" onChange={(e)=>{setTarea(e.target.value)}} onKeyDown={handleKeyDown} value={tarea}/>
				<label htmlFor="floatingInput">METETUTAREA:</label>
				<ul className="list-group">
					{ul.map((tareas, index) => (
					<li className="list-group-item text-center display-flex space-between" key={index}>{tareas} <button type="button" className="btn btn-primary" onClick={() => eliminar(index)}>x</button></li>
					))}
					
				</ul>
				<p>{ul.length}: Item Left.</p>
			</div>

		</div>
	);
};

export default Home;

//<ul >
//</ul>  >An item</li>