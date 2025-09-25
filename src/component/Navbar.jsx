import React from 'react';
import Container from "./Container";


const Navbar = () => {
    return (
      <Container>
        <div className="border-2 bg-purple-100 shadow-md border-b-[0.5px] border-gray-300 ">
          <div className="px-8 py-4  flex justify-between items-center">
            <div>
              <h1 className="font-bold text-xl">PH University</h1>
            </div>
            <div className="space-x-5">
              <span className="text-gray-600">Home</span>
              <span className="text-gray-600">Faculty</span>
              <span className="text-gray-600">Students</span>
              <span className="text-gray-600">Contact</span>
              <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:cursor-pointer">
                + new assignment
              </button>
            </div>
          </div>
        </div>
      </Container>
    );
};

export default Navbar;