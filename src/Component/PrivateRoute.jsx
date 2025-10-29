import React from "react";
import { Navigate, useLocation } from "react-router";
import { onAuthStateChanged, getAuth } from "firebase/auth";
import CircularText from "./Animation/CircularText ";

const auth = getAuth();

const PrivateRoute = ({ children }) => {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const location = useLocation();

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div className=" text-center mt-20 text-2xl">
                    <CircularText
                        text="INTERSTELLER*INCEPTION"
                        onHover="speedUp"
                        spinDuration={10}
                        className="custom-class"
                    />
                </div>
  }

  if (!user) {
    // Redirect to login and keep the location for after-login redirect
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoute;
