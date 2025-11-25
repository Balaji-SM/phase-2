import React from "react";
import { Link } from "react-router-dom";
import './home.css';
import Login from "./Login";

const Weclome=()=>{
     return(
        <>
        <div className="welcome">
            <h1> Welcome to Portfolio Builder  </h1>
            <h2 >Build Your Brand. Boost Your Future.</h2>
            <h2>Create your personal portfolio, manage your goals, and track your progress — all in one place. Simple. Elegant. Powerful.</h2>
            <p>Portfolio Builder is your all-in-one platform to create a stunning personal portfolio and manage your tasks with ease. Whether you're a student, developer, designer, or freelancer, this tool helps you showcase your skills, organize your goals, and stay on track — all from one place.

Choose a beautiful template, add your personal and project details, and visualize your growth through customizable task boards. From idea to execution, build your personal brand with confidence and clarity.</p>
         <button><Link to="/login">Get Started</Link></button>
         </div>
            </>
    )
}
export default Weclome;