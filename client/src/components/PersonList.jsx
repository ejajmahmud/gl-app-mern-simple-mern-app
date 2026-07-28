import React, { useEffect, useState } from "react";
import axios from "axios";

import "../styles/PersonList.css";
import { changeStatusListener, fetchPerson } from "../features/globalValues/globalSlice";
import { useDispatch, useSelector } from "react-redux";
import { store } from "../store";
import { toast } from "react-toastify";

const BASE_URL = "http://192.168.150.128:3001/api/v1/people";

const PersonList = () => {
  const [people, setPeople] = useState([]);
  const { statusListener } = useSelector((state) => state.globalValues);
  const dispatch = useDispatch();

  const fetchData = async () => {
    try {
      const response = await axios.get(BASE_URL);
      setPeople(response.data.people);
    } catch (error) {
      console.log(error);
    }
  };

  const deletePerson = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/${id}`);
      store.dispatch(changeStatusListener());
      toast.success("Person successfully deleted");
    } catch (error) {
      toast.error(error.message);
    }
  };

  const enterUpdateState = async (id) => {
    try {
      const response = await axios.get(`${BASE_URL}/${id}`);
      dispatch(fetchPerson(response.data));
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, [statusListener]);

  return (
    <div className="person-list-main">
      <ul>
        {people.map((item) => (
          <li key={item._id}>
            <p>{item.name}</p>
            <p>{item.email}</p>

            <div className="person-list-btn-div">
              <button onClick={() => deletePerson(item._id)}>Delete</button>
              <button onClick={() => enterUpdateState(item._id)}>Update</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PersonList;