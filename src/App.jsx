import React,{useState} from 'react'
import './App.css'

function App() {
  // const [name,setName]=useState("");
  // const [username,setUsername]=useState("");
  // const [college,setCollege]=useState("");
  // const [email,setEmail]=useState("");
  // const [password,setPassword]=useState("");
  // const [address,setAddress]=useState("");

  const [formData,setFormData]=useState({
    name:"",
    username:"",
    college:"",
    email:"",
    password:"",
    address:"",
})

const [errors,setErrors]=useState({});


  const validateForm=()=>{
    let newErrors={};

    if(!formData.name)
    {
      newErrors.name="Name is required"
    }
    if(!formData.college)
    {
      newErrors.college="College is required";
    }
    if(!formData.address)
    {
      newErrors.address="Address is required";
    }

    if(!formData.username)
    {
      newErrors.username="Username is required";
    }
    else if((/[A-Z]/).test(formData.username)){
      newErrors.username="Username must be lowercase only"
    }

    if(!formData.email)
    {
      newErrors.email="Email is required";
    }
    else if(!(/^\S+@\S+\.\S{2,4}$/).test(formData.email))
    {
      newErrors.email="Enter a valid email address"
    }

    if(!formData.password)
    {
      newErrors.password="Password is required";
    }
    else if(formData.password.length<8)
    {
      newErrors.password="Password must be at least 8 characters";
    }

    setErrors(newErrors);
   return Object.keys(newErrors).length === 0;
  }

  const handleChange=(e)=>{
    const {name,value}=e.target;
    setFormData(
      {
        ...formData,
        [name]:value
      }
    );
  }

  const handleSubmit=(e)=>{
    e.preventDefault();

    const valid=validateForm();

    if(valid)
    {
      console.log("Form Submitted successfully");
    }
    else
    {
      console.log("Form not submitted");
    }

  }

  return (
    <div className='container'>
     <h1>Student Registration Form</h1>
     <form onSubmit={handleSubmit}>
      <label htmlFor="">Name</label>
      <br />
      <input 
      type="text"
      name="name"
      value={formData.name}
      onChange={handleChange} />
      {errors.name && <div className='error'>{errors.name}</div>}
      <br />

      <label htmlFor="">Username</label>
      <br />
      <input 
      type="text"
      name="username"
      value={formData.username}
      onChange={handleChange} />
      {errors.username && <div className='error'>{errors.username}</div>}
      <br />

      <label htmlFor="">College</label>
      <br />
      <input 
      type="text"
      name="college"
      value={formData.college}
      onChange={handleChange} />
      {errors.college && <div className='error'>{errors.college}</div>}
      <br />

      <label htmlFor="">Email</label>
      <br />
      <input 
      type="text"
      name="email"
      value={formData.email}
      onChange={handleChange} />
      {errors.email && <div className='error'>{errors.email}</div>}
      <br />

      <label htmlFor="">Password</label>
      <br />
      <input 
      type="password"
      name="password"
      value={formData.password}
      onChange={handleChange} />
      {errors.password && <div className='error'>{errors.password}</div>}
      <br />

      <label htmlFor="">Address</label>
      <br />
      <input 
      type="text"
      name="address"
      value={formData.address}
      onChange={handleChange} />
      {errors.address && <div className='error'>{errors.address}</div>}
      <br />
      <button className="btn" type='submit'>Register</button>
     </form>
    </div>
  )
}

export default App
