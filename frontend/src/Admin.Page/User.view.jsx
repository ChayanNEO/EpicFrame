import React from "react";
import "./User.view.css";

const UserView = () => {
  // Example static data (you can replace it with API data later)
  const users = [  ];

  return (
    <div className="user-view-container">
      <div className="table-card">
        <h4>All Users Details</h4>
        <table className="user-table">
          <thead>
            <tr>
              <th>Sno</th>
              <th>Name</th>
              <th>Mobile Number</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.mobile}</td>
                  <td>{user.status}</td>
                  <td>
                    <button className="edit-btn">Edit</button>
                    <button className="delete-btn">Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserView;
