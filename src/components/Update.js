import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { UpdateUser } from "../features/userDetailSlice";
import { showUser } from "../features/userDetailSlice";

const Update = () => {
  const { id } = useParams();
  const [updateData, setUpdateData] = useState();
  const { users, loading } = useSelector((state) => state.app);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      const singleUser = users.filter((ele) => ele.id === id);
      setUpdateData(singleUser[0]);
    }
  }, []);

  const newData = (e) => {
    setUpdateData({ ...updateData, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!window.confirm("Are you sure you want to update this user?")) {
      return; // stop update
    }

    dispatch(UpdateUser(updateData)).then(() => {
      dispatch(showUser()); // fetch fresh data
      navigate("/read");
    });
  };

  return (
    <div>
      <h2 className="my-2 text-center">Edit the data</h2>
      <form className="w-50 mx-auto my-5">
        <div class="mb-3">
          <label class="form-label">Name</label>
          <input
            placeholder="Enter your name"
            type="text"
            name="name"
            class="form-control"
            value={updateData && updateData.name}
            onChange={newData}
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input
            placeholder="Enter your email"
            type="email"
            name="email"
            class="form-control"
            value={updateData && updateData.email}
            onChange={newData}
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Age</label>
          <input
            placeholder="Enter your age"
            type="text"
            name="age"
            class="form-control"
            value={updateData && updateData.age}
            onChange={newData}
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Gender : </label>
          <br />
          <input
            class="form-check-input"
            name="gender"
            value="Male"
            type="radio"
            checked={updateData && updateData.gender === "Male"}
            onChange={newData}
            required
          />
          <label class="form-check-label">Male</label>
        </div>
        <div class="mb-3">
          <input
            class="form-check-input"
            name="gender"
            value="Female"
            type="radio"
            checked={updateData && updateData.gender === "Female"}
            onChange={newData}
          />
          <label class="form-check-label">Female</label>
        </div>

        <div className="d-flex justify-content-center">
          <button
            type="submit"
            className="btn btn-primary"
            onClick={handleUpdate}
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default Update;
