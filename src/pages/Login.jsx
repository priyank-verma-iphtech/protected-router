import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../Redux/authSlice";
import { useNavigate, useLocation } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";
import { loginSchema } from "../utils/ValidationSchema";

const Login = ({ openSignup, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const users = useSelector((state) => state.auth.users);
  const [showPassword, setShowPassword] = useState(false);

  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  return (
    <div className="flex items-center justify-center min-h-full bg-white p-4">
      <div className="w-full max-w-md bg-white rounded-xl p-8">

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={loginSchema}
          onSubmit={(values) => {
            const foundUser = users.find(
              (u) => u.email === values.email && u.password === values.password
            );

            if (foundUser) {
              dispatch(login(values));
              toast.success("Login Successful");
              onClose(); // CLOSE THE MODAL

              if (from.startsWith("http")) {
                window.location.href = from;
                return;
              }

              navigate(from, { replace: true });
            } else {
              toast.error("Invalid Email or Password");
            }
          }}
        >
          <Form className="space-y-6">

            {/* FLOATING LABEL EMAIL */}
            <div className="relative">
              <Field
                type="email"
                name="email"
                className="
                  peer w-full px-3 py-3
                  border rounded-lg 
                  outline-none 
                  focus:ring-2 focus:ring-blue-400
                  placeholder-transparent
                "
                placeholder="Email"
              />

              <label
                className="
                  absolute left-3 top-3 
                  text-gray-500 text-sm 
                  transition-all duration-200
                  peer-placeholder-shown:top-3
                  peer-placeholder-shown:text-sm
                  peer-focus:-top-2 
                  peer-focus:text-xs 
                  peer-focus:text-blue-500
                  bg-white px-1
                  peer-[&:not(:placeholder-shown)]:-top-2
                  peer-[&:not(:placeholder-shown)]:text-xs
                 peer-[&:not(:placeholder-shown)]:text-blue-500
                
                "
              >
                Email
              </label>

              <ErrorMessage
                name="email"
                component="span"
                className="text-red-500 text-xs mt-1 block"
              />
            </div>

            {/* FLOATING LABEL PASSWORD */}
            <div className="relative">
              <Field
                type={showPassword ? "text" : "password"}
                name="password"
                className="
                  peer w-full px-3 py-3
                  border rounded-lg 
                  outline-none 
                  focus:ring-2 focus:ring-blue-400
                  placeholder-transparent
                  pr-10
                "
                placeholder="Password"
              />

              {/* PASSWORD TOGGLE */}
              <span
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>

              <label
                className="
                  absolute left-3 top-3 
                  text-gray-500 text-sm 
                  transition-all duration-200
                  peer-placeholder-shown:top-3
                  peer-placeholder-shown:text-sm
                  peer-focus:-top-2 
                  peer-focus:text-xs 
                  peer-focus:text-blue-500
                  bg-white px-1
                  peer-[&:not(:placeholder-shown)]:-top-2
                  peer-[&:not(:placeholder-shown)]:text-xs
                 peer-[&:not(:placeholder-shown)]:text-blue-500
                "
              >
                Password
              </label>

              <ErrorMessage
                name="password"
                component="span"
                className="text-red-500 text-xs mt-1 block"
              />
            </div>

           
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all cursor-pointer"
            >
              LOGIN
            </button>

          
            <p className="text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <span
                className="text-blue-600 font-medium hover:underline cursor-pointer"
                onClick={openSignup}
              >
                Sign Up
              </span>
            </p>

          </Form>
        </Formik>

      </div>
    </div>
  );
};

export default Login;
