import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteUser, showUser } from "../features/userDetailSlice";
import CustomModal from "./CustomModal";
import { Link } from "react-router-dom";

const Read = () => {
  const dispatch = useDispatch();
  const [id, setId] = useState();
  const [filterGender, setFilterGender] = useState("all");

  const search = useSelector((state) => state.app.search);

  const [showPopup, setShowPopup] = useState(false);

  const { users, loading } = useSelector((state) => state.app);

  useEffect(() => {
    dispatch(showUser());
  }, []);

  if (loading) {
    return <h2>loading</h2>;
  }

  const filteredUsers = users.filter((ele) => {
    // Search filter
    if (!ele.name.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }

    // Gender filter
    if (filterGender !== "all" && ele.gender !== filterGender) {
      return false;
    }

    return true;
  });

  return (
    <div className="d-flex flex-column align-items-center mt-4">
      {showPopup && (
        <CustomModal
          id={id}
          showPopup={showPopup}
          setShowPopup={setShowPopup}
        />
      )}
      <h2 className="text-center mb-4">All data</h2>

      <div className="mb-3">
        <label className="me-3">
          <input
            type="radio"
            name="genderFilter"
            value="all"
            checked={filterGender === "all"}
            onChange={(e) => setFilterGender(e.target.value)}
          />{" "}
          All
        </label>

        <label className="me-3">
          <input
            type="radio"
            name="genderFilter"
            value="Male"
            checked={filterGender === "Male"}
            onChange={(e) => setFilterGender(e.target.value)}
          />{" "}
          Male
        </label>

        <label>
          <input
            type="radio"
            name="genderFilter"
            value="Female"
            checked={filterGender === "Female"}
            onChange={(e) => setFilterGender(e.target.value)}
          />{" "}
          Female
        </label>
      </div>

      {filteredUsers.map((ele) => (
        <div key={ele.id} className="card w-50 mx-auto my-2">
          <div className="card-body">
            <h5 className="card-title text-center">{ele.name}</h5>
            <h6 className="card-subtitle mb-2 text-muted text-center">
              {ele.email}
            </h6>
            <p className="card-title text-center">{ele.gender}</p>
            <div className="d-flex justify-content-center">
              <button
                className="card-link"
                onClick={() => {
                  setId(ele.id);
                  setShowPopup(true);
                }}
              >
                View
              </button>
              <Link to={`/edit/${ele.id}`} className="card-link">
                Edit
              </Link>
              {/* <Link
                onClick={() => dispatch(deleteUser(ele.id))}
                className="card-link"
              >
                Delete
              </Link> */}

              <Link
                className="card-link"
                onClick={() => {
                  if (
                    window.confirm("Are you sure you want to delete this user?")
                  ) {
                    dispatch(deleteUser(ele.id));
                  }
                }}
              >
                Delete
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Read;
