import { useAuth } from "@clerk/react";
import { useEffect } from "react";
import { setTokenGetter } from "../lib/api";


const AuthSetup = () => {

  const { getToken } = useAuth();

  useEffect(() => {
    setTokenGetter(() => getToken());
  }, [getToken]);
  return null;
};

export default AuthSetup;