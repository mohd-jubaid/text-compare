import React from 'react'
import { useState } from 'react';
import "./form.css";
import {
  MDBValidation,
  MDBValidationItem,
  MDBInput,
  MDBInputGroup,
  MDBBtn,
  MDBCheckbox,
  MDBContainer,
  MDBCardTitle,
  MDBCardSubTitle,
} from "mdb-react-ui-kit";

const Register = () => {
     const [formValue, setFormValue] = useState({
       fname: "",
       lname: "",
       email: "",
       city: "",
       state: "",
       zip: "",
     });

     const onChange = (e) => {
       setFormValue({ ...formValue, [e.target.name]: e.target.value });
     };
  return (
    <>
      <MDBContainer className="mt-5">
        <MDBCardTitle md="6" className="d-flex justify-content-center">
          Lets Start
        </MDBCardTitle>

        <MDBValidation className="row g-3">
          <MDBCardSubTitle md="6" className="d-flex justify-content-center-pt-3">
            Register
          </MDBCardSubTitle>
          <MDBValidationItem className="col-md-4">
            <MDBInput
              value={formValue.fname}
              name="fname"
              onChange={onChange}
              id="validationCustom01"
              required
              label="First name"
            />
          </MDBValidationItem>
          <MDBValidationItem className="col-md-4">
            <MDBInput
              value={formValue.lname}
              name="lname"
              onChange={onChange}
              id="validationCustom02"
              required
              label="Last name"
            />
          </MDBValidationItem>
          <MDBValidationItem
            feedback="Please choose a username."
            invalid
            className="col-md-4">
            <MDBInputGroup textBefore="@">
              <input
                type="text"
                className="form-control"
                id="validationCustomUsername"
                placeholder="Username"
                required
              />
            </MDBInputGroup>
          </MDBValidationItem>
          <MDBValidationItem
            className="col-md-6"
            feedback="Please provide a valid city."
            invalid>
            <MDBInput
              value={formValue.city}
              name="city"
              onChange={onChange}
              id="validationCustom03"
              required
              label="City"
            />
          </MDBValidationItem>
          <MDBValidationItem
            className="col-md-6"
            feedback="Please provide a valid zip."
            invalid>
            <MDBInput
              value={formValue.zip}
              name="zip"
              onChange={onChange}
              id="validationCustom05"
              required
              label="Zip"
            />
          </MDBValidationItem>
          <MDBValidationItem
            className="col-12"
            feedback="You must agree before submitting."
            invalid>
            <MDBCheckbox
              label="Agree to terms and conditions"
              id="invalidCheck"
              required
            />
          </MDBValidationItem>
          <div className="col-12">
            <MDBBtn type="submit">Submit form</MDBBtn>

          </div>
        </MDBValidation>
      </MDBContainer>
    </>
  );
}

export default Register