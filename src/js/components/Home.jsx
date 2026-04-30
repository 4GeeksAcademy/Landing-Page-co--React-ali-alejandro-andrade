import React from "react";
import Navbar from "./NavBar";
import Hero from "./Hero";
import Cards from "./Cards";
//include images into your bundle

//create your first component
const Home = () => {
	return (

		<div className="text-center">
			<Navbar />
     		 <div className="container my-5">
		 	<Hero />
       		 <Cards />
      		</div>

		</div>
	);
};

export default Home;