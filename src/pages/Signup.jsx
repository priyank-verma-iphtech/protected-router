import React, { useState } from "react";
import { Formik, Form, Field } from "formik";
import { useDispatch } from "react-redux";
import { signup } from "../Redux/authSlice";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { signupSchema } from "../utils/ValidationSchema";

const SignUp = ({ openLogin }) => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="flex items-center justify-center bg-white p-4">
      <div className="w-full max-w-md bg-white rounded-xl p-8">

        <Formik
          initialValues={{
            firstName: "",
            lastName: "",
            email: "",
            number: "",
            password: "",
            confirmPassword: "",
          }}
          validationSchema={signupSchema}
          onSubmit={(values) => {
            dispatch(signup(values));
            openLogin(); // Open login modal right after signup
          }}
        >
          {({ errors, touched, handleChange }) => (
            <Form className="space-y-6">

              {/* First + Last Name (Floating Labels) */}
              
                <div className="relative">
                  <Field
                    type="text"
                    name="firstName"
                    onChange={handleChange}
                    className="
                  peer w-full px-3 py-3
                  border rounded-lg 
                  focus:border-blue-500
                  placeholder-transparent
                "
                    placeholder="First Name"
                  />
                  <label
                    className="
                    absolute left-3 top-3 text-gray-500 text-sm transition-all bg-white
                      peer-placeholder-shown:top-3 
                      peer-placeholder-shown:text-sm
                      peer-focus:-top-2 peer-focus:text-xs peer-focus:text-blue-600 
                      peer-[&:not(:placeholder-shown)]:-top-2
                  peer-[&:not(:placeholder-shown)]:text-xs
                 peer-[&:not(:placeholder-shown)]:text-blue-500
                    "
                  >
                    First Name
                  </label>
                  {errors.firstName && touched.firstName && (
                    <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
                  )}
                </div>

                <div className="relative w-full">
                  <Field
                    type="text"
                    name="lastName"
                    onChange={handleChange}
                    className="
                      peer w-full px-3 pt-5 pb-2 border rounded-lg text-sm 
                    focus:ring-blue-500 focus:border-blue-500
                    "
                    placeholder=" "
                  />
                  <label
                    className="
                      absolute left-3 top-3 text-gray-500 text-sm transition-all bg-white
                      peer-placeholder-shown:top-3 
                      peer-placeholder-shown:text-sm
                      peer-focus:-top-2 peer-focus:text-xs peer-focus:text-blue-600
                      peer-[&:not(:placeholder-shown)]:-top-2
                  peer-[&:not(:placeholder-shown)]:text-xs
                 peer-[&:not(:placeholder-shown)]:text-blue-500
                    "
                  >
                    Last Name
                  </label>
                  {errors.lastName && touched.lastName && (
                    <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                  )}
                </div>
             

              {/* Email */}
              <div className="relative">
                <Field
                  type="email"
                  name="email"
                  onChange={handleChange}
                  className="
                    peer w-full px-3 pt-5 pb-2 border rounded-lg text-sm 
                     focus:ring-blue-500 focus:border-blue-500
                  "
                  placeholder=" "
                />
                <label
                  className="
                  absolute left-3 top-3 text-gray-500 text-sm transition-all bg-white
                      peer-placeholder-shown:top-3 
                      peer-placeholder-shown:text-sm
                      peer-focus:-top-2 peer-focus:text-xs peer-focus:text-blue-600 
                      peer-[&:not(:placeholder-shown)]:-top-2
                  peer-[&:not(:placeholder-shown)]:text-xs
                 peer-[&:not(:placeholder-shown)]:text-blue-500
                    "
                >
                  Email
                </label>
                {errors.email && touched.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              {/* Mobile Number */}
              <div className="relative">
                <Field
                  type="text"
                  name="number"
                  onChange={handleChange}
                  className="
                    peer w-full px-3 pt-5 pb-2 border rounded-lg text-sm 
                    focus:ring-blue-500 focus:border-blue-500
                  "
                  placeholder=" "
                />
                <label
                  className="
                  absolute left-3 top-3 text-gray-500 text-sm transition-all bg-white
                      peer-placeholder-shown:top-3 
                      peer-placeholder-shown:text-sm
                      peer-focus:-top-2 peer-focus:text-xs peer-focus:text-blue-600 
                      peer-[&:not(:placeholder-shown)]:-top-2
                  peer-[&:not(:placeholder-shown)]:text-xs
                 peer-[&:not(:placeholder-shown)]:text-blue-500
                    "
                >
                  Mobile Number
                </label>
                {errors.number && touched.number && (
                  <p className="text-red-500 text-xs mt-1">{errors.number}</p>
                )}
              </div>

              {/* Password */}
              <div className="relative">
                <Field
                  type={showPassword ? "text" : "password"}
                  name="password"
                  onChange={handleChange}
                  className="
                    peer w-full px-3 pt-5 pb-2 pr-10 border rounded-lg text-sm 
                 2 focus:ring-blue-500 focus:border-blue-500
                  "
                  placeholder=" "
                />
                <label
                  className="
                  absolute left-3 top-3 text-gray-500 text-sm transition-all bg-white
                      peer-placeholder-shown:top-3 
                      peer-placeholder-shown:text-sm
                      peer-focus:-top-2 peer-focus:text-xs peer-focus:text-blue-600 
                      peer-[&:not(:placeholder-shown)]:-top-2
                  peer-[&:not(:placeholder-shown)]:text-xs
                 peer-[&:not(:placeholder-shown)]:text-blue-500
                    "
                >
                  Password
                </label>

                {/* Eye Icon */}
                <span
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-gray-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>

                {errors.password && touched.password && (
                  <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <Field
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  onChange={handleChange}
                  className="
                    peer w-full px-3 pt-5 pb-2 pr-10 border rounded-lg text-sm 
                     focus:ring-blue-500 focus:border-blue-500
                  "
                  placeholder=" "
                />
                <label
                  className="
                  absolute left-3 top-3 text-gray-500 text-sm transition-all bg-white
                      peer-placeholder-shown:top-3 
                      peer-placeholder-shown:text-sm
                      peer-focus:-top-2 peer-focus:text-xs peer-focus:text-blue-600
                      peer-[&:not(:placeholder-shown)]:-top-2
                  peer-[&:not(:placeholder-shown)]:text-xs
                 peer-[&:not(:placeholder-shown)]:text-blue-500
                    "
                >
                  Confirm Password
                </label>

                {/* Eye Icon */}
                <span
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-gray-500"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </span>

                {errors.confirmPassword && touched.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
              >
                SIGN UP
              </button>

              {/* Login Link */}
              <p className="text-center text-sm text-gray-500">
                Already have an account?{" "}
                <span
                  className="text-blue-600 font-medium hover:underline cursor-pointer"
                  onClick={openLogin}
                >
                  Login
                </span>
              </p>

            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default SignUp;
