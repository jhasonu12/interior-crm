import { useState, useEffect } from "react";
import Swal from "sweetalert2";
const bgGradient = '/assets/images/auth/bg-gradient.png';
const obj1 = '/assets/images/auth/coming-soon-object1.png';
const obj2 = '/assets/images/auth/coming-soon-object2.png';
const obj3 = '/assets/images/auth/coming-soon-object3.png';
const polygonImg = '/assets/images/auth/polygon-object.svg';
import { useAuth } from "../auth/AuthProvider";
import { useNavigate } from "react-router-dom";
import api from "../utils/axios/axiosService";
const Login = () => {
  const dummyUsers = [
    { email: "sonu@talkndheal.com", password: "12345" },
    { email: "user2@example.com", password: "password456" },
  ];
  const [showTopButton, setShowTopButton] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmit, setIsSubmit] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [locale, setLocale] = useState("en");
  const { setIsAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmit(true);

    try {
      // Validate form fields before proceeding
      if (!email || !password) {
        showMessage("Please fill in all fields.", "error");
        return;
      }

      // Make the API request to backend auth
      const response = await api.post('/auth/login', { email, password });

      // Handle successful response
      if (response?.data) {
        const token = response?.data?.Result?.accessToken;
        const user = response?.data?.Result?.crmUser || response?.data?.Result;
        // Persist user and token
        console.log("Logged in user:", token);
        try { localStorage.setItem('user', JSON.stringify(user)); } catch (e) {}
        localStorage.setItem('token', token);

        // Update authentication state
        login(response?.data?.Result);
        
        // Show success message
        showMessage(
          `Login successful ${response?.data?.Result?.crmUser?.username}! Redirecting you to dashboard...`,
          "success"
        );

        // Redirect to dashboard
        navigate("/dashboard");
        
      } else {
        // Handle invalid credentials
        showMessage("Invalid email or password. Please try again.", "error");
      }
    } catch (error) {
      // Catch any errors during the login process
      console.error("Error during login:", error);
      if (error.status === 404) {
        showMessage("Invalid email or password. Please try again.", "error");
      } else {
        showMessage(
          "An error occurred during login. Please try again.",
          "error"
        );
      }
    } finally {
      // Reset submit state to false (this will run regardless of success or failure)
      setIsSubmit(false);
    }
  };

  const showMessage = (msg = "", type = "success") => {
    Swal.fire({
      toast: true,
      position: "top",
      showConfirmButton: false,
      timer: 3000,
      icon: type,
      title: msg,
      padding: "10px 20px",
    });
  };

  const handleCheckboxChange = (e) => {
    setIsSubscribed(e.target.checked);
  };

  const languages = [
    { key: "English", value: "en" },
    { key: "Spanish", value: "es" },
    // Add more languages as needed
  ];

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const changeLocale = (localeValue) => {
    setLocale(localeValue);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowTopButton(true);
      } else {
        setShowTopButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);



  const goToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


  return (
    <>
      {showTopButton && (
        <div className="fixed bottom-6 right-6 z-50">
          <button
            type="button"
            className="btn btn-outline-primary animate-pulse rounded-full p-2"
            onClick={goToTop}
          >
            <svg
              width="24"
              height="24"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                opacity="0.5"
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 20.75C12.4142 20.75 12.75 20.4142 12.75 20L12.75 10.75L11.25 10.75L11.25 20C11.25 20.4142 11.5858 20.75 12 20.75Z"
                fill="currentColor"
              ></path>
              <path
                d="M6.00002 10.75C5.69667 10.75 5.4232 10.5673 5.30711 10.287C5.19103 10.0068 5.25519 9.68417 5.46969 9.46967L11.4697 3.46967C11.6103 3.32902 11.8011 3.25 12 3.25C12.1989 3.25 12.3897 3.32902 12.5304 3.46967L18.5304 9.46967C18.7449 9.68417 18.809 10.0068 18.6929 10.287C18.5768 10.5673 18.3034 10.75 18 10.75L6.00002 10.75Z"
                fill="currentColor"
              ></path>
            </svg>
          </button>
        </div>
      )}

      <div className="main-container min-h-screen text-black dark:text-white-dark">
        <div className="absolute inset-0">
          <img
            src={bgGradient}
            alt="background"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative flex min-h-screen items-center justify-center bg-[url(../images/auth/map.png)] bg-cover bg-center bg-no-repeat px-6 py-10 dark:bg-[#060818] sm:px-16">
          <img
            src={obj1}
            alt="object1"
            className="absolute left-0 top-1/2 h-full max-h-[893px] -translate-y-1/2"
          />
          <img
            src={obj2}
            alt="object2"
            className="absolute left-24 top-0 h-40 md:left-[30%]"
          />
          <img
            src={obj3}
            alt="object3"
            className="absolute right-0 top-0 h-[300px]"
          />
          <img
            src={polygonImg}
            alt="polygon"
            className="absolute bottom-0 end-[28%]"
          />
          <div className="relative w-full max-w-[870px] rounded-md bg-[linear-gradient(45deg,#fff9f9_0%,rgba(255,255,255,0)_25%,rgba(255,255,255,0)_75%,_#fff9f9_100%)] p-2 dark:bg-[linear-gradient(52.22deg,#0E1726_0%,rgba(14,23,38,0)_18.66%,rgba(14,23,38,0)_51.04%,rgba(14,23,38,0)_80.07%,#0E1726_100%)]">
            <div className="relative flex flex-col justify-center rounded-md bg-white/60 backdrop-blur-lg dark:bg-black/50 px-6 lg:min-h-[758px] py-20">
              <div className="absolute top-6 end-6">
              
              </div>
              <div className="mx-auto w-full max-w-[440px]">
                <div className="mb-10">
                  <h1 className="text-3xl font-extrabold uppercase !leading-snug text-primary md:text-4xl">
                    Sign in
                  </h1>
                  <p className="text-base font-bold leading-normal text-white-dark">
                    Enter your email and password to login
                  </p>
                </div>
                <form
                  className="space-y-5 dark:text-white"
                  onSubmit={handleSubmit}
                >
                  {/* Email Field */}
                  <div
                    className={
                      isSubmit ? (email ? "has-success" : "has-error") : ""
                    }
                  >
                    <label htmlFor="Email">Email</label>
                    <div className="relative text-white-dark">
                      <input
                        id="Email"
                        type="email"
                        placeholder="Enter Email"
                        className="form-input ps-10 placeholder:text-white-dark"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      <span className="absolute start-4 top-1/2 -translate-y-1/2">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 18 18"
                          fill="none"
                        >
                          <path
                            opacity="0.5"
                            d="M10.65 2.25H7.35C4.23873 2.25 2.6831 2.25 1.71655 3.23851C0.75 4.22703 0.75 5.81802 0.75 9C0.75 12.182 0.75 13.773 1.71655 14.7615C2.6831 15.75 4.23873 15.75 7.35 15.75H10.65C13.7613 15.75 15.3169 15.75 16.2835 14.7615C17.25 13.773 17.25 12.182 17.25 9C17.25 5.81802 17.25 4.22703 16.2835 3.23851C15.3169 2.25 13.7613 2.25 10.65 2.25Z"
                            fill="currentColor"
                          ></path>
                          <path
                            d="M14.3465 6.02574C14.609 5.80698 14.6445 5.41681 14.4257 5.15429C14.207 4.89177 13.8168 4.8563 13.5543 5.07507L11.7732 6.55931C11.0035 7.20072 10.4691 7.6446 10.018 7.93476C9.58125 8.21564 9.28509 8.30993 9.00041 8.30993C8.71572 8.30993 8.41956 8.21564 7.98284 7.93476C7.53168 7.6446 6.9973 7.20072 6.22761 6.55931L4.44652 5.07507C4.184 4.8563 3.79384 4.89177 3.57507 5.15429C3.3563 5.41681 3.39177 5.80698 3.65429 6.02574L5.4664 7.53583C6.19764 8.14522 6.79033 8.63914 7.31343 8.97558C7.85834 9.32604 8.38902 9.54743 9.00041 9.54743C9.6118 9.54743 10.1425 9.32604 10.6874 8.97558C11.2105 8.63914 11.8032 8.14522 12.5344 7.53582L14.3465 6.02574Z"
                            fill="currentColor"
                          ></path>
                        </svg>
                      </span>
                    </div>
                    {isSubmit && !email && (
                      <p className="text-danger mt-1">
                        Please fill in the email
                      </p>
                    )}
                  </div>

                  {/* Password Field */}
                  <div
                    className={
                      isSubmit ? (password ? "has-success" : "has-error") : ""
                    }
                  >
                    <label htmlFor="Password">Password</label>
                    <div className="relative text-white-dark">
                      <input
                        id="Password"
                        type="password"
                        placeholder="Enter Password"
                        className="form-input ps-10 placeholder:text-white-dark"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <span className="absolute start-4 top-1/2 -translate-y-1/2">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 18 18"
                          fill="none"
                        >
                          <path
                            opacity="0.5"
                            d="M1.5 12C1.5 9.87868 1.5 8.81802 2.15901 8.15901C2.81802 7.5 3.87868 7.5 6 7.5H12C14.1213 7.5 15.182 7.5 15.841 8.15901C16.5 8.81802 16.5 9.87868 16.5 12C16.5 14.1213 16.5 15.182 15.841 15.841C15.182 16.5 14.1213 16.5 12 16.5H6C3.87868 16.5 2.81802 16.5 2.15901 15.841C1.5 15.182 1.5 14.1213 1.5 12Z"
                            fill="currentColor"
                          ></path>
                          <path
                            d="M6 12.75C6.41421 12.75 6.75 12.4142 6.75 12C6.75 11.5858 6.41421 11.25 6 11.25C5.58579 11.25 5.25 11.5858 5.25 12C5.25 12.4142 5.58579 12.75 6 12.75Z"
                            fill="currentColor"
                          ></path>
                          <path
                            d="M9 12.75C9.41421 12.75 9.75 12.4142 9.75 12C9.75 11.5858 9.41421 11.25 9 11.25C8.58579 11.25 8.25 11.5858 8.25 12C8.25 12.4142 8.58579 12.75 9 12.75Z"
                            fill="currentColor"
                          ></path>
                          <path
                            d="M12.75 12C12.75 12.4142 12.4142 12.75 12 12.75C11.5858 12.75 11.25 12.4142 11.25 12C11.25 11.5858 11.5858 11.25 12 11.25C12.4142 11.25 12.75 11.5858 12.75 12Z"
                            fill="currentColor"
                          ></path>
                          <path
                            d="M5.0625 6C5.0625 3.82538 6.82538 2.0625 9 2.0625C11.1746 2.0625 12.9375 3.82538 12.9375 6V7.50268C13.363 7.50665 13.7351 7.51651 14.0625 7.54096V6C14.0625 3.20406 11.7959 0.9375 9 0.9375C6.20406 0.9375 3.9375 3.20406 3.9375 6V7.54096C4.26488 7.51651 4.63698 7.50665 5.0625 7.50268V6Z"
                            fill="currentColor"
                          ></path>
                        </svg>
                      </span>
                    </div>
                    {isSubmit && !password && (
                      <p className="text-danger mt-1">
                        Please fill in the password
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(67,97,238,0.44)]"
                  >
                    Sign in
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;










