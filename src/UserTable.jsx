 import React from "react";

export default function UserTable({ user }) {
  if (!user) {
    return (
      <div className="p-6 text-gray-500">
        Select a user to see details
      </div>
    );
  }

  return (
    <div className="p-6 bg-white shadow rounded-2xl">
      <h2 className="text-2xl font-bold mb-4">{user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
      <div className="mt-4">
        <h3 className="font-semibold">Address</h3>
        <p>{user.address.street}, {user.address.suite}</p>
        <p>{user.address.city} - {user.address.zipcode}</p>
      </div>
    </div>
  );
}