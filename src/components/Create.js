// import React, { useState } from "react";
// import { useDispatch } from "react-redux";
// import { createUser } from "../features/userDetailSlice";
// import { useNavigate } from "react-router-dom";

// const Create = () => {
//   const [users, setUsers] = useState({});
//   const navigate=useNavigate();

//   const dispatch=useDispatch();
  
//   const getUserData=(e)=>{
//       setUsers({ ...users, [e.target.name]: e.target.value });
//    console.log(users);

//   }

// const handleSubmit = (e) => {
//   e.preventDefault();
//   dispatch(createUser(users)).then(() => {
//     navigate("/read");   // navigate only after API finishes
//   });
// };


//   return (
//     <div>
//       <h2 className="my-2 text-center">Fill the data</h2>
//       <form className="w-50 mx-auto my-5" onSubmit={handleSubmit}>
//         <div class="mb-3">
//           <label class="form-label">Name</label>
//           <input
//             placeholder="Enter your name"
//             type="text"
//             name="name"
//             class="form-control"
//             onChange={getUserData}
//             required
//           />
//         </div>
//         <div class="mb-3">
//           <label class="form-label">Email</label>
//           <input
//             placeholder="Enter your email"
//             type="email"
//             name="email"
//             class="form-control"
//             onChange={getUserData}
//             required
//           />
//         </div>
//         <div class="mb-3">
//           <label class="form-label">Age</label>
//           <input
//             placeholder="Enter your age"
//             type="text"
//             name="age"
//             class="form-control"
//             onChange={getUserData}
//             required
//           />
//         </div>
//         <div class="mb-3">
//           <label class="form-label">Gender : </label>
//           <br />
//           <input
//             class="form-check-input"
//             name="gender"
//             value="Male"
//             type="radio"
//             onChange={getUserData}
//             required
//           />
//           <label class="form-check-label">Male</label>
//         </div>
//         <div class="mb-3">
//           <input
//             class="form-check-input"
//             name="gender"
//             value="Female"
//             type="radio"
//             onChange={getUserData}
//           />
//           <label class="form-check-label">Female</label>
//         </div>

//         <div className="d-flex justify-content-center">
//           <button type="submit" className="btn btn-primary">
//             Submit
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Create;



import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createUser } from "../features/userDetailSlice";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const [users, setUsers] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
  });

  const [errors, setErrors] = useState({}); // 🔥 validation errors
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ----------------- Validation Function -----------------
  const validate = (fieldValues = users) => {
    let temp = { ...errors };

    if ("name" in fieldValues) {
      temp.name =
        fieldValues.name.trim().length < 3
          ? "Name must be at least 3 characters"
          : "";
    }

    if ("email" in fieldValues) {
      temp.email = /\S+@\S+\.\S+/.test(fieldValues.email)
        ? ""
        : "Invalid email format";
    }

    if ("age" in fieldValues) {
      temp.age =
        Number(fieldValues.age) < 1 || Number(fieldValues.age) > 100
          ? "Age must be between 1 and 100"
          : "";
    }

    if ("gender" in fieldValues) {
      temp.gender = fieldValues.gender ? "" : "Please select gender";
    }

    setErrors(temp);
    return Object.values(temp).every((x) => x === "");
  };

  // ----------------- Handle Change -----------------
  const getUserData = (e) => {
    const { name, value } = e.target;

    const newUser = { ...users, [name]: value };
    setUsers(newUser);

    validate({ [name]: value }); // 🔥 live validation
  };

  // ----------------- Form Submit -----------------
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate(users)) {
      dispatch(createUser(users)).then(() => {
        navigate("/read");
      });
    } else {
      alert("Please fix validation errors");
    }
  };

  return (
    <div>
      <h2 className="my-2 text-center">Fill the data</h2>

      <form className="w-50 mx-auto my-5" onSubmit={handleSubmit}>

        {/* NAME */}
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            placeholder="Enter your name"
            value={users.name}
            onChange={getUserData}
          />
          {errors.name && (
            <p className="text-danger">{errors.name}</p>
          )}
        </div>

        {/* EMAIL */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Enter your email"
            value={users.email}
            onChange={getUserData}
          />
          {errors.email && (
            <p className="text-danger">{errors.email}</p>
          )}
        </div>

        {/* AGE */}
        <div className="mb-3">
          <label className="form-label">Age</label>
          <input
            type="text"
            name="age"
            className="form-control"
            placeholder="Enter your age"
            value={users.age}
            onChange={getUserData}
          />
          {errors.age && (
            <p className="text-danger">{errors.age}</p>
          )}
        </div>

        {/* GENDER */}
        <div className="mb-3">
          <label className="form-label">Gender:</label> <br />

          <input
            type="radio"
            className="form-check-input"
            name="gender"
            value="Male"
            onChange={getUserData}
            checked={users.gender === "Male"}
          />
          <label className="form-check-label ms-2">Male</label>

          <br />

          <input
            type="radio"
            className="form-check-input"
            name="gender"
            value="Female"
            onChange={getUserData}
            checked={users.gender === "Female"}
          />
          <label className="form-check-label ms-2">Female</label>

          {errors.gender && (
            <p className="text-danger">{errors.gender}</p>
          )}
        </div>

        {/* SUBMIT */}
        <div className="d-flex justify-content-center">
          <button className="btn btn-primary" type="submit">
            Submit
          </button>
        </div>

      </form>
    </div>
  );
};

export default Create;
