import React from "react";
import {Route,Routes} from "react-router-dom";
import Login from "./component/Login";
import Home from "./component/Home";
import Register from "./component/Register";
import InstitutionCourses from "./component/InstitutionCourses";
import CourseBooks from "./component/CourseBooks";
import Admin from "./component/Admin";
import Adminlogin from "./component/Adminlogin";
import Member from "./component/Memberslist";
import Addadmin from "./component/Addadmin";
import AddBook from "./component/AddBoook";
import BookDetails from "./component/BookDetials";
import Adminreserve from "./component/Adminreserve";
import Suggestion from "./component/Suggestion";
import Userprofile from "./component/Userprofile";
import Adminsuggest from "./component/Adminsuggest";
import Article from "./component/Article";



function App() {
  return (
   
    <Routes>
      <Route path="/" element={<Login />}/>
      <Route path="/Regiter" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/home" element={<Home/>}/>
      <Route path="/institutions/:institution" element={<InstitutionCourses />} />
      <Route path="/courses/:institution/:course" element={<CourseBooks />} />
      <Route path="/book-details/:bookName" element={<BookDetails/>}/>
      <Route path="/suggest" element={<Suggestion/>}/>
      <Route path="/profile" element={<Userprofile/>}/>
      <Route path="/adminlogin" element={<Adminlogin/>}/>
      <Route path="/admin" element={<Admin/>}/>
      <Route path="/memberlist" element={<Member/>}/>  
      <Route path="/addadmin" element={<Addadmin/>}/>
      <Route path="/addbook" element={<AddBook/>}/>
      <Route path="/reserve" element={<Adminreserve/>}/>
      <Route path="/adminsuggest" element={<Adminsuggest/>}/>
      <Route path="/article" element={<Article/>}/>
    </Routes>
 
  );
}

export default App;
