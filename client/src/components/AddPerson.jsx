import React from "react";
import "../styles/AddPerson.css";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import {
  changeCurrentUpdatePerson,
  changeStatusListener,
  resetInputValues,
  updateEmailInputValue,
  updateNameInputValue,
  updatePasswordInputValue,
} from "../features/globalValues/globalSlice";
import { store } from "../store";
import { toast } from "react-toastify";

const AddPerson = () => {
  const { inputValues, currentUpdatePerson } = useSelector(
    (state) => state.globalValues
  );

  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const BASE_URL = "http://192.168.150.128:3001/api/v1/people";

    try {
      if (currentUpdatePerson === 0) {
        // CREATE
        await axios.post(BASE_URL, inputValues);
        toast.success("Person added!");
      } else {
        // UPDATE
        await axios.patch(
          `${BASE_URL}/${currentUpdatePerson}`,
          inputValues
        );

        toast.success("Person updated!");

        store.dispatch(
          changeCurrentUpdatePerson({ id: 0 })
        );
      }

      store.dispatch(changeStatusListener());
      store.dispatch(resetInputValues());

    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="add-person-main">
      <h1 className="app-title">Simple MERN Application</h1>

      <form className="add-person-form" onSubmit={handleSubmit}>
        <input
          className="form-input"
          type="text"
          placeholder="Enter person's name"
          value={inputValues.name}
          onChange={(e) =>
            dispatch(updateNameInputValue({ name: e.target.value }))
          }
        />

        <input
          className="form-input"
          type="email"
          placeholder="Enter person's email"
          value={inputValues.email}
          onChange={(e) =>
            dispatch(updateEmailInputValue({ email: e.target.value }))
          }
        />

        <input
          className="form-input"
          type="password"
          placeholder="Enter person's password"
          value={inputValues.password}
          onChange={(e) =>
            dispatch(updatePasswordInputValue({ password: e.target.value }))
          }
        />

        {currentUpdatePerson === 0 ? (
          <input className="form-submit" type="submit" value="Add Person" />
        ) : (
          <input className="form-submit" type="submit" value="Update Person" />
        )}
      </form>
    </div>
  );
};

export default AddPerson;