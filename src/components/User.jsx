import React from "react";
import boy from "../assets/boy.svg";
import girl from "../assets/girl.svg";
import { MdDelete } from "react-icons/md";

function User({item, deleteUser}) {
  return (
    <>
      <li
        style={{
          borderStyle: "solid",
          borderColor: item.gender == "ຊາຍ" ? "green" : "pink",
        }}
      >
        <img src={item.gender == "ຊາຍ" ? boy : girl} width={50} height={50} />
        <p>{item.name}</p>
        <div className="control">
          <span style={{color:"red"}} onClick={() => deleteUser(item.id)}><MdDelete size={30}/></span>
        </div>
      </li>
    </>
  );
}

export default User;
